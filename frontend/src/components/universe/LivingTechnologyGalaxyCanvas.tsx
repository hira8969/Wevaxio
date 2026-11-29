import React, {
  Component,
  type ComponentRef,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  TECH_CATEGORIES,
  type TechCategory,
  type TechItem,
} from '@/data/technologyUniverse';

class GalaxyErrorBoundary extends Component<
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

export interface GalaxyCanvasProps {
  sceneMode: 1 | 2 | 3;
  awakenNonce: number;
  resetNonce: number;
  activeCategoryId: string | null;
  activeTechId: string | null;
  showConnections: boolean;
  isMobile?: boolean;
  onSelectCategory: (catId: string) => void;
  onSelectTech: (tech: TechItem) => void;
  fallback: React.ReactNode;
}

const CORE_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAwaken;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    float pulse = sin(position.x * 4.0 + uTime * 2.2) * cos(position.y * 4.0 - uTime * 1.8) * 0.04;
    vec3 displaced = position * (0.28 + 0.72 * uAwaken) + normal * pulse;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAwaken;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    vec3 obsidian = vec3(0.03, 0.04, 0.09);
    vec3 electric = vec3(0.22, 0.74, 0.97);
    vec3 violet = vec3(0.66, 0.33, 0.97);

    float band = 0.5 + 0.5 * sin(vUv.y * 12.0 - uTime * 2.0);
    vec3 rimColor = mix(electric, violet, band);
    vec3 col = mix(obsidian, rimColor, fresnel * 0.92 + 0.12 * uAwaken);
    float singularityFlash = mix(1.5, 1.0, uAwaken);
    gl_FragColor = vec4(col * singularityFlash, 0.96);
  }
`;

function CentralSingularity({
  awakenRef,
}: {
  awakenRef: React.MutableRefObject<number>;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const outerHaloRef = useRef<THREE.Mesh>(null);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uAwaken: { value: 0 },
        },
        transparent: true,
      }),
    []
  );

  useEffect(() => () => shaderMat.dispose(), [shaderMat]);

  useFrame((state, delta) => {
    shaderMat.uniforms.uTime.value = state.clock.getElapsedTime();
    shaderMat.uniforms.uAwaken.value = awakenRef.current;
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
      ringRef.current.scale.setScalar(0.35 + awakenRef.current * 0.65);
    }
    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.y -= delta * 0.18;
      outerHaloRef.current.scale.setScalar(0.2 + awakenRef.current * 0.8);
    }
  });

  return (
    <group>
      <mesh material={shaderMat}>
        <icosahedronGeometry args={[0.92, 3]} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.012, 16, 96]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.45} />
      </mesh>
      <mesh ref={outerHaloRef} rotation={[-Math.PI / 3, 0.4, 0.3]}>
        <torusGeometry args={[2.15, 0.01, 16, 96]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function InstancedCosmicParticles({
  awakenRef,
}: {
  awakenRef: React.MutableRefObject<number>;
}) {
  const count = 2400;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geom = useMemo(() => new THREE.IcosahedronGeometry(0.028, 0), []);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.88,
      }),
    []
  );

  const seed = useMemo(() => {
    const baseAngles = new Float32Array(count);
    const radii = new Float32Array(count);
    const heights = new Float32Array(count);
    const speeds = new Float32Array(count);
    const scales = new Float32Array(count);
    const startPhases = new Float32Array(count);
    const colors: THREE.Color[] = [];
    const palette = [
      new THREE.Color('#2563EB'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#6D28D9'),
      new THREE.Color('#A855F7'),
      new THREE.Color('#E2E8F0'),
    ];

    for (let i = 0; i < count; i++) {
      const arm = i % 4;
      const t = Math.pow(Math.random(), 0.72);
      const r = 1.6 + t * 9.8;
      const spiral = arm * (Math.PI / 2) + r * 0.42 + (Math.random() - 0.5) * 0.65;
      baseAngles[i] = spiral;
      radii[i] = r;
      heights[i] = (Math.random() - 0.5) * (2.8 - t * 1.1);
      speeds[i] = (0.04 + (1 - t) * 0.09) * (i % 2 === 0 ? 1 : 0.75);
      scales[i] = 0.45 + Math.random() * 1.1;
      startPhases[i] = Math.random() * Math.PI * 2;
      colors.push(palette[i % palette.length]);
    }
    return { baseAngles, radii, heights, speeds, scales, startPhases, colors };
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (mesh) {
      for (let i = 0; i < count; i++) {
        mesh.setColorAt(i, seed.colors[i]);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    return () => {
      geom.dispose();
      mat.dispose();
    };
  }, [geom, mat, seed]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.getElapsedTime();
    const awaken = awakenRef.current;
    const ease = 1 - Math.pow(1 - Math.min(1, awaken), 3);
    const px = state.pointer.x * 0.35;
    const py = state.pointer.y * 0.25;

    for (let i = 0; i < count; i++) {
      const swirl = (1 - ease) * 2.4;
      const ang = seed.baseAngles[i] + t * seed.speeds[i] + swirl;
      const r = seed.radii[i] * (0.02 + 0.98 * ease);
      const x = Math.cos(ang) * r + px * (r * 0.04);
      const z = Math.sin(ang) * r;
      const y =
        seed.heights[i] * ease +
        Math.sin(t * 0.8 + seed.startPhases[i]) * 0.08 * ease +
        py * (r * 0.04);

      dummy.position.set(x, y, z);
      const twinkle = 0.7 + 0.3 * Math.sin(t * 1.8 + seed.startPhases[i]);
      dummy.scale.setScalar(seed.scales[i] * twinkle * (0.3 + 0.7 * ease));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geom, mat, count]} />;
}

function TransitionParticleStream({
  fromPos,
  toPos,
  triggerKey,
}: {
  fromPos: [number, number, number];
  toPos: [number, number, number];
  triggerKey: number;
}) {
  const count = 90;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const progressRef = useRef(0);
  const lastTriggerRef = useRef(triggerKey);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geom = useMemo(() => new THREE.SphereGeometry(0.036, 6, 6), []);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.85 }),
    []
  );

  const offsets = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        delay: (idx / count) * 0.35,
        jitterX: (Math.random() - 0.5) * 0.55,
        jitterY: (Math.random() - 0.5) * 0.55,
        jitterZ: (Math.random() - 0.5) * 0.55,
      })),
    []
  );

  useEffect(() => {
    if (lastTriggerRef.current !== triggerKey) {
      lastTriggerRef.current = triggerKey;
      progressRef.current = 0;
    }
  }, [triggerKey]);

  useEffect(() => {
    return () => {
      geom.dispose();
      mat.dispose();
    };
  }, [geom, mat]);

  const curve = useMemo(() => {
    const start = new THREE.Vector3(...fromPos);
    const end = new THREE.Vector3(...toPos);
    const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 1.8, 0));
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [fromPos, toPos]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    if (triggerKey === 0) {
      mesh.visible = false;
      return;
    }
    mesh.visible = true;
    progressRef.current = Math.min(1.4, progressRef.current + delta * 0.95);
    const p = progressRef.current;

    for (let i = 0; i < count; i++) {
      const localT = Math.max(0, Math.min(1, (p - offsets[i].delay) * 1.15));
      if (localT <= 0 || localT >= 1) {
        dummy.scale.setScalar(0.0001);
      } else {
        const pt = curve.getPoint(localT);
        const env = Math.sin(localT * Math.PI);
        dummy.position.set(
          pt.x + offsets[i].jitterX * env,
          pt.y + offsets[i].jitterY * env,
          pt.z + offsets[i].jitterZ * env
        );
        dummy.scale.setScalar(0.6 + env * 1.1);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geom, mat, count]} />;
}

function ConnectionTrails({
  visible,
  activeCategoryId,
}: {
  visible: boolean;
  activeCategoryId: string | null;
}) {
  const bridges = useMemo(() => {
    const byId = new Map(TECH_CATEGORIES.map((c) => [c.id, c]));
    const list: Array<{
      key: string;
      points: [number, number, number][];
      fromId: string;
      toId: string;
      color: string;
    }> = [];
    const seen = new Set<string>();

    for (const cat of TECH_CATEGORIES) {
      for (const targetId of cat.connectedTo) {
        const pairKey = [cat.id, targetId].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        const target = byId.get(targetId);
        if (!target) continue;
        const start = new THREE.Vector3(...cat.position);
        const end = new THREE.Vector3(...target.position);
        const mid = start.clone().lerp(end, 0.5);
        mid.y += 0.75;
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const pts = curve.getPoints(20).map((v) => [v.x, v.y, v.z] as [number, number, number]);
        list.push({
          key: pairKey,
          points: pts,
          fromId: cat.id,
          toId: target.id,
          color: cat.accentHex,
        });
      }
    }
    return list;
  }, []);

  if (!visible) return null;

  return (
    <group>
      {bridges.map((b) => {
        const highlighted =
          activeCategoryId === b.fromId || activeCategoryId === b.toId;
        return (
          <Line
            key={b.key}
            points={b.points}
            color={highlighted ? '#38BDF8' : b.color}
            lineWidth={highlighted ? 1.8 : 0.75}
            transparent
            opacity={activeCategoryId ? (highlighted ? 0.85 : 0.14) : 0.28}
          />
        );
      })}
    </group>
  );
}

function CategoryPortalNode({
  category,
  isSelected,
  isConnectedHighlight,
  awakenRef,
  activeTechId,
  onSelectCategory,
  onSelectTech,
}: {
  category: TechCategory;
  isSelected: boolean;
  isConnectedHighlight: boolean;
  awakenRef: React.MutableRefObject<number>;
  activeTechId: string | null;
  onSelectCategory: (id: string) => void;
  onSelectTech: (tech: TechItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const subOrbitRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const awaken = awakenRef.current;
    if (groupRef.current) {
      const floatY = Math.sin(state.clock.getElapsedTime() * 0.9 + category.position[0]) * 0.08;
      groupRef.current.position.set(
        category.position[0] * awaken,
        category.position[1] * awaken + floatY,
        category.position[2] * awaken
      );
      groupRef.current.scale.setScalar(0.15 + 0.85 * awaken);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isSelected ? 0.8 : 0.35);
    }
    if (subOrbitRef.current && isSelected) {
      subOrbitRef.current.rotation.y += delta * 0.22;
    }
  });

  const subNodes = useMemo(() => {
    const items = category.technologies.slice(0, 10);
    return items.map((item, i) => {
      const a = (i / items.length) * Math.PI * 2;
      const r = 1.25;
      return {
        item,
        pos: [Math.cos(a) * r, ((i % 3) - 1) * 0.28, Math.sin(a) * r] as [number, number, number],
      };
    });
  }, [category]);

  return (
    <group ref={groupRef} position={category.position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelectCategory(category.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = '';
        }}
      >
        <octahedronGeometry args={[isSelected ? 0.36 : 0.26, 0]} />
        <meshStandardMaterial
          color={category.accentHex}
          emissive={category.accentHex}
          emissiveIntensity={isSelected || hovered ? 1.15 : isConnectedHighlight ? 0.75 : 0.45}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[isSelected ? 0.62 : 0.44, 0.012, 12, 48]} />
        <meshBasicMaterial
          color={category.accentHex}
          transparent
          opacity={isSelected || hovered ? 0.85 : isConnectedHighlight ? 0.55 : 0.3}
        />
      </mesh>

      <Html
        position={[0, isSelected ? 0.68 : 0.52, 0]}
        center
        distanceFactor={12}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          onClick={() => onSelectCategory(category.id)}
          className={`pointer-events-auto rounded-full px-2.5 py-1 text-[10px] font-mono tracking-wider whitespace-nowrap border transition-all ${
            isSelected
              ? 'border-sky-400 bg-[#0A0E1C]/95 text-white shadow-lg'
              : hovered || isConnectedHighlight
                ? 'border-violet-400/70 bg-[#080B14]/90 text-slate-100'
                : 'border-white/15 bg-[#05060B]/75 text-slate-300 hover:border-white/40'
          }`}
        >
          <span className="text-sky-400 mr-1">{category.code}</span>
          {category.shortTitle}
        </button>
      </Html>

      {isSelected && (
        <group ref={subOrbitRef}>
          {subNodes.map(({ item, pos }) => {
            const isActiveItem = item.id === activeTechId;
            return (
              <group key={item.id} position={pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTech(item);
                  }}
                >
                  <sphereGeometry args={[isActiveItem ? 0.12 : 0.085, 16, 16]} />
                  <meshStandardMaterial
                    color={isActiveItem ? '#F8FAFC' : category.accentHex}
                    emissive={category.accentHex}
                    emissiveIntensity={isActiveItem ? 1.4 : 0.7}
                  />
                </mesh>
                <Html position={[0, 0.22, 0]} center distanceFactor={9} zIndexRange={[15, 0]}>
                  <button
                    type="button"
                    onClick={() => onSelectTech(item)}
                    className={`pointer-events-auto rounded-md px-2 py-0.5 text-[9px] font-mono whitespace-nowrap border ${
                      isActiveItem
                        ? 'border-sky-300 bg-sky-500 text-slate-950 font-bold'
                        : 'border-white/15 bg-[#060811]/90 text-slate-200 hover:border-sky-400'
                    }`}
                  >
                    {item.name}
                  </button>
                </Html>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
}

function GalaxySceneContent({
  sceneMode,
  awakenNonce,
  resetNonce,
  activeCategoryId,
  activeTechId,
  showConnections,
  onSelectCategory,
  onSelectTech,
}: Omit<GalaxyCanvasProps, 'fallback'>) {
  const { camera } = useThree();
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const awakenRef = useRef(0.02);
  const flyingRef = useRef(false);
  const targetCamPos = useRef(new THREE.Vector3(0, 6.2, 16.5));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  const prevCatPosRef = useRef<[number, number, number]>([0, 0, 0]);
  const currentCatPosRef = useRef<[number, number, number]>([0, 0, 0]);
  const [transitionKey, setTransitionKey] = useState(0);

  // Replay Scene 1 Awakening
  useEffect(() => {
    if (awakenNonce > 0) {
      awakenRef.current = 0.01;
    }
  }, [awakenNonce]);

  // Camera & transition updates when sceneMode / activeCategoryId / resetNonce change
  useEffect(() => {
    const selected = TECH_CATEGORIES.find((c) => c.id === activeCategoryId);
    if (selected) {
      prevCatPosRef.current = currentCatPosRef.current;
      currentCatPosRef.current = selected.position;
      setTransitionKey((k) => k + 1);

      const [cx, cy, cz] = selected.position;
      const v = new THREE.Vector3(cx, cy, cz);
      const radial = v.clone().setY(0).normalize().multiplyScalar(3.6);
      targetCamPos.current.set(cx + radial.x, cy + 1.85, cz + radial.z + 1.4);
      targetLookAt.current.set(cx, cy, cz);
      flyingRef.current = true;
      return;
    }

    targetLookAt.current.set(0, 0, 0);
    if (sceneMode === 1) {
      targetCamPos.current.set(0, 2.2, 12.2);
    } else if (sceneMode === 2) {
      targetCamPos.current.set(6.2, 4.8, 13.8);
    } else {
      targetCamPos.current.set(0, 7.6, 18.8);
    }
    flyingRef.current = true;
  }, [sceneMode, activeCategoryId, resetNonce]);

  const activeCategory = useMemo(
    () => TECH_CATEGORIES.find((c) => c.id === activeCategoryId) || null,
    [activeCategoryId]
  );

  useFrame((_, delta) => {
    // Advance Awakening timeline smoothly
    if (awakenRef.current < 1) {
      awakenRef.current = Math.min(1, awakenRef.current + delta * 0.48);
    }
    // Fly camera only while transitioning so user OrbitControls drag is never fought
    if (flyingRef.current && controlsRef.current) {
      const alpha = Math.min(1, delta * 3.8);
      camera.position.lerp(targetCamPos.current, alpha);
      controlsRef.current.target.lerp(targetLookAt.current, alpha);
      controlsRef.current.update();
      if (
        camera.position.distanceTo(targetCamPos.current) < 0.08 &&
        controlsRef.current.target.distanceTo(targetLookAt.current) < 0.05
      ) {
        flyingRef.current = false;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#03040A']} />
      <fog attach="fog" args={['#03040A', 16, 36]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[0, 0, 0]} intensity={2.4} color="#38BDF8" distance={22} />
      <directionalLight position={[10, 12, 8]} intensity={0.9} color="#60A5FA" />
      <directionalLight position={[-10, -8, -8]} intensity={0.65} color="#A855F7" />

      <CentralSingularity awakenRef={awakenRef} />
      <InstancedCosmicParticles awakenRef={awakenRef} />

      <TransitionParticleStream
        fromPos={prevCatPosRef.current}
        toPos={currentCatPosRef.current}
        triggerKey={transitionKey}
      />

      <ConnectionTrails
        visible={showConnections || sceneMode === 2}
        activeCategoryId={activeCategoryId}
      />

      {TECH_CATEGORIES.map((cat) => (
        <CategoryPortalNode
          key={cat.id}
          category={cat}
          isSelected={cat.id === activeCategoryId}
          isConnectedHighlight={
            Boolean(activeCategory?.connectedTo.includes(cat.id)) ||
            cat.connectedTo.includes(activeCategoryId || '')
          }
          awakenRef={awakenRef}
          activeTechId={activeTechId}
          onSelectCategory={onSelectCategory}
          onSelectTech={onSelectTech}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.055}
        enablePan={false}
        minDistance={3.2}
        maxDistance={26}
        autoRotate={!activeCategoryId}
        autoRotateSpeed={0.32}
        onStart={() => {
          flyingRef.current = false;
        }}
      />
    </>
  );
}

export function LivingTechnologyGalaxyCanvas(props: GalaxyCanvasProps) {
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

  if (!webGLOk) {
    return <>{props.fallback}</>;
  }

  return (
    <GalaxyErrorBoundary fallback={props.fallback}>
      <div className="h-full w-full">
        <Canvas
          dpr={props.isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{
            position: props.isMobile ? [0, 7.2, 20.5] : [0, 6.2, 16.5],
            fov: props.isMobile ? 56 : 45,
          }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <GalaxySceneContent {...props} />
          </Suspense>
        </Canvas>
      </div>
    </GalaxyErrorBoundary>
  );
}

