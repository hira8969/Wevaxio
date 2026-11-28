import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NeuralSculpture({ isMobile, isDark }: { isMobile: boolean; isDark: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  const wireGeo = useMemo(
    () => new THREE.TorusKnotGeometry(0.98, 0.24, isMobile ? 96 : 160, isMobile ? 16 : 24, 2, 3),
    [isMobile]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rootRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.3;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.05);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY + t * 0.24,
        0.06
      );
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      innerCoreRef.current.rotation.z += delta * 0.3;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.42;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.35;
    }
  });

  return (
    <group ref={rootRef} scale={isMobile ? 0.82 : 0.92}>
      <Float speed={1.9} rotationIntensity={0.22} floatIntensity={0.4}>
        <mesh geometry={wireGeo}>
          <meshStandardMaterial
            color={isDark ? '#38BDF8' : '#2563EB'}
            emissive={isDark ? '#2563EB' : '#1D4ED8'}
            emissiveIntensity={isDark ? 0.55 : 0.22}
            wireframe
            transparent
            opacity={isDark ? 0.44 : 0.34}
          />
        </mesh>

        <mesh ref={innerCoreRef} scale={0.58}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial
            color={isDark ? '#2563EB' : '#1E3A8A'}
            emissive={isDark ? '#4F46E5' : '#2563EB'}
            emissiveIntensity={isDark ? 0.95 : 0.32}
            metalness={isDark ? 0.55 : 0.72}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {isDark && (
          <mesh scale={0.64}>
            <sphereGeometry args={[1, 48, 48]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.18}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        )}

        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.52, 0.011, 16, 120]} />
          <meshBasicMaterial color={isDark ? '#60A5FA' : '#2563EB'} transparent opacity={isDark ? 0.55 : 0.42} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.4, 0.5]}>
          <torusGeometry args={[1.78, 0.009, 16, 120]} />
          <meshBasicMaterial color={isDark ? '#C084FC' : '#7C3AED'} transparent opacity={isDark ? 0.4 : 0.35} />
        </mesh>
      </Float>

      <Sparkles
        count={isMobile ? 22 : 42}
        scale={[3.8, 3.2, 3.2]}
        size={isMobile ? 1.3 : 1.7}
        speed={0.5}
        opacity={isDark ? 0.5 : 0.4}
        color={isDark ? '#A855F7' : '#7C3AED'}
      />
    </group>
  );
}

function StaticSculptureFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-48 w-48 md:h-56 md:w-56 rounded-full border border-wvx-accent/30 flex items-center justify-center">
        <div className="h-32 w-32 md:h-40 md:w-40 rounded-full border border-wvx-lavender/35 rotate-45 flex items-center justify-center">
          <div className="h-16 w-16 rounded-2xl border border-wvx-border bg-gradient-to-br from-[#2563EB]/25 to-[#A855F7]/25 backdrop-blur-md" />
        </div>
      </div>
    </div>
  );
}

export function HeroCanvas3D() {
  const { isDark } = useTheme();
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    setIsMobile(window.innerWidth < 768);
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setCanRenderWebGL(Boolean(gl));
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  if (!canRenderWebGL) {
    return <StaticSculptureFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticSculptureFallback />}>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={isDark ? 0.75 : 0.9} />
          <directionalLight position={[4, 5, 4]} intensity={isDark ? 2.0 : 2.1} color="#38BDF8" />
          <directionalLight position={[-4, -3, -2]} intensity={isDark ? 1.5 : 1.3} color="#A855F7" />
          <pointLight position={[0, 0, 3]} intensity={isDark ? 2.2 : 1.4} color="#38BDF8" />
          <Suspense fallback={null}>
            <NeuralSculpture isMobile={isMobile} isDark={isDark} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
