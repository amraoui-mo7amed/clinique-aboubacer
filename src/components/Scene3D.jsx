import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function OpticalLensAssembly({ scrollProgress }) {
  const groupRef = useRef();
  const outerRing = useRef();
  const innerRing = useRef();
  const pupilRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.45;
    const my = state.pointer.y * 0.45;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx + scrollProgress.current * Math.PI,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.7,
        0.06
      );
    }

    if (outerRing.current) {
      outerRing.current.rotation.z = t * 0.16;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z = -t * 0.28;
    }
    if (pupilRef.current) {
      const s = 1 + Math.sin(t * 1.5) * 0.05;
      pupilRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Refractive Crystal Lens */}
        <mesh>
          <sphereGeometry args={[1.35, 64, 64]} />
          <MeshTransmissionMaterial
            backside
            samples={8}
            thickness={1.4}
            chromaticAberration={0.09}
            anisotropy={0.3}
            distortion={0.18}
            distortionScale={0.25}
            temporalDistortion={0.1}
            ior={1.52}
            color="#bce8ff"
            roughness={0.05}
          />
        </mesh>

        {/* Iris Core */}
        <mesh ref={pupilRef}>
          <torusGeometry args={[0.72, 0.14, 32, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#0284C7"
            emissiveIntensity={1.1}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>

        {/* Precision Aperture Rings */}
        <mesh ref={outerRing}>
          <torusGeometry args={[1.85, 0.018, 24, 128]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.95} roughness={0.15} />
        </mesh>

        <mesh ref={innerRing} rotation={[0.35, 0.2, 0]}>
          <torusGeometry args={[2.25, 0.012, 24, 128]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.6}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Sparkles count={60} scale={6.5} size={2} speed={0.3} color="#38BDF8" opacity={0.55} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.8], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.8} color="#E0F2FE" />
      <pointLight position={[-4, -3, 4]} intensity={2.2} color="#38BDF8" />
      <Environment preset="night" />
      <OpticalLensAssembly scrollProgress={scrollProgress} />
    </Canvas>
  );
}
