import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';

function Balloon({ position, color, scale = 1, delay = 0 }: { 
  position: [number, number, number]; 
  color: string; 
  scale?: number;
  delay?: number;
}) {
  const balloonRef = useRef<THREE.Group>(null);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStartAnimation(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useFrame((state) => {
    if (balloonRef.current && startAnimation) {
      balloonRef.current.position.y += 0.01;
      balloonRef.current.rotation.x = Math.sin(state.clock.elapsedTime + delay) * 0.1;
      balloonRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5 + delay) * 0.05;
      
      // Reset position when balloon goes too high
      if (balloonRef.current.position.y > 15) {
        balloonRef.current.position.y = position[1];
      }
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={balloonRef} position={position} scale={scale}>
        {/* Balloon */}
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial 
            color={color} 
            metalness={0.3} 
            roughness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
        
        {/* Highlight */}
        <mesh position={[-0.2, 0.2, 0.3]} scale={0.3}>
          <sphereGeometry args={[0.2]} />
          <meshBasicMaterial color="white" transparent opacity={0.6} />
        </mesh>
        
        {/* String */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 1]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>
    </Float>
  );
}

export default function BalloonsSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const balloonColors = ['#FF69B4', '#87CEEB', '#98FB98', '#DDA0DD', '#F0E68C', '#FF6347', '#40E0D0'];
  
  const balloons = Array.from({ length: 20 }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 20,
      -10 + Math.random() * -5,
      (Math.random() - 0.5) * 10
    ] as [number, number, number],
    color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
    scale: 0.8 + Math.random() * 0.4,
    delay: Math.random() * 3000,
  }));

  return (
    <motion.div
      className="relative w-full h-full"
      style={{ y }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-400 via-purple-300 to-pink-300" />
      
      {/* Clouds */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: `${60 + Math.random() * 40}px`,
              height: `${30 + Math.random() * 20}px`,
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 60}%`,
            }}
            animate={{
              x: [0, 30, 0],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              repeat: Infinity,
              duration: 10 + Math.random() * 5,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        className="absolute inset-0"
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        
        {balloons.map((balloon, index) => (
          <Balloon
            key={index}
            position={balloon.position}
            color={balloon.color}
            scale={balloon.scale}
            delay={balloon.delay}
          />
        ))}
      </Canvas>

      {/* Section Title */}
      <motion.div
        className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Wishes Rising
        </h2>
        <p className="text-xl text-white opacity-80">
          Every balloon carries a special wish for you
        </p>
      </motion.div>
    </motion.div>
  );
}