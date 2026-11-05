import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { B, Cyl, Sph } from './parts'

/* ---------- tekstur kain tenun halus (prosedural) ---------- */
let _weave
function weave() {
  if (_weave) return _weave
  const n = 128
  const c = document.createElement('canvas')
  c.width = c.height = n
  const g = c.getContext('2d')
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, n, n)
  for (let i = 0; i < n; i += 3) {
    g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(0, i, n, 1)
    g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(i, 0, 1, n)
  }
  _weave = new THREE.CanvasTexture(c)
  _weave.wrapS = _weave.wrapT = THREE.RepeatWrapping
  _weave.repeat.set(2, 2)
  _weave.colorSpace = THREE.SRGBColorSpace
  return _weave
}

/* ---------- geometri sofa (dibuat sekali per ukuran, dipakai bersama) ---------- */
function part(w, h, d, r, x, y, z, rx) {
  const g = new RoundedBoxGeometry(w, h, d, 3, r)
  if (rx) g.rotateX(rx)
  g.translate(x, y, z)
  return g
}

const cache = new Map()
function sofaGeo(w, d) {
  const key = w + '_' + d
  if (cache.has(key)) return cache.get(key)
  const hw = w / 2
  const hd = d / 2
  const n = w > 1 ? 2 : 1
  const cw = (w - 0.3) / n

  const frame = [
    part(w, 0.18, d, 0.05, 0, 0.18, 0),                    // dasar
    part(w, 0.56, 0.2, 0.08, 0, 0.55, -hd + 0.1),          // sandaran
    part(0.15, 0.34, d - 0.02, 0.07, -(hw - 0.075), 0.43, 0.01), // lengan kiri
    part(0.15, 0.34, d - 0.02, 0.07, hw - 0.075, 0.43, 0.01),    // lengan kanan
  ]
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.CylinderGeometry(0.025, 0.02, 0.1, 8)
      leg.translate(sx * (hw - 0.1), 0.05, sz * (hd - 0.1))
      frame.push(leg)
    }
  }

  const cushions = []
  for (let i = 0; i < n; i++) {
    const x = -hw + 0.15 + cw * (i + 0.5)
    cushions.push(part(cw - 0.02, 0.16, d - 0.22, 0.06, x, 0.35, 0.07))        // dudukan
    cushions.push(part(cw - 0.04, 0.38, 0.16, 0.06, x, 0.62, -hd + 0.27, -0.18)) // bantal sandaran
  }

  const out = { frame: mergeGeometries(frame, false), cush: mergeGeometries(cushions, false) }
  cache.set(key, out)
  return out
}

let _pil
const pillowGeo = () => _pil || (_pil = new RoundedBoxGeometry(0.3, 0.3, 0.1, 3, 0.04))

// [rangka, bantalan, bantal hias]: hijau sage khas Fore, krem, karamel
const TONES = [
  ['#7f9a7e', '#93ad92', '#f0e6d0'],
  ['#d9cbb0', '#e8dcc4', '#8fa68a'],
  ['#a86f3f', '#bd8350', '#f0e6d0'],
]

// Sofa menghadap +z (punggung di -z)
export function Sofa({ p = [0, 0, 0], ry = 0, w = 1.45, d = 0.78, tone = 0 }) {
  const [fc, cc, pc] = TONES[tone % 3]
  const { frame, cush } = useMemo(() => sofaGeo(w, d), [w, d])
  const pil = useMemo(pillowGeo, [])
  const map = useMemo(weave, [])
  const hw = w / 2
  const hd = d / 2
  const mat = (c) => <meshStandardMaterial color={c} map={map} bumpMap={map} bumpScale={0.6} roughness={1} />
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={frame} castShadow receiveShadow>{mat(fc)}</mesh>
      <mesh geometry={cush} castShadow receiveShadow>{mat(cc)}</mesh>
      <mesh geometry={pil} position={[hw - 0.3, 0.58, -hd + 0.42]} rotation={[-0.25, 0, 0.3]} castShadow>{mat(pc)}</mesh>
      {w > 1 && (
        <mesh geometry={pil} position={[-(hw - 0.3), 0.58, -hd + 0.42]} rotation={[-0.25, 0, -0.25]} castShadow>{mat(pc)}</mesh>
      )}
    </group>
  )
}

// Nama SofaGroup dipertahankan supaya file lantai tidak perlu diubah.
// 'big'   = 2 sofa 2-dudukan saling berhadapan + meja bundar
// 'small' = 2 sofa single berhadapan + meja kecil
export function SofaGroup({ p = [0, 0, 0], ry = 0, variant = 'big', tone = 0 }) {
  const big = variant === 'big'
  const w = big ? 1.45 : 0.8
  const d = 0.78
  const off = big ? 0.74 : 0.64
  const tr = big ? 0.3 : 0.22
  const TOP = 0.42 // permukaan meja, sedikit di bawah dudukan sofa (0,43 m)
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* karpet */}
      <B p={[0, big ? 0.006 : 0.009, 0]} s={[w + 0.3, 0.012, big ? 2.3 : 1.9]} c={big ? '#d9c7a3' : '#e4d8c2'} rg={1} />
      <Sofa p={[0, 0, -off]} ry={0} w={w} d={d} tone={tone} />
      <Sofa p={[0, 0, off]} ry={Math.PI} w={w} d={d} tone={tone} />
      {/* meja kopi pendek: top kayu + 3 kaki */}
      <Cyl p={[0, TOP - 0.025, 0]} r={tr} h={0.05} wood c="#b88a5a" rg={0.5} seg={32} />
      {[0, 2.094, 4.189].map((a) => (
        <Cyl key={a} p={[Math.sin(a) * tr * 0.62, (TOP - 0.05) / 2, Math.cos(a) * tr * 0.62]} r={0.022} rtop={0.016} h={TOP - 0.05} wood c="#8a6038" seg={8} />
      ))}
      {/* dekor meja: mug, tanaman kecil, lilin hangat */}
      <Cyl p={[tr * 0.4, TOP + 0.04, 0.03]} r={0.04} h={0.08} c="#f5f5f0" />
      <Cyl p={[-tr * 0.4, TOP + 0.025, -0.04]} r={0.04} h={0.05} c="#d9cdb8" />
      <Sph p={[-tr * 0.4, TOP + 0.075, -0.04]} r={0.06} c="#3a7d44" rg={0.9} />
      <Cyl p={[0, TOP + 0.03, tr * 0.5]} r={0.03} h={0.06} c="#fff3d6" e="#ffcf8a" ei={2.5} />
    </group>
  )
}

// kompatibilitas dengan kode sebelumnya
export const BoucleChair = Sofa