
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { B, Cyl, Sph, Tor } from '../scene/parts'

export default function SantaMascot({
  p = [0, 0, 0],
  scale = 1
}) {
  const bodyRef = useRef()
  const headRef = useRef()
  const armRef = useRef()
  const coffeeRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime

    // Animasi badan
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 1.5) * 0.025
      bodyRef.current.rotation.y = Math.sin(t * 0.7) * 0.045
    }

    // Animasi kepala
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 1.5) * 0.025
      headRef.current.rotation.y = Math.sin(t * 1.2) * 0.05
      headRef.current.rotation.x = Math.sin(t * 1.8) * 0.015
    }

    // Tangan melambai
    if (armRef.current) {
      armRef.current.rotation.z =
        -0.65 + Math.sin(t * 3) * 0.25
    }

    // Gelas kopi bergerak
    if (coffeeRef.current) {
      coffeeRef.current.rotation.z =
        Math.sin(t * 1.5) * 0.06
    }
  })

  // Ornamen pohon Natal
  const ornaments = [
    [-0.12, 0.85, 0.13, '#e52b36'],
    [0.13, 1.05, 0.12, '#f5d34c'],
    [-0.16, 1.28, 0.12, '#f5d34c'],
    [0.15, 1.48, 0.10, '#e52b36'],
    [0, 0.62, 0.16, '#e52b36'],
    [0.2, 0.9, -0.05, '#ffffff'],
    [-0.18, 1.12, -0.05, '#ffffff'],
    [0.05, 1.35, -0.08, '#e52b36']
  ]

  // Lampu Natal badan Santa
  const santaLights = [
    [-0.30, 1.02, 0.27, '#ff3030'],
    [-0.20, 1.10, 0.30, '#ffcf33'],
    [-0.08, 1.14, 0.31, '#36eaff'],
    [0.08, 1.14, 0.31, '#35ff68'],
    [0.20, 1.10, 0.30, '#ff3030'],
    [0.30, 1.02, 0.27, '#ffcf33'],

    [-0.34, 0.52, 0.22, '#36eaff'],
    [-0.24, 0.48, 0.27, '#ffcf33'],
    [-0.12, 0.45, 0.31, '#ff3030'],
    [0.12, 0.45, 0.31, '#35ff68'],
    [0.24, 0.48, 0.27, '#36eaff'],
    [0.34, 0.52, 0.22, '#ff3030']
  ]

  // Lampu pada topi Santa
  const hatLights = [
    [-0.19, 0.25, 0.235, '#ff3030'],
    [-0.09, 0.31, 0.27, '#36eaff'],
    [0.09, 0.31, 0.27, '#35ff68'],
    [0.19, 0.25, 0.235, '#ffcf33']
  ]

  return (
    <group position={p} scale={scale}>

      {/* ================================= */}
      {/* ALAS SALJU                       */}
      {/* ================================= */}

      <Cyl
        p={[0, 0.08, 0]}
        r={1.45}
        h={0.16}
        c="#fffaf0"
      />

      {/* ================================= */}
      {/* POHON NATAL                      */}
      {/* ================================= */}

      <group position={[0.85, 0.15, -0.12]}>

        <Cyl
          p={[0, 0.27, 0]}
          r={0.11}
          h={0.42}
          c="#754323"
        />

        <mesh position={[0, 0.75, 0]} castShadow>
          <coneGeometry args={[0.48, 0.85, 32]} />
          <meshStandardMaterial
            color="#08743b"
            roughness={0.85}
          />
        </mesh>

        <mesh position={[0, 1.05, 0]} castShadow>
          <coneGeometry args={[0.36, 0.72, 32]} />
          <meshStandardMaterial
            color="#0b8544"
            roughness={0.85}
          />
        </mesh>

        <mesh position={[0, 1.32, 0]} castShadow>
          <coneGeometry args={[0.24, 0.58, 32]} />
          <meshStandardMaterial
            color="#08743b"
            roughness={0.85}
          />
        </mesh>

        {/* Bintang pohon */}
        <mesh position={[0, 1.68, 0]}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshStandardMaterial
            color="#ffcf42"
            metalness={0.45}
            roughness={0.3}
            emissive="#ffb900"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Ornamen pohon */}
        {ornaments.map((o, i) => (
          <Sph
            key={i}
            p={[o[0], o[1], o[2]]}
            r={0.065}
            c={o[3]}
          />
        ))}

        {/* Lampu pohon */}
        {[0.68, 0.9, 1.13, 1.35].map((y, i) => (
          <group key={i}>
            <Sph
              p={[-0.27 + (i % 2) * 0.12, y, 0.16]}
              r={0.035}
              c="#ffd85c"
              e="#ffd85c"
              ei={2}
            />

            <Sph
              p={[0.23 - (i % 2) * 0.1, y + 0.08, 0.16]}
              r={0.035}
              c="#ff4545"
              e="#ff4545"
              ei={2}
            />
          </group>
        ))}

        {/* Pita pohon */}
        <Tor
          p={[0, 0.52, 0.27]}
          R={0.12}
          t={0.025}
          c="#e8c04c"
        />

        <pointLight
          position={[0, 1, 0.3]}
          color="#ffcf65"
          intensity={1.2}
          distance={2}
        />
      </group>

      {/* ================================= */}
      {/* KADO NATAL                       */}
      {/* ================================= */}

      {/* Kado merah */}
      <group position={[0.62, 0.18, 0.48]}>

        <B
          p={[0, 0.13, 0]}
          s={[0.34, 0.26, 0.3]}
          c="#c51e30"
        />

        <B
          p={[0, 0.27, 0]}
          s={[0.36, 0.045, 0.32]}
          c="#e6c04a"
        />

        <B
          p={[0, 0.14, 0.155]}
          s={[0.055, 0.26, 0.018]}
          c="#e6c04a"
        />

        <B
          p={[0, 0.14, 0]}
          s={[0.34, 0.26, 0.045]}
          c="#e6c04a"
        />

        <Sph p={[-0.06, 0.32, 0]} r={0.07} c="#e6c04a" />
        <Sph p={[0.06, 0.32, 0]} r={0.07} c="#e6c04a" />

      </group>

      {/* Kado hijau */}
      <group position={[1.12, 0.18, 0.4]}>

        <B
          p={[0, 0.12, 0]}
          s={[0.28, 0.24, 0.26]}
          c="#08743b"
        />

        <B
          p={[0, 0.25, 0]}
          s={[0.3, 0.045, 0.28]}
          c="#d9ad3e"
        />

        <B
          p={[0, 0.12, 0.14]}
          s={[0.045, 0.24, 0.02]}
          c="#d9ad3e"
        />

        <Sph
          p={[0, 0.3, 0]}
          r={0.065}
          c="#d9ad3e"
        />

      </group>

      {/* Kado kecil depan */}
      <group position={[0.2, 0.16, 0.78]}>

        <B
          p={[0, 0.11, 0]}
          s={[0.24, 0.22, 0.22]}
          c="#d7a23c"
        />

        <B
          p={[0, 0.23, 0]}
          s={[0.26, 0.04, 0.24]}
          c="#c51e30"
        />

        <B
          p={[0, 0.11, 0.115]}
          s={[0.04, 0.22, 0.02]}
          c="#c51e30"
        />

      </group>

      {/* ================================= */}
      {/* SANTA CLAUS                      */}
      {/* ================================= */}

      <group ref={bodyRef}>

        {/* SEPATU */}
        <Sph
          p={[-0.17, 0.19, 0.08]}
          r={0.14}
          sc={[1.3, 0.75, 1.5]}
          c="#171717"
        />

        <Sph
          p={[0.17, 0.19, 0.08]}
          r={0.14}
          sc={[1.3, 0.75, 1.5]}
          c="#171717"
        />

        {/* KAKI */}
        <Cyl
          p={[-0.16, 0.34, 0]}
          r={0.09}
          h={0.28}
          c="#c41220"
        />

        <Cyl
          p={[0.16, 0.34, 0]}
          r={0.09}
          h={0.28}
          c="#c41220"
        />

        {/* BADAN SANTA */}
        <Sph
          p={[0, 0.77, 0]}
          r={0.4}
          sc={[1.1, 1.25, 0.9]}
          c="#c41220"
        />

        {/* UJUNG BAJU PUTIH */}
        <Tor
          p={[0, 0.46, 0]}
          R={0.35}
          t={0.065}
          sc={[1, 1, 0.85]}
          c="#ffffff"
        />

        {/* KERAH */}
        <Tor
          p={[0, 1.04, 0]}
          R={0.2}
          t={0.05}
          c="#ffffff"
        />

        {/* SABUK */}
        <B
          p={[0, 0.72, 0.32]}
          s={[0.58, 0.09, 0.05]}
          c="#171717"
        />

        {/* GESPER */}
        <B
          p={[0, 0.72, 0.355]}
          s={[0.14, 0.15, 0.04]}
          c="#e5b33d"
        />

        {/* KANCING */}
        {[0.56, 0.73, 0.88].map((y, i) => (
          <Sph
            key={i}
            p={[0, y, 0.36]}
            r={0.025}
            c="#f5d34c"
          />
        ))}

        {/* ================================= */}
        {/* LAMPU NATAL BADAN SANTA           */}
        {/* ================================= */}

        {santaLights.map((light, i) => (
          <Sph
            key={`santa-light-${i}`}
            p={[light[0], light[1], light[2]]}
            r={0.045}
            c={light[3]}
            e={light[3]}
            ei={3}
            m={0.2}
            rg={0.2}
          />
        ))}

        {/* Cahaya hangat pada badan */}
        <pointLight
          position={[0, 0.95, 0.65]}
          color="#ffd36a"
          intensity={1.5}
          distance={2.5}
        />

        {/* LEHER */}
        <Cyl
          p={[0, 1.12, 0]}
          r={0.12}
          h={0.16}
          c="#f4c9a8"
        />

        {/* ================================= */}
        {/* KEPALA SANTA                     */}
        {/* ================================= */}

        <group
          ref={headRef}
          position={[0, 1.43, 0.015]}
        >

          {/* KEPALA */}
          <Sph
            p={[0, 0, 0]}
            r={0.3}
            c="#f4c9a8"
          />

          {/* TELINGA */}
          <Sph
            p={[-0.29, -0.01, -0.015]}
            r={0.075}
            c="#f4c9a8"
          />

          <Sph
            p={[0.29, -0.01, -0.015]}
            r={0.075}
            c="#f4c9a8"
          />

          {/* ALIS */}
          <Sph
            p={[-0.105, 0.13, 0.255]}
            r={0.05}
            sc={[1.5, 0.5, 0.6]}
            c="#ffffff"
          />

          <Sph
            p={[0.105, 0.13, 0.255]}
            r={0.05}
            sc={[1.5, 0.5, 0.6]}
            c="#ffffff"
          />

          {/* MATA */}
          <Sph
            p={[-0.105, 0.06, 0.27]}
            r={0.028}
            c="#171717"
          />

          <Sph
            p={[0.105, 0.06, 0.27]}
            r={0.028}
            c="#171717"
          />

          {/* PIPI */}
          <Sph
            p={[-0.18, -0.04, 0.235]}
            r={0.05}
            sc={[1, 0.8, 0.5]}
            c="#e98d7b"
          />

          <Sph
            p={[0.18, -0.04, 0.235]}
            r={0.05}
            sc={[1, 0.8, 0.5]}
            c="#e98d7b"
          />

          {/* HIDUNG */}
          <Sph
            p={[0, 0, 0.30]}
            r={0.05}
            c="#d87565"
          />

          {/* KUMIS */}
          <Sph
            p={[-0.095, -0.03, 0.235]}
            r={0.085}
            sc={[1.3, 0.7, 0.7]}
            c="#ffffff"
          />

          <Sph
            p={[0.095, -0.03, 0.235]}
            r={0.085}
            sc={[1.3, 0.7, 0.7]}
            c="#ffffff"
          />

          {/* JENGGOT */}
          <Sph
            p={[0, -0.20, 0.155]}
            r={0.23}
            sc={[1.3, 1.25, 0.75]}
            c="#ffffff"
          />

          <Sph
            p={[-0.15, -0.11, 0.205]}
            r={0.12}
            c="#ffffff"
          />

          <Sph
            p={[0.15, -0.11, 0.205]}
            r={0.12}
            c="#ffffff"
          />

          <Sph
            p={[0, -0.34, 0.18]}
            r={0.13}
            sc={[0.85, 1.2, 0.8]}
            c="#ffffff"
          />

          {/* ================================= */}
          {/* TOPI SANTA                       */}
          {/* ================================= */}

          {/* Dasar topi merah */}
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.30, 0.30, 0.12, 48]} />
            <meshStandardMaterial
              color="#c41220"
              roughness={0.8}
            />
          </mesh>

          {/* Pinggiran bulu putih */}
          <mesh position={[0, 0.19, 0]} castShadow>
            <cylinderGeometry args={[0.325, 0.325, 0.09, 48]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.9}
            />
          </mesh>

          {/* Kerucut topi */}
          <mesh position={[0, 0.57, 0]} castShadow>
            <coneGeometry args={[0.30, 0.58, 48]} />
            <meshStandardMaterial
              color="#c41220"
              roughness={0.8}
            />
          </mesh>

          {/* Pom-pom */}
          <Sph
            p={[0, 0.88, 0]}
            r={0.09}
            c="#ffffff"
          />

          {/* Lampu topi */}
          {hatLights.map((light, i) => (
            <Sph
              key={`hat-light-${i}`}
              p={[light[0], light[1], light[2]]}
              r={0.035}
              c={light[3]}
              e={light[3]}
              ei={3}
              rg={0.2}
            />
          ))}

        </group>

        {/* ================================= */}
        {/* TANGAN KIRI MEMEGANG KOPI         */}
        {/* ================================= */}

        <group
          position={[-0.34, 0.96, 0]}
          rotation={[0, 0, 0.55]}
        >

          <Cyl
            p={[0, -0.12, 0]}
            r={0.085}
            h={0.34}
            c="#c41220"
          />

          <Tor
            p={[0, -0.28, 0]}
            R={0.085}
            t={0.035}
            c="#ffffff"
          />

          <Sph
            p={[0, -0.35, 0.02]}
            r={0.09}
            c="#f4c9a8"
          />

          {/* GELAS FORE */}
          <group
            ref={coffeeRef}
            position={[-0.05, -0.43, 0.16]}
          >

            <Cyl
              p={[0, 0, 0]}
              r={0.09}
              rtop={0.075}
              h={0.17}
              c="#e7d1ac"
            />

            <Tor
              p={[0.09, 0, 0]}
              R={0.055}
              t={0.015}
              c="#e7d1ac"
            />

            <Cyl
              p={[0, 0.09, 0]}
              r={0.078}
              h={0.025}
              c="#ffffff"
            />

            <Text
              position={[0, 0, 0.08]}
              fontSize={0.045}
              color="#176b3a"
              anchorX="center"
              anchorY="middle"
            >
              fore
            </Text>

          </group>
        </group>

        {/* ================================= */}
        {/* TANGAN KANAN MELAMBAI             */}
        {/* ================================= */}

        <group
          ref={armRef}
          position={[0.34, 0.98, 0]}
        >

          <Cyl
            p={[0, 0.13, 0]}
            r={0.085}
            h={0.34}
            rot={[0, 0, -0.3]}
            c="#c41220"
          />

          <Tor
            p={[0, 0.29, 0]}
            R={0.085}
            t={0.035}
            c="#ffffff"
          />

          <Sph
            p={[0, 0.39, 0]}
            r={0.09}
            c="#f4c9a8"
          />

        </group>

      </group>
    </group>
  )
}
