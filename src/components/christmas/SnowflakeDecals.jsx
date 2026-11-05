import { useMemo } from 'react'
import { DoubleSide } from 'three'
import { DIM } from '../../data/sceneConfig'

const GLASS_PANES = [-6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6]
const ENTRANCE_PANES = [-6, -4.5, -3, -1.5, 0, 1.5, 2.6, null, 4.3, 4.5, 6]
const FLAKES = [
  [0.28, 0.64, 0.17],
  [0.68, 1.26, 0.31],
  [0.33, 2.56, 0.24],
  [0.75, 2.02, 0.13],
]

function addCrystal(vertices, x, y, radius, rotation) {
  function stroke(ax, ay, bx, by, angle, width) {
    const dx = bx - ax
    const dy = by - ay
    const length = Math.hypot(dx, dy)
    const ox = -dy / length * width / 2
    const oy = dx / length * width / 2
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const start = [ax + ox, ay + oy]
    const oppositeStart = [ax - ox, ay - oy]
    const end = [bx + ox, by + oy]
    const oppositeEnd = [bx - ox, by - oy]
    for (const [u, v] of [start, oppositeStart, end, oppositeStart, oppositeEnd, end]) {
      vertices.push(x + radius * (u * cos - v * sin), y + radius * (u * sin + v * cos), 0)
    }
  }

  for (let arm = 0; arm < 6; arm++) {
    const angle = rotation + arm * Math.PI / 3
    stroke(0.16, 0, 1, 0, angle, 0.075)
    stroke(0.25, 0, 0.125, 0.217, angle, 0.058)
    stroke(0.5, 0, 0.25, 0.433, angle, 0.058)
    for (const [position, reach] of [[0.39, 0.17], [0.57, 0.23], [0.73, 0.19], [0.87, 0.12]]) {
      stroke(position, 0, position + reach * 0.65, reach, angle, 0.058)
      stroke(position, 0, position + reach * 0.65, -reach, angle, 0.058)
    }
  }
}

export default function SnowflakeDecals({ hasEntrance = false }) {
  const positions = useMemo(() => {
    const vertices = []
    const panes = hasEntrance ? ENTRANCE_PANES : GLASS_PANES
    for (let pane = 0; pane < panes.length - 1; pane++) {
      const left = panes[pane]
      const right = panes[pane + 1]
      if (left === null || right === null || right - left < 0.5) continue
      for (const [index, [u, y, radius]] of FLAKES.entries()) {
        // Sisakan ruang untuk logo bulat di kaca lantai 1.
        if (hasEntrance && (pane === 1 || pane === 2) && index === 3) continue
        const stagger = pane % 2 ? 0.07 : -0.04
        addCrystal(vertices, left + (right - left) * u, y + stagger, radius, pane * 0.17 + index * 0.29)
      }
    }
    return new Float32Array(vertices)
  }, [hasEntrance])

  return (
    <mesh position={[0, 0, DIM.D / 2 + 0.012]} renderOrder={1}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <meshBasicMaterial color="#fffaf2" side={DoubleSide} transparent opacity={0.75} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
