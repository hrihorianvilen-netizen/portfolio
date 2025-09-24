import { useRef, useState } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const InteractiveSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      
      // Scale based on interactions
      const targetScale = hovered ? 1.2 : clicked ? 0.9 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'default';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setClicked(true);
    setTimeout(() => setClicked(false), 150);
  };

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        position={[0, 0, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[2, 64, 64]} />
        <MeshDistortMaterial
          color={hovered ? "#d4af37" : "#1e293b"}
          transparent
          opacity={0.8}
          distort={hovered ? 0.6 : 0.3}
          speed={hovered ? 4 : 2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const WaveGeometry = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.PlaneGeometry;
      const positions = geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        
        positions[i + 2] = Math.sin(x * 0.5 + state.clock.elapsedTime * 2) * 
                          Math.sin(y * 0.5 + state.clock.elapsedTime * 2) * 0.3;
      }
      
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -3, -2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 10, 50, 50]} />
      <meshLambertMaterial 
        color="#d4af37" 
        transparent 
        opacity={0.4} 
        wireframe 
      />
    </mesh>
  );
};

const InteractiveGeometry = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <pointLight position={[-5, 0, 5]} intensity={0.3} color="#d4af37" />
        
        <InteractiveSphere />
        <WaveGeometry />
      </Canvas>
    </div>
  );
};

export default InteractiveGeometry;