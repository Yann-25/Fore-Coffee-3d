import { Text } from '@react-three/drei'
import { B, Cyl, Sph, Tor, GlassMat, Pastry } from '../scene/parts'

const STEEL = { c: '#9ca3a8', m: 0.9, rg: 0.28, k: 'metal' }
const DSTEEL = { c: '#5b6167', m: 0.85, rg: 0.35, k: 'metal' }
const rnd = (i) => Math.abs(Math.sin(i * 78.233 + 3.1) * 43758.5453) % 1

// [warna butir topping, warna gundukan]: 6 pan baris belakang, lalu 6 pan baris depan
const PANS = [
  [['#f48fb1', '#ffd54f', '#4fc3f7', '#81c784', '#ffffff'], '#f5d0d8'], // sprinkles
  [['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00'], '#f0d27a'], // permen warna-warni
  [['#2b2523', '#3d3430'], '#2b2523'],                                  // remah cokelat
  [['#d9b27c', '#c49a63'], '#d9b27c'],                                  // kacang
  [['#3a3330', '#5a4a40'], '#4a3d36'],                                  // cookie
  [['#e8cfa8', '#f1dfc0'], '#e8cfa8'],                                  // wafer
  [['#d32f2f', '#e53935', '#b71c1c'], '#c62828'],                       // stroberi
  [['#fff3c4', '#f6e7a8'], '#f6e7a8'],                                  // pisang
  [['#f8bbd0', '#b3e5fc', '#fff9c4', '#c5e1a5'], '#fce4ec'],            // sereal pastel
  ['donut', null],                                                      // mini donut
  [['#e53935', '#fdd835', '#43a047', '#fb8c00', '#ab47bc'], '#ffb74d'], // gummy
  [['#d32f2f', '#b71c1c'], '#d32f2f'],                                  // ceri
]

function Caster({ p }) {
  return (
    <group position={p}>
      <Cyl p={[0, 0.095, 0]} r={0.008} h={0.05} c="#777777" m={0.8} seg={8} />
      <B p={[0, 0.075, 0]} s={[0.05, 0.012, 0.035]} {...DSTEEL} />
      <Cyl p={[0, 0.045, 0]} r={0.042} h={0.032} rot={[0, 0, Math.PI / 2]} c="#1b1b1b" rg={0.8} />
      <Cyl p={[0, 0.045, 0]} r={0.018} h={0.036} rot={[0, 0, Math.PI / 2]} c="#b9bdc1" m={0.9} rg={0.3} />
    </group>
  )
}

function ConeStack({ p }) {
  const H = 0.24
  return (
    <group position={p}>
      <Cyl p={[0, -0.015, 0]} r={0.018} rtop={0.03} h={0.04} {...STEEL} />
      <Cyl p={[0, H / 2, 0]} r={0.004} rtop={0.036} h={H} c="#d9a96a" rg={0.85} seg={16} />
      {[0.4, 0.6, 0.8].map((t) => (
        <Tor key={t} p={[0, H * t, 0]} R={0.004 + 0.032 * t} t={0.003} rot={[Math.PI / 2, 0, 0]} c="#b98750" />
      ))}
    </group>
  )
}

// kompartemen terbuka di sisi kiri/kanan: tempat cone + tumpukan tisu/cup
function Side({ sx }) {
  const cx = sx * 0.6
  return (
    <group>
      <B p={[sx * 0.745, 0.46, 0]} s={[0.02, 0.66, 0.7]} {...STEEL} />
      <B p={[cx, 0.46, -0.335]} s={[0.26, 0.66, 0.02]} {...STEEL} />
      <B p={[cx, 0.14, 0]} s={[0.26, 0.02, 0.66]} {...STEEL} />
      <B p={[cx, 0.5, 0]} s={[0.26, 0.02, 0.66]} {...STEEL} />
      <B p={[cx, 0.25, 0.02]} s={[0.2, 0.2, 0.22]} c={sx < 0 ? '#d9c6a3' : '#f2f2ef'} rg={0.95} />
      {[-0.06, 0.06].flatMap((dx) => [-0.1, 0.1].map((dz) => (
        <ConeStack key={dx + '_' + dz} p={[cx + dx, 0.54, dz]} />
      )))}
      {/* pegangan samping */}
      <Cyl p={[sx * 0.8, 0.76, 0]} r={0.011} h={0.5} rot={[Math.PI / 2, 0, 0]} {...STEEL} />
      {[-1, 1].map((sz) => (
        <Cyl key={sz} p={[sx * 0.775, 0.76, sz * 0.25]} r={0.011} h={0.055} rot={[0, 0, Math.PI / 2]} {...STEEL} />
      ))}
    </group>
  )
}

function Pan({ x, z, i, pal, mound }) {
  return (
    <group>
      <B p={[x, 0.876, z]} s={[0.118, 0.06, 0.2]} {...STEEL} />
      {pal === 'donut' ? (
        <group position={[x, 0.906, z]} scale={0.55}>
          <Pastry kind="donut" i={i} p={[0, 0, -0.1]} />
          <Pastry kind="donut" i={i + 2} p={[0, 0, 0.1]} />
        </group>
      ) : (
        <>
          <Sph p={[x, 0.91, z]} r={0.05} sc={[1, 0.45, 1.7]} c={mound} rg={0.9} />
          {[0, 1, 2, 3, 4].map((j) => (
            <Sph
              key={j}
              p={[x + (rnd(i * 10 + j) - 0.5) * 0.07, 0.931, z + (rnd(i * 10 + j + 50) - 0.5) * 0.13]}
              r={0.011} c={pal[j % pal.length]} rg={0.5}
            />
          ))}
        </>
      )}
    </group>
  )
}

function Bottle({ p, c, tall }) {
  const h = tall ? 0.17 : 0.13
  return (
    <group position={p}>
      <Cyl p={[0, h / 2, 0]} r={0.022} h={h} c={c} rg={0.4} />
      <Sph p={[0, h, 0]} r={0.022} sc={[1, 0.6, 1]} c={c} rg={0.4} />
      <Cyl p={[0, h + 0.03, 0]} r={0.011} rtop={0.004} h={0.04} c="#f5f5f0" rg={0.4} />
    </group>
  )
}

function Pane({ p, s, rot }) {
  return (
    <mesh position={p} rotation={rot}>
      <boxGeometry args={s} />
      <GlassMat op={0.16} />
    </mesh>
  )
}

// kaca hood miring (sneeze guard) di atas pan topping
function Hood() {
  const cx = -0.32
  const ang = 0.577
  const len = 0.566
  return (
    <group>
      <Pane p={[cx, 1.11, -0.23]} s={[0.82, 0.42, 0.006]} />
      <Pane p={[cx, 1.17, 0]} s={[0.82, 0.006, len]} rot={[ang, 0, 0]} />
      {[-0.725, 0.085].map((x) => (
        <group key={x}>
          <Pane p={[x, 1.05, 0]} s={[0.006, 0.3, 0.48]} />
          <Cyl p={[x, 1.11, -0.24]} r={0.008} h={0.42} {...STEEL} />
          <Cyl p={[x, 0.96, 0.24]} r={0.008} h={0.12} {...STEEL} />
          <Cyl p={[x, 1.17, 0]} r={0.008} h={len} rot={[Math.PI / 2 + ang, 0, 0]} {...STEEL} />
        </group>
      ))}
      <B p={[cx, 1.32, -0.24]} s={[0.84, 0.014, 0.014]} {...STEEL} />
      <B p={[cx, 1.02, 0.24]} s={[0.84, 0.014, 0.014]} {...STEEL} />
      {/* rak display kecil di bagian atas */}
      <B p={[cx, 1.2, -0.19]} s={[0.8, 0.012, 0.08]} {...STEEL} />
      {['#f8bbd0', '#fff3c4', '#b3e5fc', '#c5e1a5', '#ffe0b2', '#e1bee7'].map((c, k) => (
        <group key={k}>
          <B p={[-0.66 + k * 0.125, 1.225, -0.19]} s={[0.1, 0.03, 0.07]} c="#f4f4f2" rg={0.5} />
          <B p={[-0.66 + k * 0.125, 1.242, -0.19]} s={[0.09, 0.006, 0.06]} c={c} rg={0.8} />
        </group>
      ))}
    </group>
  )
}

function SoftServe() {
  const btn = ['#e8e8e8', '#e8e8e8', '#e8e8e8', '#d33333']
  return (
    <group position={[0.5, 0.84, -0.08]}>
      <B p={[0, 0.34, 0]} s={[0.38, 0.68, 0.44]} {...STEEL} />
      <B p={[0, 0.7, 0]} s={[0.3, 0.04, 0.36]} {...DSTEEL} />
      <B p={[0, 0.5, 0.221]} s={[0.3, 0.2, 0.006]} c="#111111" rg={0.4} />
      <B p={[0, 0.58, 0.224]} s={[0.26, 0.05, 0.004]} c="#0b0b0b" />
      <Text position={[0, 0.58, 0.228]} fontSize={0.014} lineHeight={1.2} color="#ffffff" anchorX="center" anchorY="middle" textAlign="center">
        {'SOFT SERVE\nICE CREAM'}
      </Text>
      {btn.map((c, k) => (
        <Cyl key={k} p={[-0.075 + k * 0.05, 0.43, 0.226]} r={0.012} h={0.006} rot={[Math.PI / 2, 0, 0]} c={c} rg={0.4} />
      ))}
      {/* rumah nozzle + tuas */}
      <B p={[0, 0.24, 0.27]} s={[0.16, 0.22, 0.1]} c="#151515" rg={0.5} />
      <Cyl p={[0, 0.115, 0.285]} r={0.028} rtop={0.018} h={0.05} c="#e8e8e8" m={0.8} rg={0.3} />
      <Tor p={[0, 0.09, 0.285]} R={0.026} t={0.008} rot={[Math.PI / 2, 0, 0]} c="#cccccc" m={0.8} rg={0.3} />
      <Cyl p={[0, 0.43, 0.285]} r={0.012} h={0.13} rot={[0.5, 0, 0]} c="#111111" rg={0.5} />
      <Sph p={[0, 0.49, 0.315]} r={0.022} c="#111111" rg={0.5} />
      {/* drip tray hitam */}
      <B p={[0, 0.025, 0.3]} s={[0.3, 0.03, 0.16]} c="#1a1a1a" rg={0.5} />
      {[-2, -1, 0, 1, 2].map((k) => (
        <B key={k} p={[0, 0.043, 0.3 + k * 0.03]} s={[0.28, 0.004, 0.006]} c="#555555" m={0.8} rg={0.4} />
      ))}
    </group>
  )
}

export default function ToppingStation() {
  return (
    <group position={[-0.55, 0, -3.62]}>
      {/* roda */}
      {[-0.66, 0.66].flatMap((x) => [-0.28, 0.28].map((z) => <Caster key={x + '_' + z} p={[x, 0, z]} />))}
      {/* rangka + kabinet tengah */}
      <B p={[0, 0.13, 0]} s={[1.46, 0.03, 0.66]} {...STEEL} />
      <B p={[0, 0.46, 0]} s={[0.92, 0.66, 0.66]} {...STEEL} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <B p={[s * 0.23, 0.46, 0.336]} s={[0.44, 0.58, 0.012]} {...DSTEEL} />
          <B p={[s * 0.075, 0.46, 0.344]} s={[0.06, 0.115, 0.01]} {...STEEL} />
          <B p={[s * 0.075, 0.46, 0.349]} s={[0.045, 0.1, 0.006]} c="#1a1a1a" />
        </group>
      ))}
      <B p={[0.26, 0.63, 0.343]} s={[0.2, 0.05, 0.006]} c="#101010" />
      <Text position={[0.26, 0.63, 0.347]} fontSize={0.011} lineHeight={1.2} color="#e8e8e8" anchorX="center" anchorY="middle" textAlign="center">
        {'ICE CREAM & DONUTS\nTOPPING STATION'}
      </Text>
      <Side sx={-1} />
      <Side sx={1} />
      {/* meja atas + LED hangat di bawah tepi */}
      <B p={[0, 0.82, 0]} s={[1.5, 0.04, 0.7]} {...STEEL} />
      <B p={[0, 0.795, 0.352]} s={[1.44, 0.012, 0.008]} c="#ffb04a" e="#ffa43a" ei={2.5} />
      {/* sumur topping */}
      <B p={[-0.32, 0.846, 0]} s={[0.8, 0.012, 0.48]} c="#6e757b" m={0.8} rg={0.4} />
      <B p={[-0.32, 0.87, -0.24]} s={[0.82, 0.025, 0.02]} {...STEEL} />
      <B p={[-0.32, 0.87, 0.24]} s={[0.82, 0.025, 0.02]} {...STEEL} />
      <B p={[-0.73, 0.87, 0]} s={[0.02, 0.025, 0.5]} {...STEEL} />
      <B p={[0.09, 0.87, 0]} s={[0.02, 0.025, 0.5]} {...STEEL} />
      {PANS.map(([pal, mound], n) => (
        <Pan key={n} i={n} x={-0.66 + (n % 6) * 0.125} z={n < 6 ? -0.115 : 0.115} pal={pal} mound={mound} />
      ))}
      <Hood />
      {/* rak botol saus */}
      <B p={[0.19, 0.86, 0]} s={[0.18, 0.03, 0.46]} {...STEEL} />
      <B p={[0.19, 0.9, -0.225]} s={[0.18, 0.06, 0.01]} {...STEEL} />
      {[[0.145, -0.15], [0.235, -0.15], [0.145, 0], [0.235, 0], [0.145, 0.15], [0.235, 0.15]].map(([x, z], k) => (
        <Bottle key={k} p={[x, 0.875, z]} tall={z < 0} c={['#5b3a22', '#5b3a22', '#c62828', '#6d4a2c', '#f3efe6', '#c62828'][k]} />
      ))}
      <SoftServe />
    </group>
  )
}