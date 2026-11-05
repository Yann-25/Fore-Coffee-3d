import { useEffect, useRef } from 'react'
import { RoundedBox, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { DIM } from '../../data/sceneConfig'
import { useStore } from '../../store/useStore'

const { W, D, FLOOR_H } = DIM
const HW = W / 2
const HD = D / 2
const T = 0.2                    // tebal dinding
const F1 = 0.05                  // permukaan lantai 1
const F2 = FLOOR_H + 0.05        // permukaan lantai 2
const TOP = 2 * FLOOR_H + 0.1    // puncak atap
const FZ = HD                    // bidang kaca depan (sisi pintu)
const DOOR_C = 3.45, DOOR_W = 1.7, DOOR_H = 2.4   // dari zona "door" di denah
const DX0 = DOOR_C - DOOR_W / 2
const DX1 = DOOR_C + DOOR_W / 2

function Box({ pos, size, color = '#efe9de', rough = 0.9, metal = 0 }) {
  return (
    <mesh position={pos} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={rough} metalness={metal} />
    </mesh>
  )
}

function GlassMat() {
  return (
    <meshPhysicalMaterial color="#cfe8ee" transparent opacity={0.22} roughness={0.05}
      metalness={0} envMapIntensity={1.6} side={THREE.DoubleSide} depthWrite={false} />
  )
}

function Glass({ x0, x1, y0, y1, z }) {
  return (
    <mesh position={[(x0 + x1) / 2, (y0 + y1) / 2, z]}>
      <planeGeometry args={[x1 - x0, y1 - y0]} />
      <GlassMat />
    </mesh>
  )
}

// Fasad kaca di sisi depan
function Facade({ y0, y1, hasDoor }) {
  const segs = hasDoor ? [[-HW, DX0], [DX1, HW]] : [[-HW, HW]]
  const xs = []
  for (let x = -HW; x <= HW + 0.001; x += 1.5) {
    if (!hasDoor || x < DX0 - 0.05 || x > DX1 + 0.05) xs.push(x)
  }
  const mid = (y0 + y1) / 2
  return (
    <group>
      {segs.map(([a, b], i) => (
        <group key={i}>
          <Glass x0={a} x1={b} y0={y0} y1={y1} z={FZ} />
          <Box pos={[(a + b) / 2, y0 + 0.075, FZ]} size={[b - a, 0.15, 0.12]} color="#8a8378" rough={0.7} />
          <Box pos={[(a + b) / 2, y1 - 0.03, FZ]} size={[b - a, 0.06, 0.1]} color="#2b2b2b" rough={0.4} metal={0.8} />
        </group>
      ))}
      {xs.map((x) => (
        <Box key={x} pos={[x, mid, FZ]} size={[0.06, y1 - y0, 0.1]} color="#2b2b2b" rough={0.4} metal={0.8} />
      ))}
    </group>
  )
}

function DoorLeaf({ side }) {
  const w = 0.85
  const dir = side === 'left' ? 1 : -1
  const hingeX = side === 'left' ? DX0 : DX1
  const rot = side === 'left' ? -1.2 : 1.2   // pintu terbuka keluar
  return (
    <group position={[hingeX, F1, FZ]} rotation={[0, rot, 0]}>
      <mesh position={[dir * w / 2, DOOR_H / 2, 0]}>
        <planeGeometry args={[w, DOOR_H]} />
        <GlassMat />
      </mesh>
      <Box pos={[dir * w / 2, DOOR_H - 0.04, 0]} size={[w, 0.08, 0.05]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[dir * w / 2, 0.06, 0]} size={[w, 0.12, 0.05]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[dir * 0.03, DOOR_H / 2, 0]} size={[0.06, DOOR_H, 0.05]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[dir * (w - 0.03), DOOR_H / 2, 0]} size={[0.06, DOOR_H, 0.05]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[dir * (w - 0.12), 1.0, 0.05]} size={[0.03, 0.5, 0.03]} color="#c9c9c9" rough={0.2} metal={1} />
    </group>
  )
}

function Door() {
  return (
    <group>
      <Glass x0={DX0} x1={DX1} y0={F1 + DOOR_H} y1={FLOOR_H - 0.5} z={FZ} />
      <Box pos={[(DX0 + DX1) / 2, F1 + DOOR_H, FZ]} size={[DOOR_W, 0.08, 0.1]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[DX0, (F1 + FLOOR_H - 0.5) / 2, FZ]} size={[0.08, FLOOR_H - 0.55, 0.12]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <Box pos={[DX1, (F1 + FLOOR_H - 0.5) / 2, FZ]} size={[0.08, FLOOR_H - 0.55, 0.12]} color="#2b2b2b" rough={0.4} metal={0.8} />
      <DoorLeaf side="left" />
      <DoorLeaf side="right" />
    </group>
  )
}

function Walls({ y0, y1 }) {
  const h = y1 - y0
  const cy = (y0 + y1) / 2
  return (
    <group>
      <Box pos={[0, cy, -HD - T / 2]} size={[W + 2 * T, h, T]} />
      <Box pos={[-HW - T / 2, cy, -T / 2]} size={[T, h, D + T]} />
      <Box pos={[HW + T / 2, cy, -T / 2]} size={[T, h, D + T]} />
    </group>
  )
}

const CONCRETE = { color: '#c9ced6', rough: 0.35 }

function ForeSign() {
  return (
    <group position={[-2.5, FLOOR_H - 0.21, FZ + 0.23]}>
      <RoundedBox args={[1.92, 0.43, 0.1]} radius={0.085} smoothness={4}>
        <meshStandardMaterial color="#536362" roughness={0.55} />
      </RoundedBox>
      {[-0.64, -0.56].map((x, i) => (
        <mesh key={x} position={[x, 0, 0.056]} scale={[0.68, 1, 1]} rotation={[0, 0, i ? 0.25 : -0.25]}>
          <torusGeometry args={[0.11, 0.009, 8, 32]} />
          <meshBasicMaterial color="#effffd" toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[-0.6, 0, 0.059]}>
        <boxGeometry args={[0.014, 0.29, 0.008]} />
        <meshBasicMaterial color="#effffd" toneMapped={false} />
      </mesh>
      <Text position={[0.2, 0.006, 0.059]} fontSize={0.3} color="#effffd" anchorX="center" anchorY="middle" letterSpacing={0.04}>
        fore
        <meshBasicMaterial color="#effffd" toneMapped={false} />
      </Text>
    </group>
  )
}

function ChristmasGreeting() {
  const glow = useRef(null)
  const letters = useRef(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 160
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold 99px Georgia, serif'
    ctx.shadowColor = '#f4a957'
    ctx.shadowBlur = 17
    ctx.fillStyle = '#fff6d5'
    ctx.fillText('Merry Christmas', 512, 80, 800)
    ctx.shadowBlur = 0
    ctx.fillStyle = '#ffcf77'
    for (const [x, y, size] of [[72, 78, 21], [952, 77, 21], [96, 48, 8], [930, 108, 8]]) {
      ctx.beginPath()
      ctx.moveTo(x, y - size)
      ctx.quadraticCurveTo(x + 3, y - 3, x + size, y)
      ctx.quadraticCurveTo(x + 3, y + 3, x, y + size)
      ctx.quadraticCurveTo(x - 3, y + 3, x - size, y)
      ctx.quadraticCurveTo(x - 3, y - 3, x, y - size)
      ctx.fill()
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    const material = letters.current
    material.map = texture
    material.needsUpdate = true
    return () => {
      material.map = null
      texture.dispose()
    }
  }, [])

  useFrame(({ clock }) => {
    const pulse = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 2.6)
    if (glow.current) glow.current.intensity = 0.35 + 0.9 * pulse
    if (letters.current) letters.current.color.setScalar(0.68 + 0.32 * pulse)
  })

  return (
    <group position={[3.2, FLOOR_H - 0.21, FZ + 0.23]}>
      <mesh>
        <planeGeometry args={[3.3, 3.3 * 160 / 1024]} />
        <meshBasicMaterial ref={letters} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight ref={glow} position={[0, 0, 0.17]} color="#ffad58" intensity={0.8} distance={2.1} />
    </group>
  )
}

function Floor1({ christmasTheme }) {
  return (
    <group>
      <Box pos={[0, 0, 0]} size={[W, 0.1, D]} {...CONCRETE} />
      <Walls y0={F1} y1={F2} />
      <Facade y0={F1} y1={FLOOR_H - 0.5} hasDoor />
      <Door />
      {/* fascia + signage */}
      <Box pos={[0, FLOOR_H - 0.225, FZ + 0.05]} size={[W + 0.4, 0.55, 0.3]} color="#d8cfbc" rough={0.7} />
      <ForeSign />
      {christmasTheme && <ChristmasGreeting />}
    </group>
  )
}

function Floor2() {
  return (
    <group>
      {/* lantai 2 dengan lubang tangga (x -6..-4.4, z -4..-1.7) */}
      <Box pos={[0, FLOOR_H, 1.15]} size={[W, 0.1, 5.7]} {...CONCRETE} />
      <Box pos={[0.8, FLOOR_H, -2.85]} size={[10.4, 0.1, 2.3]} {...CONCRETE} />
      <Walls y0={F2} y1={TOP} />
      <Facade y0={F2} y1={2 * FLOOR_H - 0.2} hasDoor={false} />
      {/* pagar kaca di tepi lubang tangga */}
      <mesh position={[-4.4, F2 + 0.5, -2.85]}>
        <boxGeometry args={[0.03, 1.0, 2.3]} />
        <GlassMat />
      </mesh>
      <Box pos={[-4.4, F2 + 1.0, -2.85]} size={[0.06, 0.05, 2.3]} color="#2b2b2b" rough={0.4} metal={0.8} />
    </group>
  )
}

// Tangga U-turn di zona tangga (x -6..-4.4, z -4..-1.7): 18 anak tangga
function Stairs() {
  const r = FLOOR_H / 18
  const items = []
  for (let i = 0; i < 8; i++) {
    const top = (i + 1) * r
    items.push(<Box key={'a' + i} pos={[-5.6, F1 + top / 2, -1.7 - 0.25 * (i + 0.5)]} size={[0.7, top, 0.25]} color="#9a7b5b" rough={0.6} />)
  }
  const landTop = 9 * r
  items.push(<Box key="land" pos={[-5.2, F1 + landTop / 2, -3.85]} size={[1.5, landTop, 0.3]} color="#9a7b5b" rough={0.6} />)
  for (let j = 0; j < 8; j++) {
    const top = 9 * r + (j + 1) * r
    items.push(<Box key={'b' + j} pos={[-4.8, F1 + top / 2, -3.7 + 0.25 * (j + 0.5)]} size={[0.7, top, 0.25]} color="#9a7b5b" rough={0.6} />)
  }
  return <group>{items}</group>
}

function Exterior() {
  return (
    <group>
      <mesh position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#8f9296" roughness={0.95} />
      </mesh>
      <Box pos={[0, 0, FZ + 1.6]} size={[W + 6, 0.1, 3.2]} color="#b9b4aa" rough={0.8} />
      {[-3.5, 0.5].map((x) => (
        <group key={x} position={[x, 0, FZ + 0.9]}>
          <Box pos={[0, 0.35, 0]} size={[1.4, 0.6, 0.6]} color="#8b5e3c" rough={0.8} />
          <mesh position={[-0.3, 0.9, 0]} castShadow><sphereGeometry args={[0.35, 16, 16]} /><meshStandardMaterial color="#2e6b3a" roughness={0.9} /></mesh>
          <mesh position={[0.3, 0.85, 0]} castShadow><sphereGeometry args={[0.32, 16, 16]} /><meshStandardMaterial color="#3a7d44" roughness={0.9} /></mesh>
        </group>
      ))}
    </group>
  )
}

export default function Building() {
  const floor = useStore((s) => s.floor)
  const showRoof = useStore((s) => s.showRoof)
  const christmasTheme = useStore((s) => s.christmasTheme)
  const f1 = floor === '1' || floor === 'all'
  const f2 = floor === '2' || floor === 'all'
  return (
    <group>
      <Exterior />
      {f1 && <Floor1 christmasTheme={christmasTheme} />}
      {f1 && <Stairs />}
      {f2 && <Floor2 />}
      {/* tepi atap depan (selalu tampil di lantai 2) */}
      {f2 && <Box pos={[0, 2 * FLOOR_H - 0.05, FZ + 0.05]} size={[W + 0.4, 0.3, 0.3]} color="#d8cfbc" rough={0.7} />}
      {f2 && showRoof && <Box pos={[0, 2 * FLOOR_H - 0.05, 0]} size={[W + 0.4, 0.3, D + 0.4]} color="#efe9de" />}
    </group>
  )
}
