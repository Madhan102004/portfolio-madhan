import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import { useRef } from 'react'
import type { Mesh } from 'three'

function Core() {
  const mesh = useRef<Mesh>(null!)
  useFrame((_, delta) => {
    mesh.current.rotation.x += delta * 0.12
    mesh.current.rotation.y += delta * 0.2
  })
  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.8}>
      <Sphere ref={mesh} args={[1.25, 64, 64]} scale={1.1}>
        <MeshDistortMaterial color="#8057ff" attach="material" distort={0.38} speed={1.8}
          roughness={0.16} metalness={0.72} />
      </Sphere>
    </Float>
  )
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-label="Abstract animated 3D purple orb">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 3, 3]} intensity={24} color="#9e80ff" />
        <pointLight position={[-3, -2, 2]} intensity={12} color="#29d9ff" />
        <Stars radius={30} depth={20} count={550} factor={2} fade speed={0.4} />
        <Core />
      </Canvas>
    </div>
  )
}