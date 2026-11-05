import { useRef, useMemo, useLayoutEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Sky, Stars, Sparkles, Environment, Lightformer } from '@react-three/drei'
import { useStore } from '../../store/useStore'

// pengali intensitas lampu interior (dibaca semua <WarmLight />)
export const Lamp = { k: 1 }

const P = {
  day:   { bg: '#9fd0ff', fog: '#cfe6f7', sunPos: [14, 20, 12], sunC: '#fff2d8', sunI: 1.5, amb: 0.5, ambC: '#fff0d8', hemi: 0.5, env: 0.7, lamp: 0.3 },
  dusk:  { bg: '#e9966a', fog: '#f0b48e', sunPos: [18, 5, 8],   sunC: '#ff9d4d', sunI: 1.1, amb: 0.3, ambC: '#ffc890', hemi: 0.35, env: 0.4, lamp: 0.85 },
  night: { bg: '#080d24', fog: '#0c1330', sunPos: [-10, 16, -6], sunC: '#8fa8ff', sunI: 0.3, amb: 0.1, ambC: '#5566aa', hemi: 0.12, env: 0.1, lamp: 1.7 },
}
const SNOWMIX = { day: '#cfd8df', dusk: '#d9c3b8', night: '#1a2038' }
const SKYPOS = { day: [100, 50, 80], dusk: [100, 3, 40] }
const col = (h) => new THREE.Color(h)

function target(time, snow) {
  const p = P[time]
  const bg = col(p.bg)
  const fog = col(p.fog)
  if (snow) { bg.lerp(col(SNOWMIX[time]), 0.7); fog.lerp(col(SNOWMIX[time]), 0.8) }
  return {
    bg, fog, sunC: col(p.sunC), ambC: col(p.ambC), sunPos: new THREE.Vector3(...p.sunPos),
    sunI: p.sunI * (snow ? 0.55 : 1), amb: p.amb, hemi: p.hemi, env: p.env * (snow ? 0.85 : 1), lamp: p.lamp,
    near: snow ? 20 : 40, far: snow ? 70 : 110,
  }
}

/* ---------- lampu titik kuning hangat (intensitas mengikuti waktu) ---------- */
export function WarmLight({ p, base = 14, color = '#ffc65c', dist = 8 }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.intensity = base * Lamp.k })
  return <pointLight ref={ref} position={p} color={color} intensity={base} distance={dist} />
}

/* ---------- salju turun (hanya di luar bangunan, terlihat lewat kaca) ---------- */
function Snow({ count = 1800, tint = '#ffffff' }) {
  const ref = useRef()
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, 'rgba(255,255,255,1)')
    gr.addColorStop(0.5, 'rgba(255,255,255,0.6)')
    gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  }, [])
  const d = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    const ph = new Float32Array(count)
    const bx = new Float32Array(count)
    const bz = new Float32Array(count)
    const place = (i) => {
      let x, z
      do { x = (Math.random() - 0.5) * 40; z = (Math.random() - 0.5) * 40 + 3 }
      while (Math.abs(x) < 7 && z > -5 && z < 4.8) // jangan jatuh di dalam bangunan
      bx[i] = x; bz[i] = z
    }
    for (let i = 0; i < count; i++) {
      place(i)
      pos[i * 3 + 1] = Math.random() * 14
      spd[i] = 0.5 + Math.random() * 0.9
      ph[i] = Math.random() * 6.28
    }
    return { pos, spd, ph, bx, bz, place }
  }, [count])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const s = Math.min(dt, 0.05)
    const { pos, spd, ph, bx, bz, place } = d
    for (let i = 0; i < count; i++) {
      let y = pos[i * 3 + 1] - spd[i] * s
      if (y < 0) { y = 12 + Math.random() * 2; place(i) }
      pos[i * 3] = bx[i] + Math.sin(t * 0.5 + ph[i]) * 0.35
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = bz[i] + Math.cos(t * 0.4 + ph[i]) * 0.25
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[d.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial map={tex} color={tint} size={0.18} sizeAttenuation transparent depthWrite={false} opacity={0.9} alphaTest={0.01} />
    </points>
  )
}

function SnowGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, 0]} receiveShadow>
        <circleGeometry args={[38, 48]} />
        <meshStandardMaterial color="#eef3f8" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.056, 5.6]}>
        <planeGeometry args={[18, 3.2]} />
        <meshStandardMaterial color="#f4f7fb" roughness={1} transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  )
}

/* ---------- lampu hias kelap-kelip di depan fasad (instancing) ---------- */
function FairyLights({ ys }) {
  const ref = useRef()
  const pts = useMemo(() => {
    const a = []
    ys.forEach((y0) => {
      for (let s = 0; s < 8; s++) {
        for (let k = 0; k < 6; k++) {
          const t = (k + 0.5) / 6
          a.push([-6 + 1.5 * (s + t), y0 - 0.16 * Math.sin(Math.PI * t), 4.12])
        }
      }
    })
    return a
  }, [ys])
  const PAL = useMemo(() => ['#ffd36b', '#ff5a5a', '#6bff9a', '#fff4d0'].map(col), [])
  const tmp = useMemo(() => new THREE.Color(), [])

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    pts.forEach((p, i) => {
      m.setPosition(p[0], p[1], p[2])
      ref.current.setMatrixAt(i, m)
      ref.current.setColorAt(i, PAL[i % 4])
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [pts, PAL])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    pts.forEach((_, i) => {
      const f = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3 + i * 1.7))
      ref.current.setColorAt(i, tmp.copy(PAL[i % 4]).multiplyScalar(f))
    })
    ref.current.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, pts.length]} frustumCulled={false}>
      <sphereGeometry args={[0.035, 8, 6]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

/* ---------- langit, cahaya, kabut, salju, efek Natal ---------- */
export default function Atmosphere() {
  const time = useStore((s) => s.time)
  const weather = useStore((s) => s.weather)
  const fx = useStore((s) => s.xmasFx)
  const floor = useStore((s) => s.floor)
  const christmasTheme = useStore((s) => s.christmasTheme)
  const snow = christmasTheme && weather === 'snow'
  const f1 = floor === '1' || floor === 'all'
  const f2 = floor === '2' || floor === 'all'
  const { scene } = useThree()

  const T = useMemo(() => target(time, snow), [time, snow])
  const cur = useRef(null)
  if (!cur.current) {
    cur.current = {
      bg: T.bg.clone(), fog: T.fog.clone(), sunC: T.sunC.clone(), ambC: T.ambC.clone(), sunPos: T.sunPos.clone(),
      sunI: T.sunI, amb: T.amb, hemi: T.hemi, env: T.env, lamp: T.lamp, near: T.near, far: T.far,
    }
  }
  const sun = useRef()
  const amb = useRef()
  const hemi = useRef()
  const bgRef = useRef()
  const fogRef = useRef()

  useFrame((_, dt) => {
    const c = cur.current
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 2.5) // transisi halus
    ;['sunI', 'amb', 'hemi', 'env', 'lamp', 'near', 'far'].forEach((n) => { c[n] += (T[n] - c[n]) * k })
    c.bg.lerp(T.bg, k); c.fog.lerp(T.fog, k); c.sunC.lerp(T.sunC, k); c.ambC.lerp(T.ambC, k); c.sunPos.lerp(T.sunPos, k)
    sun.current.intensity = c.sunI
    sun.current.color.copy(c.sunC)
    sun.current.position.copy(c.sunPos)
    amb.current.intensity = c.amb
    amb.current.color.copy(c.ambC)
    hemi.current.intensity = c.hemi
    scene.environmentIntensity = c.env
    bgRef.current.copy(c.bg)
    fogRef.current.color.copy(c.fog)
    fogRef.current.near = c.near
    fogRef.current.far = c.far
    Lamp.k = c.lamp
  })

  const ys = [f1 && 2.92, f2 && 6.5].filter(Boolean)

  return (
    <>
      <color ref={bgRef} attach="background" args={['#e9966a']} />
      <fog ref={fogRef} attach="fog" args={['#f0b48e', 40, 110]} />
      <ambientLight ref={amb} intensity={0.3} />
      <hemisphereLight ref={hemi} args={['#fff1da', '#6b4a30', 0.35]} />
      <directionalLight
        ref={sun} position={[18, 5, 8]} intensity={1.1} castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14} shadow-camera-right={14}
        shadow-camera-top={14} shadow-camera-bottom={-14}
        shadow-camera-near={1} shadow-camera-far={60}
      />
      {/* pantulan prosedural (tanpa unduhan internet) */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#2b241d']} />
        <Lightformer form="rect" intensity={3} color="#ffd9a0" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[16, 16, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#dff0ff" position={[0, 3, 12]} scale={[14, 5, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffe0b8" position={[-10, 3, 0]} rotation-y={Math.PI / 2} scale={[12, 5, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffe0b8" position={[10, 3, 0]} rotation-y={-Math.PI / 2} scale={[12, 5, 1]} />
      </Environment>

      {time !== 'night' && !snow && <Sky sunPosition={SKYPOS[time]} turbidity={4} rayleigh={1.5} />}
      {time === 'night' && (
        <>
          <Stars radius={90} depth={40} count={2500} factor={4} saturation={0} fade speed={0.5} />
          <mesh position={[-35, 38, -45]}>
            <sphereGeometry args={[2.5, 24, 24]} />
            <meshBasicMaterial color="#eaf0ff" toneMapped={false} />
          </mesh>
        </>
      )}

      {snow && (
        <>
          <Snow tint={time === 'night' ? '#aab8e8' : '#ffffff'} />
          <SnowGround />
        </>
      )}

      {christmasTheme && fx && (
        <>
          {f1 && <Sparkles count={70} scale={[11, 2.6, 7]} position={[0, 1.7, 0]} size={4} speed={0.25} opacity={0.8} color="#ffd98a" />}
          {f2 && <Sparkles count={70} scale={[11, 2.6, 7]} position={[0, 5.3, 0]} size={4} speed={0.25} opacity={0.8} color="#ffd98a" />}
          <FairyLights key={ys.join()} ys={ys} />
        </>
      )}
    </>
  )
}
