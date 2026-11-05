import { Html } from '@react-three/drei'
import { DIM, FLOOR1_ZONES, FLOOR2_ZONES, isZoneVisible, zoneForTheme } from '../../data/sceneConfig'
import { useStore } from '../../store/useStore'
import Building from './Building'
import Floor1Interior from '../floor1/Floor1Interior'
import Floor2Interior from '../floor2/Floor2Interior'
import Atmosphere, { WarmLight } from './Atmosphere'

// Overlay denah (tombol "Zona")
function ZoneOverlay({ zones, baseY, christmasTheme }) {
  return zones.filter((z) => isZoneVisible(z.id, christmasTheme)).map((zone) => {
    const z = zoneForTheme(zone, christmasTheme)
    const w = z.x1 - z.x0
    const d = z.z1 - z.z0
    const cx = (z.x0 + z.x1) / 2 - DIM.W / 2
    const cz = (z.z0 + z.z1) / 2 - DIM.D / 2
    return (
      <mesh key={z.id} position={[cx, baseY + 0.09, cz]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w, d]} />
        <meshBasicMaterial color={z.color} transparent opacity={0.4} depthWrite={false} />
        <Html center style={{ pointerEvents: 'none' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#111', background: 'rgba(255,255,255,0.8)', padding: '1px 5px', borderRadius: 4, whiteSpace: 'nowrap' }}>
            {z.label}
          </div>
        </Html>
      </mesh>
    )
  })
}

const Y2 = DIM.FLOOR_H + 0.05
// [x, y, z, intensitas dasar]
const F1_LIGHTS = [[-4.3, 2.5, 1.5, 14], [-0.8, 2.5, 1.5, 14], [-2.5, 2.5, 3.2, 12], [2.9, 2.6, -2.2, 10]]
const F2_LIGHTS = [[0.8, 2.5, -2.6, 14], [1.1, 2.5, 0.5, 14], [1.0, 2.5, 2.8, 14]]

export default function Scene() {
  const floor = useStore((s) => s.floor)
  const showZones = useStore((s) => s.showZones)
  const christmasTheme = useStore((s) => s.christmasTheme)
  const f1 = floor === '1' || floor === 'all'
  const f2 = floor === '2' || floor === 'all'
  return (
    <>
      <Atmosphere />
      <Building />
      {f1 && <Floor1Interior christmasTheme={christmasTheme} />}
      {f2 && <Floor2Interior christmasTheme={christmasTheme} />}
      {f1 && F1_LIGHTS.map(([x, y, z, i], k) => <WarmLight key={'a' + k} p={[x, y, z]} base={i} />)}
      {f2 && F2_LIGHTS.map(([x, y, z, i], k) => <WarmLight key={'b' + k} p={[x, Y2 + y, z]} base={i} />)}
      {showZones && f1 && <ZoneOverlay zones={FLOOR1_ZONES} baseY={0} christmasTheme={christmasTheme} />}
      {showZones && f2 && <ZoneOverlay zones={FLOOR2_ZONES} baseY={DIM.FLOOR_H} christmasTheme={christmasTheme} />}
    </>
  )
}
