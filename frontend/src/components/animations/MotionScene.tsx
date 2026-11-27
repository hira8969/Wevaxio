import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MOTION_CONFIGURATION } from '@/constants/motionConfiguration';

class MotionWebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface MotionSceneProps {
  entering: boolean;
  enableParticles: boolean;
  enablePortal: boolean;
  accentHex: string;
}

function PortalCameraRig({ entering }: { entering: boolean }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    const targetZ = entering
      ? MOTION_CONFIGURATION.camera.targetZ
      : MOTION_CONFIGURATION.camera.startZ;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, Math.min(1, delta * 5.2));
  });
  return null;
}

function ArchitecturalPortal({ accentHex, entering }: { accentHex: string; entering: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.8;
      const targetScale = entering ? 1.15 : 1.75;
      outerRef.current.scale.setScalar(
        THREE.MathUtils.lerp(outerRef.current.scale.x, targetScale, Math.min(1, delta * 5))
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.x += delta * 0.6;
      innerRef.current.rotation.y -= delta * 0.9;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <torusGeometry args={[1.85, 0.032, 16, 72]} />
        <meshStandardMaterial
          color={accentHex}
          emissive={accentHex}
          emissiveIntensity={0.85}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive={accentHex}
          emissiveIntensity={0.45}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

function DirectionalParticleStream({ accentHex, entering }: { accentHex: string; entering: boolean }) {
  const count = MOTION_CONFIGURATION.particles.desktopCount;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geom = useMemo(() => new THREE.IcosahedronGeometry(0.034, 0), []);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.82,
      }),
    [accentHex]
  );

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // Gentle V-chevron formation target in center
        const half = i < count / 2 ? -1 : 1;
        const t = (i % (count / 2)) / (count / 2);
        return {
          startX: (Math.random() - 0.5) * 9,
          startY: (Math.random() - 0.5) * 5.5,
          startZ: (Math.random() - 0.5) * 4,
          targetX: half * t * 1.4,
          targetY: -0.65 + t * 1.35,
          targetZ: 0,
          speed: 0.75 + Math.random() * 0.65,
        };
      }),
    [count]
  );

  const progressRef = useRef(0);

  useEffect(
    () => () => {
      geom.dispose();
      mat.dispose();
    },
    [geom, mat]
  );

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    progressRef.current = THREE.MathUtils.lerp(
      progressRef.current,
      entering ? 1 : 0,
      Math.min(1, delta * 5.5)
    );
    const p = progressRef.current;

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const k = Math.min(1, p * s.speed);
      dummy.position.set(
        THREE.MathUtils.lerp(s.startX, s.targetX, k),
        THREE.MathUtils.lerp(s.startY, s.targetY, k),
        THREE.MathUtils.lerp(s.startZ, s.targetZ, k)
      );
      dummy.scale.setScalar(0.5 + Math.sin(k * Math.PI) * 0.8);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geom, mat, count]} />;
}

/**
 * Lightweight 3D Portal + Instanced Particle transition scene.
 */
export function MotionScene({
  entering,
  enableParticles,
  enablePortal,
  accentHex,
}: MotionSceneProps) {
  const [webGLOk, setWebGLOk] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebGLOk(false);
    } catch {
      setWebGLOk(false);
    }
  }, []);

  if (!webGLOk) return null;

  return (
    <MotionWebGLErrorBoundary>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, MOTION_CONFIGURATION.camera.startZ], fov: MOTION_CONFIGURATION.camera.fov }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} color={accentHex} />
          <pointLight position={[0, 0, 2]} intensity={1.8} color="#FF6A00" />
          <Suspense fallback={null}>
            <PortalCameraRig entering={entering} />
            {enablePortal && <ArchitecturalPortal accentHex={accentHex} entering={entering} />}
            {enableParticles && <DirectionalParticleStream accentHex={accentHex} entering={entering} />}
          </Suspense>
        </Canvas>
      </div>
    </MotionWebGLErrorBoundary>
  );
}

