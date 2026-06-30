// 'use client'

// import { Canvas, useFrame } from '@react-three/fiber'
// import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
// import { useRef } from 'react'
// import * as THREE from 'three'

// function CrystalCore() {
//   const ref = useRef<THREE.Mesh>(null)
//   useFrame((_, delta) => {
//     if (!ref.current) return
//     ref.current.rotation.y += delta * 0.18
//     ref.current.rotation.x += delta * 0.06
//   })

//   return (
//     <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.4}>
//       <mesh ref={ref} scale={1.6}>
//         <icosahedronGeometry args={[1, 1]} />
//         <MeshTransmissionMaterial
//           backside
//           samples={6}
//           thickness={1.2}
//           roughness={0.05}
//           chromaticAberration={0.4}
//           anisotropy={0.3}
//           distortion={0.3}
//           distortionScale={0.4}
//           temporalDistortion={0.15}
//           color="#b388ff"
//         />
//       </mesh>
//     </Float>
//   )
// }

// function OrbitRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
//   const ref = useRef<THREE.Group>(null)
//   useFrame((_, delta) => {
//     if (ref.current) ref.current.rotation.z += delta * speed
//   })
//   return (
//     <group ref={ref} rotation={[Math.PI / 3, 0, 0]}>
//       <mesh>
//         <torusGeometry args={[radius, 0.004, 16, 200]} />
//         <meshBasicMaterial color={color} transparent opacity={0.5} />
//       </mesh>
//     </group>
//   )
// }

// export default function Scene3D() {
//   return (
//     <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true }}>
//       <ambientLight intensity={0.4} />
//       <directionalLight position={[3, 3, 3]} intensity={1.4} color="#b388ff" />
//       <pointLight position={[-3, -2, -3]} intensity={1} color="#00e5cc" />
//       <Environment preset="city" />

//       <CrystalCore />
//       <OrbitRing radius={2.1} speed={0.15} color="#b388ff" />
//       <OrbitRing radius={2.5} speed={-0.1} color="#00e5cc" />
//       <Sparkles count={60} scale={6} size={2} speed={0.3} opacity={0.6} color="#ffffff" />
//     </Canvas>
//   )
// }


'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function CrystalCore() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.18
    ref.current.rotation.x += delta * 0.06
  })

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.4}>
      <mesh ref={ref} scale={1.6}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color="#b388ff"
          emissive="#7c3aed"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.1}
          reflectivity={0.6}
        />
      </mesh>
    </Float>
  )
}

function OrbitRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed
  })
  return (
    <group ref={ref} rotation={[Math.PI / 3, 0, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.012, 16, 200]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 3, 3]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-3, -2, 2]} intensity={1.4} color="#00e5cc" />
      <pointLight position={[0, 0, 3]} intensity={1.5} color="#b388ff" />

      <Suspense fallback={null}>
        <CrystalCore />
        <OrbitRing radius={2.1} speed={0.15} color="#b388ff" />
        <OrbitRing radius={2.5} speed={-0.1} color="#00e5cc" />
        <Sparkles count={80} scale={6} size={3} speed={0.3} opacity={0.9} color="#ffffff" />
      </Suspense>
    </Canvas>
  )
}