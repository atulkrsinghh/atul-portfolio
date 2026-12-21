import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment, Lightformer, Float } from '@react-three/drei'
import * as THREE from 'three'

const COLORS = [
  { name: 'Cream', body: '#f4efe6', ink: '#1c2333' },
  { name: 'Ink', body: '#1f2638', ink: '#f4efe6' },
  { name: 'Clay', body: '#d0612f', ink: '#fff7ef' },
  { name: 'Sage', body: '#8fb39b', ink: '#1c2333' },
]

// Wrap-around print, drawn on a canvas, like the editor's mockup step.
function usePrintTexture({ body, ink }) {
  // redraw once web fonts load, otherwise the print uses the fallback font
  const [fontsReady, setFontsReady] = useState(false)
  useEffect(() => {
    document.fonts?.ready.then(() => setFontsReady(true))
  }, [])
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 2048
    c.height = 1024
    const g = c.getContext('2d')
    g.fillStyle = body
    g.fillRect(0, 0, c.width, c.height)
    g.fillStyle = ink
    g.fillRect(0, 70, c.width, 10)
    g.fillRect(0, c.height - 80, c.width, 10)
    g.textAlign = 'center'
    g.font = 'italic 220px "Instrument Serif", Georgia, serif'
    g.fillText('Atul', 1024, 470)
    g.font = '500 46px "JetBrains Mono", monospace'
    g.fillText('frontend · backend · 3d', 1024, 620)
    g.font = '500 110px "JetBrains Mono", monospace'
    g.globalAlpha = 0.85
    g.fillText('</>', 1024, 830)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [body, ink, fontsReady])
}

function Mug({ color }) {
  const map = usePrintTexture(color)
  const glaze = { roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 }
  return (
    <group position={[0, -0.1, 0]}>
      {/* printed outer wall; rotated so the print faces the camera */}
      <mesh rotation={[0, Math.PI, 0]} castShadow>
        <cylinderGeometry args={[1, 0.94, 2.2, 96, 1, true]} />
        <meshPhysicalMaterial map={map} {...glaze} />
      </mesh>
      {/* inner wall + floor */}
      <mesh>
        <cylinderGeometry args={[0.92, 0.87, 2.16, 96, 1, true]} />
        <meshPhysicalMaterial color={color.body} side={THREE.BackSide} {...glaze} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
        <circleGeometry args={[0.88, 64]} />
        <meshPhysicalMaterial color={color.body} {...glaze} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <circleGeometry args={[0.94, 64]} />
        <meshStandardMaterial color={color.body} roughness={0.8} />
      </mesh>
      {/* rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.1, 0]}>
        <torusGeometry args={[0.96, 0.04, 16, 96]} />
        <meshPhysicalMaterial color={color.body} {...glaze} />
      </mesh>
      {/* handle: half torus on the right side */}
      <mesh rotation={[0, 0, -Math.PI / 2]} position={[0.97, 0.05, 0]} castShadow>
        <torusGeometry args={[0.55, 0.11, 24, 64, Math.PI]} />
        <meshPhysicalMaterial color={color.body} {...glaze} />
      </mesh>
    </group>
  )
}

export default function MugScene() {
  const [color, setColor] = useState(COLORS[0])
  return (
    <div className="mug-scene">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.6, 9], fov: 30 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={1.6} castShadow />
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <Mug color={color} />
        </Float>
        <ContactShadows position={[0, -1.55, 0]} opacity={0.35} scale={8} blur={2.6} far={3} />
        {/* local lightformers only, so no HDR download is needed */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} />
          <Lightformer intensity={1} position={[-4, 1, 2]} scale={[2, 4, 1]} />
          <Lightformer intensity={1} position={[4, 1, -2]} scale={[2, 4, 1]} />
        </Environment>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.1}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.9}
        />
      </Canvas>
      <div className="swatches" aria-label="Mug color">
        {COLORS.map((c) => (
          <button
            key={c.name}
            title={c.name}
            aria-label={`${c.name} mug`}
            aria-pressed={c === color}
            className={c === color ? 'on' : ''}
            style={{ background: c.body }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>
    </div>
  )
}
