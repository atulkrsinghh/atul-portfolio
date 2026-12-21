import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { skillGroups } from '../data.js'

const RADIUS = 2.2

// Even spread over a sphere (Fibonacci lattice)
function spherePoints(n, r) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const t = golden * i
    return new THREE.Vector3(Math.cos(t) * ring * r, y * r, Math.sin(t) * ring * r)
  })
}

function Cloud({ active }) {
  const group = useRef()
  const labels = useRef([])
  // round-robin across groups so colors mix across the globe
  const skills = useMemo(
    () =>
      Object.entries(skillGroups)
        .flatMap(([key, g]) => g.items.map((name, idx) => ({ name, key, idx, color: g.color })))
        .sort((a, b) => a.idx - b.idx),
    []
  )
  const points = useMemo(() => spherePoints(skills.length, RADIUS), [skills])
  const tmp = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ camera }, dt) => {
    group.current.rotation.y += dt * 0.12
    const camDist = camera.position.length()
    labels.current.forEach((el, i) => {
      if (!el) return
      tmp.copy(points[i]).applyMatrix4(group.current.matrixWorld)
      // 0 = far side of the globe, 1 = facing the viewer
      const near = THREE.MathUtils.clamp((camDist + RADIUS - tmp.distanceTo(camera.position)) / (2 * RADIUS), 0, 1)
      el.style.opacity = (0.15 + near * 0.85).toFixed(2)
      el.style.transform = `scale(${(0.75 + near * 0.35).toFixed(2)})`
    })
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[RADIUS * 0.94, 2]} />
        <meshBasicMaterial color="#8a93a8" wireframe transparent opacity={0.07} />
      </mesh>
      {skills.map((s, i) => (
        <Html key={s.name} position={points[i]} center zIndexRange={[40, 0]}>
          <span
            ref={(el) => (labels.current[i] = el)}
            className={`skill-chip ${active ? (active === s.key ? 'hot' : 'dim') : ''}`}
            style={{ '--c': s.color }}
          >
            {s.name}
          </span>
        </Html>
      ))}
    </group>
  )
}

export default function SkillSphere({ active }) {
  return (
    <Canvas camera={{ position: [0, 0, 7.6], fov: 45, near: 0.1, far: 12 }} dpr={[1, 2]}>
      <Cloud active={active} />
      <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.6} />
    </Canvas>
  )
}
