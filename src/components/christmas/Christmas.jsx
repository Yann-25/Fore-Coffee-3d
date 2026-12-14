
import { Text } from '@react-three/drei'
import { B, Cyl, Sph, Tor } from '../scene/parts'
import SnowflakeDecals from './SnowflakeDecals'


// =====================================================
// GIFT BOX
// =====================================================

export function Gift({
  p = [0, 0, 0],
  s = [0.3, 0.3, 0.3],
  c = '#c62828',
  rb = '#d4af37',
  ry = 0
}) {
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B p={[0, s[1] / 2, 0]} s={s} c={c} rg={0.5} />
      <B
        p={[0, s[1] / 2, s[2] / 2 + 0.006]}
        s={[s[0] + 0.01, s[1] + 0.01, 0.025]}
        c={rb}
      />
      <B
        p={[0, s[1] / 2, 0]}
        s={[0.035, s[1] + 0.015, s[2] + 0.015]}
        c={rb}
      />
      <B
        p={[0, s[1] + 0.005, 0]}
        s={[s[0] + 0.015, 0.025, s[2] + 0.015]}
        c={rb}
      />
      <Tor p={[-0.065, s[1] + 0.06, 0]} R={0.07} t={0.025}
        sc={[1.2, 0.7, 0.5]} c={rb} />
      <Tor p={[0.065, s[1] + 0.06, 0]} R={0.07} t={0.025}
        sc={[1.2, 0.7, 0.5]} c={rb} />
      <Sph p={[0, s[1] + 0.06, 0]} r={0.035} c="#fff0c2" />
    </group>
  )
}

// =====================================================
// CHRISTMAS TREE
// =====================================================

export function XmasTree({ p = [0, 0, 0], scale = 1 }) {
  const orn = Array.from({ length: 30 }, (_, i) => {
    const y = 0.48 + i * 0.047
    const a = i * 2.399
    const rr = (0.58 * (1.85 - y)) / 1.37

    return {
      y,
      x: Math.cos(a) * rr,
      z: Math.sin(a) * rr,
      c: i % 2 ? '#d4af37' : '#c62828'
    }
  })

  const lights = Array.from({ length: 42 }, (_, i) => {
    const y = 0.48 + i * 0.034
    const a = i * 1.71
    const rr = (0.58 * (1.85 - y)) / 1.37 * 1.02

    return {
      y,
      x: Math.cos(a) * rr,
      z: Math.sin(a) * rr
    }
  })

  return (
    <group position={p} scale={scale}>
      <Cyl p={[0, 0.2, 0]} r={0.09} h={0.4} c="#5b3a22" />

      {[
        [0.58, 0.72, 0.78],
        [0.46, 0.68, 1.15],
        [0.34, 0.62, 1.5]
      ].map(([r, h, y], i) => (
        <mesh key={i} position={[0, y, 0]} castShadow>
          <coneGeometry args={[r, h, 28]} />
          <meshStandardMaterial color="#176b3a" roughness={0.88} />
        </mesh>
      ))}

      {orn.map((o, i) => (
        <Sph key={i} p={[o.x, o.y, o.z]}
          r={0.045} c={o.c} rg={0.18} m={0.45} />
      ))}

      {lights.map((l, i) => (
        <Sph key={'l' + i} p={[l.x, l.y, l.z]}
          r={0.022} c="#fff4c2" e="#ffd86b" ei={5} />
      ))}

      <Sph p={[0, 1.88, 0]} r={0.085}
        sc={[1, 1, 0.55]} c="#ffd54f" e="#ffc400" ei={3} />
    </group>
  )
}

// =====================================================
// BOW
// =====================================================

function Bow({ p = [0, 0, 0], scale = 1, color = '#c62828' }) {
  return (
    <group position={p} scale={scale}>
      <Tor p={[-0.09, 0, 0]} R={0.1} t={0.035}
        sc={[1.25, 0.72, 0.45]} rot={[0, 0, 0.35]} c={color} />

      <Tor p={[0.09, 0, 0]} R={0.1} t={0.035}
        sc={[1.25, 0.72, 0.45]} rot={[0, 0, -0.35]} c={color} />

      <Sph p={[0, 0, 0.015]} r={0.055}
        sc={[1, 1, 0.7]} c="#d4af37" />

      <B p={[-0.09, -0.13, 0]}
        s={[0.055, 0.2, 0.025]}
        rot={[0, 0, -0.35]} c={color} />

      <B p={[0.1, -0.13, 0]}
        s={[0.055, 0.2, 0.025]}
        rot={[0, 0, 0.35]} c={color} />
    </group>
  )
}

// =====================================================
// SANTA 3D DI ATAS GIANT CUP
// =====================================================

function CupSanta() {
  return (
    <group position={[-0.17, 1.68, 0.08]} scale={0.85}>
      {/* Badan */}
      <Sph p={[0, 0.14, 0]} r={0.16}
        sc={[1, 0.95, 0.8]} c="#c62828" />

      {/* Wajah */}
      <Sph p={[0, 0.39, 0.02]} r={0.13} c="#f4c9a8" />

      {/* Jenggot */}
      <Sph p={[0, 0.29, 0.11]} r={0.12}
        sc={[1.15, 0.8, 0.65]} c="#ffffff" />

      <Sph p={[-0.045, 0.41, 0.135]} r={0.014} c="#222222" />
      <Sph p={[0.045, 0.41, 0.135]} r={0.014} c="#222222" />
      <Sph p={[0, 0.37, 0.15]} r={0.025} c="#e89a8d" />

      {/* Topi */}
      <mesh position={[0, 0.57, 0]} rotation={[0, 0, -0.12]} castShadow>
        <coneGeometry args={[0.13, 0.28, 20]} />
        <meshStandardMaterial color="#c62828" roughness={0.8} />
      </mesh>

      <Tor p={[0, 0.48, 0]} R={0.12} t={0.035} c="#ffffff" />
      <Sph p={[0, 0.72, 0]} r={0.045} c="#ffffff" />

      {/* Tangan kanan melambai */}
      <group position={[0.18, 0.25, 0.02]} rotation={[0, 0, -0.8]}>
        <Cyl p={[0, 0.11, 0]} r={0.045} h={0.22} c="#c62828" />
        <Sph p={[0, 0.23, 0]} r={0.055} c="#ffffff" />
        <Sph p={[0, 0.29, 0]} r={0.045} c="#f4c9a8" />
      </group>

      {/* Tangan kiri */}
      <group position={[-0.18, 0.25, 0.02]} rotation={[0, 0, 0.8]}>
        <Cyl p={[0, 0.11, 0]} r={0.045} h={0.22} c="#c62828" />
        <Sph p={[0, 0.23, 0]} r={0.055} c="#ffffff" />
        <Sph p={[0, 0.29, 0]} r={0.045} c="#f4c9a8" />
      </group>
    </group>
  )
}

// =====================================================
// GARLAND PADA CUP
// =====================================================

function CupGarland({ y, radius }) {
  return (
    <group position={[0, y, radius + 0.02]}>
      {Array.from({ length: 13 }, (_, i) => {
        const x = -0.3 + i * 0.05

        return (
          <Sph
            key={i}
            p={[x, -0.04 + Math.sin(i * 0.55) * 0.035, 0]}
            r={0.022}
            c="#176b3a"
          />
        )
      })}

      <Bow p={[0, 0.01, 0.015]} scale={0.65} color="#176b3a" />

      <Sph p={[-0.25, -0.09, 0]} r={0.025} c="#c62828" />
      <Sph p={[0.25, -0.09, 0]} r={0.025} c="#d4af37" />
    </group>
  )
}

// =====================================================
// GIANT CUP CHRISTMAS EDITION
// =====================================================

export function GiantCup({ p = [0, 0, 0], scale = 1 }) {
  const rAt = (y) => 0.34 + 0.12 * (y / 1.7)

  return (
    <group position={p} scale={scale}>
      {/* Badan cup merah */}
      <Cyl
        p={[0, 0.85, 0]}
        r={0.34}
        rtop={0.46}
        h={1.7}
        c="#b71c2c"
        rg={0.48}
        seg={48}
      />

      {/* Bibir cup */}
      <Tor p={[0, 1.7, 0]} R={0.46} t={0.04}
        rot={[Math.PI / 2, 0, 0]} c="#f7eee2" />

      <Tor p={[0, 0.025, 0]} R={0.34} t={0.025}
        rot={[Math.PI / 2, 0, 0]} c="#f7eee2" />

      {/* Tulisan utama */}
      <Text
        position={[0, 1.38, rAt(1.38) + 0.015]}
        fontSize={0.18}
        color="#ffe9bd"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor="#7b101b"
      >
        Merry
      </Text>

      <Text
        position={[0, 1.17, rAt(1.17) + 0.015]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor="#7b101b"
      >
        Christmas
      </Text>

      <Text
        position={[0, 0.98, rAt(0.98) + 0.018]}
        fontSize={0.085}
        color="#ffe9bd"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.04}
      >
        FORE FRIENDS
      </Text>

      {/* Garland */}
      <CupGarland y={0.78} radius={rAt(0.78)} />

      {/* Pohon Natal mini */}
      <group position={[-0.2, 0.28, rAt(0.28) + 0.025]} scale={0.25}>
        <Cyl p={[0, 0.04, 0]} r={0.035} h={0.12} c="#8a6038" />

        <mesh position={[0, 0.2, 0]}>
          <coneGeometry args={[0.17, 0.34, 16]} />
          <meshStandardMaterial color="#176b3a" />
        </mesh>

        <Sph p={[0.03, 0.26, 0.12]} r={0.035} c="#d4af37" />
        <Sph p={[-0.07, 0.17, 0.12]} r={0.03} c="#c62828" />
      </group>

      {/* Santa kecil pada badan cup */}
      <group position={[0.19, 0.27, rAt(0.27) + 0.025]} scale={0.23}>
        <Sph p={[0, 0.12, 0]} r={0.1} c="#c62828" />
        <Sph p={[0, 0.27, 0.02]} r={0.09} c="#f4c9a8" />
        <Sph p={[0, 0.19, 0.07]} r={0.08} c="#ffffff" />
        <Sph p={[0, 0.44, 0]} r={0.1} c="#c62828" />
        <Sph p={[0, 0.52, 0]} r={0.035} c="#ffffff" />
        <Sph p={[-0.03, 0.29, 0.1]} r={0.012} c="#222222" />
        <Sph p={[0.03, 0.29, 0.1]} r={0.012} c="#222222" />
      </group>

      {/* Santa besar di bibir cup */}
      <CupSanta />
    </group>
  )
}

// =====================================================
// KEYCHAIN BASE / CHAIN
// =====================================================

function KeychainBase({ children }) {
  return (
    <group>
      {/* Ring gantungan */}
      <Tor
        p={[0, 0.48, 0]}
        R={0.095}
        t={0.018}
        c="#bfc4c9"
        m={0.9}
        rg={0.22}
      />

      {/* Penghubung ring */}
      {Array.from({ length: 4 }, (_, i) => (
        <Tor
          key={i}
          p={[0, 0.34 + i * 0.045, 0]}
          R={0.026}
          t={0.009}
          rot={[Math.PI / 2, 0, 0]}
          c="#c6cbd0"
          m={0.9}
        />
      ))}

      {children}
    </group>
  )
}

// =====================================================
// 1. RUDOLPH KEYCHAIN
// =====================================================

function ReindeerKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0.02, 0]}>
        {/* Badan */}
        <Sph p={[0, 0.09, 0]} r={0.13}
          sc={[0.95, 1.05, 0.8]} c="#a85a32" />

        {/* Kepala */}
        <Sph p={[0, 0.27, 0.025]} r={0.105} c="#b96b40" />

        {/* Telinga */}
        <Sph p={[-0.105, 0.3, 0]} r={0.055}
          sc={[1.2, 0.55, 0.6]} rot={[0, 0, 0.5]} c="#a85a32" />

        <Sph p={[0.105, 0.3, 0]} r={0.055}
          sc={[1.2, 0.55, 0.6]} rot={[0, 0, -0.5]} c="#a85a32" />

        {/* Tanduk */}
        <Cyl p={[-0.07, 0.4, 0]} r={0.018}
          h={0.13} rot={[0, 0, 0.3]} c="#593522" />

        <Cyl p={[0.07, 0.4, 0]} r={0.018}
          h={0.13} rot={[0, 0, -0.3]} c="#593522" />

        <Sph p={[-0.1, 0.46, 0]} r={0.035} c="#593522" />
        <Sph p={[0.1, 0.46, 0]} r={0.035} c="#593522" />

        {/* Mata dan hidung */}
        <Sph p={[-0.04, 0.29, 0.11]} r={0.013} c="#222222" />
        <Sph p={[0.04, 0.29, 0.11]} r={0.013} c="#222222" />
        <Sph p={[0, 0.25, 0.125]} r={0.035} c="#e31b23" />

        {/* Syal merah putih */}
        <B p={[0, 0.19, 0.09]}
          s={[0.22, 0.045, 0.045]} c="#ffffff" />

        <B p={[0.08, 0.1, 0.09]}
          s={[0.045, 0.15, 0.04]} rot={[0, 0, -0.2]} c="#c62828" />

        {/* Kaki */}
        {[-0.07, 0.07].map((x, i) => (
          <Sph key={i} p={[x, -0.035, 0]} r={0.045} c="#593522" />
        ))}
      </group>
    </KeychainBase>
  )
}

// =====================================================
// 2. CHRISTMAS TREE KEYCHAIN
// =====================================================

function TreeKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0, 0]}>
        <Cyl p={[0, -0.015, 0]} r={0.045}
          h={0.12} c="#8a6038" />

        {[
          [0.14, 0.18, 0.09],
          [0.105, 0.16, 0.19],
          [0.07, 0.14, 0.28]
        ].map(([r, h, y], i) => (
          <mesh key={i} position={[0, y, 0]} castShadow>
            <coneGeometry args={[r, h, 20]} />
            <meshStandardMaterial color="#168343" roughness={0.65} />
          </mesh>
        ))}

        <Sph p={[0, 0.39, 0]} r={0.035} c="#ffd54f" />

        {[
          [-0.07, 0.15],
          [0.07, 0.19],
          [-0.04, 0.26],
          [0.05, 0.31]
        ].map(([x, y], i) => (
          <Sph key={i} p={[x, y, 0.09]}
            r={0.027} c={i % 2 ? '#ffffff' : '#d4af37'} />
        ))}
      </group>
    </KeychainBase>
  )
}

// =====================================================
// 3. SANTA KEYCHAIN
// =====================================================

function SantaKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0, 0]}>
        {/* Badan */}
        <Sph p={[0, 0.08, 0]} r={0.13}
          sc={[1, 1.1, 0.8]} c="#c62828" />

        {/* Kepala */}
        <Sph p={[0, 0.28, 0.02]} r={0.105} c="#f4c9a8" />

        {/* Jenggot */}
        <Sph p={[0, 0.2, 0.1]} r={0.09}
          sc={[1.1, 0.75, 0.65]} c="#ffffff" />

        {/* Mata */}
        <Sph p={[-0.035, 0.3, 0.11]} r={0.012} c="#222222" />
        <Sph p={[0.035, 0.3, 0.11]} r={0.012} c="#222222" />

        {/* Topi */}
        <mesh position={[0, 0.42, 0]}>
          <coneGeometry args={[0.12, 0.2, 20]} />
          <meshStandardMaterial color="#c62828" />
        </mesh>

        <Tor p={[0, 0.37, 0]} R={0.1} t={0.025} c="#ffffff" />
        <Sph p={[0, 0.53, 0]} r={0.035} c="#ffffff" />

        {/* Ikat pinggang hitam */}
        <B p={[0, 0.075, 0.105]}
          s={[0.24, 0.035, 0.025]} c="#222222" />

        <B p={[0, 0.075, 0.125]}
          s={[0.055, 0.055, 0.018]} c="#d4af37" />

        {/* Kaki */}
        <Sph p={[-0.07, -0.045, 0]} r={0.045} c="#222222" />
        <Sph p={[0.07, -0.045, 0]} r={0.045} c="#222222" />
      </group>
    </KeychainBase>
  )
}

// =====================================================
// 4. GIFT KEYCHAIN
// =====================================================

function GiftKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0.04, 0]}>
        <B p={[0, 0.08, 0]}
          s={[0.23, 0.22, 0.15]} c="#c62828" />

        <B p={[0, 0.08, 0.08]}
          s={[0.045, 0.23, 0.015]} c="#f5d27a" />

        <B p={[0, 0.08, 0.08]}
          s={[0.23, 0.035, 0.015]} c="#f5d27a" />

        <Bow p={[0, 0.22, 0.08]}
          scale={0.65} color="#d4af37" />

        <Text
          position={[0, 0.08, 0.09]}
          fontSize={0.035}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          XMAS
        </Text>

        {[-0.08, 0.08].map((x, i) => (
          <Sph key={i} p={[x, 0.03, 0.09]}
            r={0.018} c="#ffffff" />
        ))}
      </group>
    </KeychainBase>
  )
}

// =====================================================
// 5. CANDY CANE KEYCHAIN
// =====================================================

function CandyCaneKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0, 0]}>
        {/* Batang candy cane */}
        <Cyl
          p={[0, 0.09, 0]}
          r={0.055}
          h={0.29}
          rot={[0, 0, -0.15]}
          c="#ffffff"
        />

        {/* Lengkungan atas */}
        <Tor
          p={[0.055, 0.245, 0]}
          R={0.075}
          t={0.05}
          rot={[0, 0, 0]}
          c="#ffffff"
        />

        {/* Garis merah */}
        {[-0.025, 0.045, 0.115, 0.185].map((y, i) => (
          <B
            key={i}
            p={[0, y, 0.056]}
            s={[0.115, 0.025, 0.012]}
            rot={[0, 0, -0.45]}
            c="#e31b23"
          />
        ))}

        <Bow p={[0.02, -0.025, 0.07]}
          scale={0.55} color="#176b3a" />
      </group>
    </KeychainBase>
  )
}

// =====================================================
// 6. SNOWMAN KEYCHAIN
// =====================================================

function SnowmanKeychain() {
  return (
    <KeychainBase>
      <group position={[0, 0, 0]}>
        {/* Badan */}
        <Sph p={[0, 0.07, 0]} r={0.12} c="#ffffff" />
        <Sph p={[0, 0.25, 0]} r={0.09} c="#ffffff" />

        {/* Mata */}
        <Sph p={[-0.03, 0.27, 0.085]} r={0.012} c="#222222" />
        <Sph p={[0.03, 0.27, 0.085]} r={0.012} c="#222222" />

        {/* Hidung wortel */}
        <Cyl p={[0, 0.23, 0.11]}
          r={0.018} rtop={0.002} h={0.07}
          rot={[Math.PI / 2, 0, 0]} c="#f28c28" />

        {/* Topi hitam */}
        <B p={[0, 0.36, 0]}
          s={[0.2, 0.035, 0.13]} c="#222222" />

        <B p={[0, 0.42, 0]}
          s={[0.12, 0.09, 0.11]} c="#222222" />

        <B p={[0, 0.41, 0.065]}
          s={[0.13, 0.02, 0.015]} c="#c62828" />

        {/* Syal merah putih */}
        <B p={[0, 0.15, 0.075]}
          s={[0.19, 0.035, 0.035]} c="#c62828" />

        <B p={[0.07, 0.07, 0.09]}
          s={[0.035, 0.13, 0.025]} c="#ffffff" />

        <B p={[0.07, 0.02, 0.105]}
          s={[0.035, 0.025, 0.02]} c="#c62828" />

        {/* Kancing */}
        {[0.06, 0.0, -0.05].map((y, i) => (
          <Sph key={i} p={[0, y, 0.115]}
            r={0.014} c="#222222" />
        ))}
      </group>
    </KeychainBase>
  )
}

// =====================================================
// CHRISTMAS KEYCHAIN DISPLAY
// =====================================================

export function ChristmasKeychainDisplay({
  p = [0, 0, 0],
  scale = 1
}) {
  const items = [
    { Component: ReindeerKeychain, x: -0.48, y: 0 },
    { Component: TreeKeychain, x: -0.16, y: 0 },
    { Component: SantaKeychain, x: 0.16, y: 0 },
    { Component: GiftKeychain, x: -0.48, y: -0.65 },
    { Component: CandyCaneKeychain, x: -0.16, y: -0.65 },
    { Component: SnowmanKeychain, x: 0.16, y: -0.65 }
  ]

  return (
    <group position={p} scale={scale}>
      {items.map(({ Component, x, y }, i) => (
        <group key={i} position={[x, y, 0]}>
          <Component />
        </group>
      ))}
    </group>
  )
}

// =====================================================
// WINDOW CHRISTMAS DECORATION
// =====================================================

export function WindowDecals() {
  const Z = 3.97

  return (
    <group>
      {[
        { x: -5.25, label: 'fore', sub: 'COFFEE' },
        { x: -3.75, label: 'Fore Donut', sub: '' },
      ].map(({ x, label, sub }) => (
        <group key={label} position={[x, 1.78, Z]}>
          <mesh>
            <circleGeometry args={[0.48, 48]} />
            <meshBasicMaterial color="#f5f2eb" side={2} transparent opacity={0.92} />
          </mesh>
          {label === 'fore' ? (
            <>
              <mesh position={[-0.045, 0.14, 0.01]} rotation={[0, 0, -0.16]} scale={[0.72, 1.35, 1]}>
                <torusGeometry args={[0.11, 0.012, 8, 32]} />
                <meshBasicMaterial color="#356448" />
              </mesh>
              <mesh position={[0.045, 0.14, 0.01]} rotation={[0, 0, 0.16]} scale={[0.72, 1.35, 1]}>
                <torusGeometry args={[0.11, 0.012, 8, 32]} />
                <meshBasicMaterial color="#356448" />
              </mesh>
              <B p={[0, 0.14, 0.015]} s={[0.014, 0.35, 0.012]} c="#356448" />
            </>
          ) : (
            <Text position={[0, 0.14, 0.015]} fontSize={0.3} color="#356448" anchorX="center" anchorY="middle">
              e
            </Text>
          )}
          <Text position={[0, -0.12, 0.015]} fontSize={label === 'fore' ? 0.2 : 0.12} color="#356448" anchorX="center" anchorY="middle">
            {label}
          </Text>
          {sub && (
            <Text position={[0, -0.29, 0.015]} fontSize={0.055} color="#51473a" anchorX="center" anchorY="middle" letterSpacing={0.07}>
              {sub}
            </Text>
          )}
        </group>
      ))}

      <SnowflakeDecals hasEntrance />

      {/* Garland atas kaca */}
      <B p={[-3, 3.0, Z]}
        s={[5.6, 0.12, 0.08]} c="#176b3a" />

      <B p={[4.9, 3.0, Z]}
        s={[2.0, 0.12, 0.08]} c="#176b3a" />

      {Array.from({ length: 18 }, (_, i) => (
        <Sph
          key={i}
          p={[-5.35 + i * 0.62,
            2.93 + Math.sin(i * 0.75) * 0.07,
            Z + 0.04]}
          r={0.045}
          c={i % 2 ? '#d4af37' : '#c62828'}
        />
      ))}

      {[-4.8, -2.2, 0.5, 3.0, 5.1].map((x) => (
        <Bow key={x} p={[x, 2.78, Z + 0.09]}
          scale={0.8} color="#c62828" />
      ))}
    </group>
  )
}

