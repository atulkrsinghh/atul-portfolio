import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Lightformer, Environment } from '@react-three/drei'

const PALETTES = {
  paper:    { a: '#3b6fe0', b: '#d0612f', c: '#c8bfaa' },
  midnight: { a: '#3ec9f7', b: '#b87dff', c: '#1e4080' },
  signal:   { a: '#7c3aed', b: '#ef233c', c: '#c4b5fd' },
}

function Ring({ radius, tube, rot0, speed, color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.x = rot0[0] + t * speed
    ref.current.rotation.y = rot0[1] + t * speed * 0.6
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, tube, 8, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} />
    </mesh>
  )
}

function Dot({ position, color, s }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.x = t * 0.7 * s
    ref.current.rotation.y = t * 0.5 * s
  })
  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.22, 0]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  )
}

function Scene({ pal }) {
  const knotRef = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    knotRef.current.rotation.x = t * 0.18
    knotRef.current.rotation.z = t * 0.07
  })
  return (
    <>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.15, 0.33, 220, 32, 2, 3]} />
          <MeshDistortMaterial color={pal.a} distort={0.22} speed={1.8} roughness={0.06} metalness={0.85} />
        </mesh>
      </Float>
      <Ring radius={2.5} tube={0.013} rot0={[1.1, 0.3]} speed={0.19} color={pal.b} />
      <Ring radius={3.2} tube={0.009} rot0={[0.3, 1.0]} speed={-0.12} color={pal.a} />
      <Ring radius={2.0} tube={0.018} rot0={[0.2, 1.4]} speed={0.15} color={pal.c} />
      <Dot position={[3.1, 1.2, -1.5]} color={pal.b} s={1} />
      <Dot position={[-2.8, -1.0, -1.0]} color={pal.a} s={-0.7} />
      <Dot position={[1.0, -2.6, -0.5]} color={pal.c} s={0.9} />
    </>
  )
}

export default function GeometryScene({ theme = 'paper' }) {
  const pal = PALETTES[theme] || PALETTES.paper
  return (
    <div className="geo-scene">
      <Canvas camera={{ position: [0, 0, 7.5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 4]} intensity={1.5} />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color={pal.b} />
        <Scene pal={pal} />
        <Environment resolution={128}>
          <Lightformer intensity={1.5} position={[0, 4, 2]} scale={[8, 2, 1]} />
        </Environment>
      </Canvas>
    </div>
  )
}
