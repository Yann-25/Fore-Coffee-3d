import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Edges } from '@react-three/drei'
import { DIM, zoneForTheme } from '../../data/sceneConfig'
import { ALL_ZONES, baseY } from '../../data/zoneInfo'
import { useStore } from '../../store/useStore'

// Sorotan 3D (kotak berdenyut + garis tepi + label) untuk zona yang dipilih
export default function ZoneFocus() {
  const id = useStore((s) => s.zone)
  const floor = useStore((s) => s.floor)
  const christmasTheme = useStore((s) => s.christmasTheme)
  const mat = useRef()
  useFrame(({ clock }) => {
    if (mat.current) mat.current.opacity = 0.11 + 0.07 * Math.sin(clock.elapsedTime * 3)
  })

  const zone = ALL_ZONES.find((q) => q.id === id)
  if (!zone) return null
  const z = zoneForTheme(zone, christmasTheme)
  if (floor !== 'all' && floor !== String(z.floor)) return null

  const col = z.color === '#ffffff' ? '#2f9e5b' : z.color
  const w = z.x1 - z.x0
  const d = z.z1 - z.z0
  const h = z.flat ? 0.5 : z.id === 'quiet' ? 3.2 : 2.0
  const cx = (z.x0 + z.x1) / 2 - DIM.W / 2
  const cz = (z.z0 + z.z1) / 2 - DIM.D / 2

  return (
    <group position={[cx, baseY(z.floor) + h / 2, cz]}>
      <mesh renderOrder={5}>
        <boxGeometry args={[w, h, d]} />
        <meshBasicMaterial ref={mat} color={col} transparent opacity={0.12} depthWrite={false} />
        <Edges color={col} />
      </mesh>
      <Html center position={[0, h / 2 + 0.25, 0]} style={{ pointerEvents: 'none' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#111', background: 'rgba(255,255,255,0.92)', padding: '3px 9px', borderRadius: 6, whiteSpace: 'nowrap', border: '2px solid ' + col }}>
          {z.label}
        </div>
      </Html>
    </group>
  )
}
