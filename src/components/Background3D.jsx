import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// background color per theme — must match CSS :root vars exactly
export const BG_HEX = {
  paper:    '#f7f4ee',
  midnight: '#07090f',
  signal:   '#f6f4ff',
}

const PAL = {
  paper:    ['#3b6fe0', '#d0612f', '#8a7a65'],
  midnight: ['#3ec9f7', '#b87dff', '#264d80'],
  signal:   ['#7c3aed', '#ef233c', '#c4b5fd'],
}

// ─── Primitives ──────────────────────────────────────────────────────────────

function IcoWire({ pos, s = 1, ci, colors, spd }) {
  const r = useRef()
  useFrame(({ clock: c }) => {
    r.current.rotation.x = c.getElapsedTime() * spd * 0.6
    r.current.rotation.y = c.getElapsedTime() * spd
  })
  return (
    <mesh ref={r} position={pos} scale={s}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color={colors[ci]} wireframe transparent opacity={0.26} />
    </mesh>
  )
}

function Ring({ pos, r = 2, ci, colors, spd, tilt = [0, 0] }) {
  const ref = useRef()
  useFrame(({ clock: c }) => {
    const t = c.getElapsedTime()
    ref.current.rotation.x = tilt[0] + t * spd
    ref.current.rotation.z = tilt[1] + t * spd * 0.5
  })
  return (
    <mesh ref={ref} position={pos}>
      <torusGeometry args={[r, 0.014, 8, 100]} />
      <meshBasicMaterial color={colors[ci]} transparent opacity={0.36} />
    </mesh>
  )
}

function Knot({ pos, colors }) {
  const r = useRef()
  useFrame(({ clock: c }) => {
    r.current.rotation.x = c.getElapsedTime() * 0.12
    r.current.rotation.y = c.getElapsedTime() * 0.08
  })
  return (
    <mesh ref={r} position={pos}>
      <torusKnotGeometry args={[1.1, 0.3, 160, 24, 2, 3]} />
      <meshBasicMaterial color={colors[0]} wireframe transparent opacity={0.2} />
    </mesh>
  )
}

function Helix({ pos, colors }) {
  const r = useRef()
  const pts = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => {
      const t = (i / 22) * Math.PI * 4
      return [Math.cos(t) * 2, (i / 22) * 7 - 3.5, Math.sin(t) * 2]
    }), [])
  useFrame(({ clock: c }) => { r.current.rotation.y = c.getElapsedTime() * 0.1 })
  return (
    <group ref={r} position={pos}>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 6, 6]} />
          <meshBasicMaterial color={colors[i % 2]} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

// continuous particle field spanning all scroll zones
function Particles({ colors }) {
  const count = 220
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      a[i * 3]     = (Math.random() - 0.5) * 20
      a[i * 3 + 1] = Math.random() * -44
      a[i * 3 + 2] = (Math.random() - 0.5) * 6 - 4
    }
    return a
  }, [])
  const r = useRef()
  useFrame(({ clock: c }) => { r.current.rotation.y = c.getElapsedTime() * 0.007 })
  return (
    <points ref={r}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={colors[0]} size={0.024} transparent opacity={0.42} sizeAttenuation />
    </points>
  )
}

// ─── Scroll-driven world group ────────────────────────────────────────────────
// scrollRef.current = window.scrollY; moves world UP as user scrolls DOWN,
// so each shape zone flies into the camera as that section is reached.

function WorldGroup({ scrollRef, colors, children }) {
  const g = useRef()
  useFrame(() => {
    const totalH = Math.max(document.body.scrollHeight - window.innerHeight, 1)
    const target = (scrollRef.current / totalH) * 40
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, target, 0.065)
  })
  return (
    <group ref={g}>
      <Particles colors={colors} />
      {children}
    </group>
  )
}

// ─── Full scene ───────────────────────────────────────────────────────────────

function Scene({ colors, fogColor, scrollRef }) {
  return (
    <>
      <fog attach="fog" args={[fogColor, 11, 23]} />

      <WorldGroup scrollRef={scrollRef} colors={colors}>

        {/* ── Zone 0: Hero  (Y ≈ 0) ──────────────────── */}
        <IcoWire pos={[-5.5,  2,   -5]}  s={1.2} ci={0} colors={colors} spd={0.3}  />
        <IcoWire pos={[ 5.5, -1,   -6]}  s={0.8} ci={1} colors={colors} spd={-0.4} />
        <Ring    pos={[ 3.5,  1,   -4]}  r={2}   ci={1} colors={colors} spd={0.14} tilt={[1.0, 0.3]} />
        <Ring    pos={[-3.5, -1,   -5]}  r={1.6} ci={0} colors={colors} spd={-0.18} tilt={[0.4, 0.8]} />

        {/* ── Zone 1: About  (Y ≈ −8) ────────────────── */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 4.5, -8 + Math.sin(i * 0.9) * 1.5, Math.sin(a) * 2 - 4]}>
              <boxGeometry args={[0.26, 0.26, 0.26]} />
              <meshBasicMaterial color={colors[i % 2]} wireframe transparent opacity={0.22} />
            </mesh>
          )
        })}
        <IcoWire pos={[0, -8, -6]}  s={2.3} ci={2} colors={colors} spd={0.07} />

        {/* ── Zone 2: Craft  (Y ≈ −16) ───────────────── */}
        <Knot    pos={[0,  -16, -4]} colors={colors} />
        <Ring    pos={[ 4, -15, -5]} r={2.2} ci={1} colors={colors} spd={0.12}  tilt={[0.8, 0.5]} />
        <Ring    pos={[-3.5,-17,-4]} r={1.9} ci={0} colors={colors} spd={-0.1}  tilt={[0.3, 1.2]} />

        {/* ── Zone 3: Work  (Y ≈ −24) ────────────────── */}
        {[-3, -1, 1, 3].map((x, i) => (
          <mesh key={i} position={[x * 1.5, -23 + (i % 2), -3.5 - i * 0.5]}>
            <planeGeometry args={[1.3, 0.85]} />
            <meshBasicMaterial color={colors[i % 2]} wireframe transparent opacity={0.2} side={THREE.DoubleSide} />
          </mesh>
        ))}
        <IcoWire pos={[ 5.5, -24, -5]} s={0.6} ci={1} colors={colors} spd={0.5}  />
        <IcoWire pos={[-5,   -23, -6]} s={0.5} ci={0} colors={colors} spd={-0.6} />

        {/* ── Zone 4: Experience  (Y ≈ −32) ──────────── */}
        <Helix pos={[0, -32, -4]} colors={colors} />
        <Ring  pos={[4.5, -31, -5]} r={1.6} ci={1} colors={colors} spd={0.2}  tilt={[1.5, 0]} />
        <IcoWire pos={[-5, -33, -5]} s={0.9} ci={0} colors={colors} spd={0.35} />

        {/* ── Zone 5: Skills / Contact  (Y ≈ −40) ────── */}
        <IcoWire pos={[ 0,  -40, -4]} s={3}   ci={0} colors={colors} spd={0.06} />
        <Ring    pos={[-4,  -39, -5]} r={1.8} ci={1} colors={colors} spd={0.15} tilt={[0.5, 1.0]} />
        <Ring    pos={[ 3.5,-41, -4]} r={2.2} ci={2} colors={colors} spd={-0.12} tilt={[1.2, 0.3]} />
        <IcoWire pos={[ 4.5,-40, -6]} s={0.7} ci={1} colors={colors} spd={0.4}  />

      </WorldGroup>
    </>
  )
}

// ─── Export ───────────────────────────────────────────────────────────────────

export default function Background3D({ theme, scrollRef }) {
  const bgColor = BG_HEX[theme] || BG_HEX.paper
  const colors  = PAL[theme]    || PAL.paper
  return (
    <div className="bg-canvas">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        dpr={[0.9, 1.6]}
        style={{ background: bgColor }}
      >
        <Scene colors={colors} fogColor={bgColor} scrollRef={scrollRef} />
      </Canvas>
    </div>
  )
}
