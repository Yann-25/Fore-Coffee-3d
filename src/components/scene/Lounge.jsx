import { SofaGroup } from './Seating'
import { Pendant } from './parts'
import { DIM } from '../../data/sceneConfig'

// [x, z, variant, ry, tone]  (tone: 0 hijau sage, 1 krem, 2 karamel)
const SETS1 = [
  [-5.0, 0.35, 'big', 0, 0], [-3.5, 0.35, 'small', 0, 2], [-2.0, 0.35, 'big', 0, 1],
  [-0.45, 0.35, 'small', 0, 2], [1.1, 0.35, 'big', 0, 0],
  [-4.5, 2.75, 'big', 0, 1], [-2.9, 2.75, 'small', 0, 2], [-1.4, 2.75, 'big', 0, 0], [0.2, 2.75, 'small', 0, 2],
]

const H = Math.PI / 2
const SETS2 = [
  [-1.15, -3.0, 'big', H, 0], [1.1, -3.0, 'big', H, 1], [3.35, -3.0, 'big', H, 0],
  [-0.15, 2.75, 'big', H, 1], [2.1, 2.75, 'big', H, 0],
  [-2.65, 0.5, 'small', 0, 2], [-2.65, -1.45, 'small', 0, 2], [3.85, 2.7, 'small', 0, 2],
]

function Sets({ sets, top }) {
  return sets.map(([x, z, v, ry, t], i) => (
    <group key={i}>
      <SofaGroup p={[x, 0, z]} ry={ry} variant={v} tone={t} />
      <Pendant p={[x, 2.2, z]} top={top} />
    </group>
  ))
}

export function Lounge1() {
  return (
    <group position={[0, 0.05, 0]}>
      <Sets sets={SETS1} top={3.35} />
    </group>
  )
}

export function Lounge2() {
  return (
    <group position={[0, DIM.FLOOR_H + 0.05, 0]}>
      <Sets sets={SETS2} top={3.25} />
    </group>
  )
}