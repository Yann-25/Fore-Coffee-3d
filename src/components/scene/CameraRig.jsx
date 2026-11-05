import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

// Menerbangkan kamera ke tujuan (zona) secara halus.
// Kalau kamu menyeret mouse saat kamera terbang, penerbangan berhenti.
export default function CameraRig() {
  const view = useStore((s) => s.view)
  const controls = useThree((s) => s.controls)
  const camera = useThree((s) => s.camera)
  const goal = useRef(null)

  useEffect(() => {
    if (view) goal.current = { pos: new THREE.Vector3(...view.pos), look: new THREE.Vector3(...view.look) }
  }, [view])

  useEffect(() => {
    if (!controls) return
    const stop = () => { goal.current = null }
    controls.addEventListener('start', stop)
    return () => controls.removeEventListener('start', stop)
  }, [controls])

  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 3.5)
    camera.position.lerp(g.pos, k)
    controls.target.lerp(g.look, k)
    controls.update()
    if (camera.position.distanceTo(g.pos) < 0.03 && controls.target.distanceTo(g.look) < 0.03) goal.current = null
  })

  return null
}