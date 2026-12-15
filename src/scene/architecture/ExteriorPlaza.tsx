import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBoardFormedConcreteTextures } from '../textures/concreteTexture';
import { createWaterRippleTexture } from '../textures/waterTexture';
import { useMuseumStore, walkthroughRuntime } from '../../store/useMuseumStore';

const SOFFIT_RIB_COUNT = 13;
const PLANTER_COUNT = 6;
const REED_COUNT = 42;

/**
 * Dusk Brutalist Exterior interpreted from reference photo:
 * cantilevered concrete volume, ribbed warm soffit, recessed limestone wall,
 * stepped dark reflecting pool, large paving slabs, angled vermilion planters,
 * steel plaza sculpture, and parting glass entrance doors.
 */
export function ExteriorPlaza() {
  const reducedMotion = useMuseumStore((s) => s.reducedMotion);

  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const soffitRibsRef = useRef<THREE.InstancedMesh>(null);
  const reedsRef = useRef<THREE.InstancedMesh>(null);

  const facadeConcrete = useMemo(
    () => createBoardFormedConcreteTextures('#4A5070', { repeatX: 4, repeatY: 2, seed: 11 }),
    [],
  );
  const warmWallConcrete = useMemo(
    () => createBoardFormedConcreteTextures('#DED4BF', { repeatX: 3, repeatY: 2, seed: 23 }),
    [],
  );
  const pavingConcrete = useMemo(
    () => createBoardFormedConcreteTextures('#737AA3', { repeatX: 18, repeatY: 16, seed: 37, paving: true }),
    [],
  );
  const waterBump = useMemo(() => createWaterRippleTexture(), []);

  // Dusk twilight gradient sky backdrop texture (lavender-grey upper sky like photo)
  const skyTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, '#7482A8');
    g.addColorStop(0.32, '#A7B3D1');
    g.addColorStop(0.54, '#C5CEE3');
    g.addColorStop(0.68, '#8E98B8');
    g.addColorStop(1.0, '#2B3046');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // Angled brutalist planter geometry (trapezoidal prism)
  const planterGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.34, 0);
    shape.lineTo(0.34, 0);
    shape.lineTo(0.46, 0.56);
    shape.lineTo(-0.46, 0.56);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
  }, []);

  // Dispose procedural assets cleanly
  useEffect(() => {
    return () => {
      facadeConcrete.dispose();
      warmWallConcrete.dispose();
      pavingConcrete.dispose();
      waterBump.dispose();
      skyTexture.dispose();
      planterGeometry.dispose();
    };
  }, [facadeConcrete, warmWallConcrete, pavingConcrete, waterBump, skyTexture, planterGeometry]);

  // Populate instanced soffit ribs under the massive cantilever
  useEffect(() => {
    const mesh = soffitRibsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < SOFFIT_RIB_COUNT; i++) {
      const x = -1.6 + i * 1.15;
      dummy.position.set(x, 4.18, 13.3);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  // Populate instanced minimal dune reeds inside the 6 vermilion planters
  useEffect(() => {
    const mesh = reedsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let p = 0; p < PLANTER_COUNT; p++) {
      const baseX = -7.0 + p * 0.96;
      for (let r = 0; r < 7; r++) {
        if (idx >= REED_COUNT) break;
        const angle = (r / 7) * Math.PI * 2 + p * 0.7;
        const dist = 0.06 + ((r * 37) % 10) * 0.015;
        dummy.position.set(
          baseX + Math.cos(angle) * dist,
          1.22 + (r % 3) * 0.08,
          13.06 + Math.sin(angle) * dist,
        );
        dummy.rotation.set((r % 3 - 1) * 0.14, angle, ((r + p) % 3 - 1) * 0.12);
        dummy.scale.set(1, 0.75 + (r % 4) * 0.18, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  // Animate glass entrance doors parting smoothly on approach + gentle dusk water drift
  useFrame((_, delta) => {
    const s = walkthroughRuntime.scrollProgress;
    // Doors open as visitor approaches (s: 0.05 -> 0.115)
    const openProgress = THREE.MathUtils.smoothstep(s, 0.05, 0.115);
    const targetOffset = openProgress * 1.08;

    if (leftDoorRef.current && rightDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.damp(
        leftDoorRef.current.position.x,
        -5.55 - targetOffset,
        8,
        delta,
      );
      rightDoorRef.current.position.x = THREE.MathUtils.damp(
        rightDoorRef.current.position.x,
        -3.45 + targetOffset,
        8,
        delta,
      );
    }

    if (!reducedMotion && s < 0.18) {
      waterBump.offset.y += delta * 0.014;
      waterBump.offset.x += delta * 0.005;
    }
  });

  return (
    <group name="exterior-plaza">
      {/* Dusk Sky Dome */}
      <mesh position={[0, 12, 0]} scale={[-1, 1, 1]}>
        <sphereGeometry args={[95, 24, 16]} />
        <meshBasicMaterial map={skyTexture} side={THREE.BackSide} fog={false} depthWrite={false} />
      </mesh>

      {/* Horizon Extended Concrete Plaza Floor (no void edges) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 26]} receiveShadow>
        <planeGeometry args={[120, 68]} />
        <meshStandardMaterial
          map={pavingConcrete.map}
          bumpMap={pavingConcrete.bumpMap}
          bumpScale={0.03}
          roughness={0.86}
          metalness={0.05}
        />
      </mesh>

      {/* Left Foreground Brutalist Courtyard Wall */}
      <mesh position={[-13.5, 1.55, 16.0]} castShadow receiveShadow>
        <boxGeometry args={[10.5, 3.1, 1.1]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          bumpMap={facadeConcrete.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      {/* Rear Left Monolithic Concrete Tower */}
      <mesh position={[-10.2, 4.8, 10.6]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 9.6, 8.0]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          bumpMap={facadeConcrete.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      {/* Primary Massive Cantilevered Concrete Volume (signature form from photo) */}
      <mesh position={[5.2, 7.6, 11.4]} castShadow receiveShadow>
        <boxGeometry args={[15.6, 6.4, 10.8]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          bumpMap={facadeConcrete.bumpMap}
          bumpScale={0.05}
          roughness={0.91}
          metalness={0.04}
        />
      </mesh>

      {/* Right Secondary Concrete Wing */}
      <mesh position={[13.6, 4.1, 8.2]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 8.2, 6.4]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          bumpMap={facadeConcrete.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      {/* Ribbed Soffit Beams under the Cantilever */}
      <instancedMesh
        ref={soffitRibsRef}
        args={[undefined, undefined, SOFFIT_RIB_COUNT]}
        receiveShadow
      >
        <boxGeometry args={[0.26, 0.42, 6.0]} />
        <meshStandardMaterial color="#585B6E" roughness={0.85} />
      </instancedMesh>

      {/* Warm Emissive Soffit Light Strips tucked between beams */}
      <mesh position={[5.2, 4.35, 13.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14.4, 5.2]} />
        <meshStandardMaterial
          color="#F5E5C6"
          emissive="#FFE1B0"
          emissiveIntensity={1.5}
          roughness={0.5}
        />
      </mesh>

      {/* Warm Limestone-Washed Recessed Wall beneath Cantilever */}
      <mesh position={[4.6, 2.2, 10.15]} receiveShadow>
        <boxGeometry args={[13.6, 4.4, 0.5]} />
        <meshStandardMaterial
          map={warmWallConcrete.map}
          bumpMap={warmWallConcrete.bumpMap}
          bumpScale={0.03}
          roughness={0.88}
        />
      </mesh>

      {/* Stepped Concrete Basin & Reflecting Pool (Right Foreground) */}
      <group position={[9.8, 0, 19.0]}>
        {/* Outer basin curb & 3 shallow steps */}
        <mesh position={[-8.8, 0.09, 0]} receiveShadow>
          <boxGeometry args={[0.9, 0.18, 12.6]} />
          <meshStandardMaterial color="#676D91" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.09, -6.1]} receiveShadow>
          <boxGeometry args={[18.2, 0.18, 0.85]} />
          <meshStandardMaterial color="#676D91" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.04, 6.2]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.7]} />
          <meshStandardMaterial color="#5E6488" roughness={0.88} />
        </mesh>

        {/* Dark Pool Basin Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]}>
          <planeGeometry args={[17.2, 11.4]} />
          <meshStandardMaterial color="#151826" roughness={0.95} />
        </mesh>

        {/* Dusk Reflecting Water Surface */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <planeGeometry args={[17.2, 11.4]} />
          <meshPhysicalMaterial
            color="#262A40"
            roughness={0.1}
            metalness={0.32}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            bumpMap={waterBump}
            bumpScale={0.018}
          />
        </mesh>

        {/* Subtle warm soffit shimmer reflected on water */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.2, 0.036, -1.8]}>
          <planeGeometry args={[9.5, 4.6]} />
          <meshBasicMaterial
            color="#D8C9AE"
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Entrance Concrete Planter Plinth + 6 Angled Vermilion Planters */}
      <group name="vermilion-planters">
        <mesh position={[-4.6, 0.35, 13.4]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.7, 1.1]} />
          <meshStandardMaterial color="#545A7A" roughness={0.9} />
        </mesh>

        {Array.from({ length: PLANTER_COUNT }).map((_, i) => (
          <mesh
            key={i}
            geometry={planterGeometry}
            position={[-7.0 + i * 0.96, 0.7, 13.05]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#B8422E" roughness={0.68} metalness={0.05} />
          </mesh>
        ))}

        {/* Instanced minimal grasses inside planters */}
        <instancedMesh ref={reedsRef} args={[undefined, undefined, REED_COUNT]}>
          <cylinderGeometry args={[0.008, 0.018, 0.56, 5]} />
          <meshStandardMaterial color="#59635B" roughness={0.88} />
        </instancedMesh>
      </group>

      {/* Recessed Glass Entrance Portal (x = -6.8 to -2.2, z = 10.0) */}
      <group name="glass-entrance">
        {/* Warm overhang canopy above glass entrance */}
        <mesh position={[-4.5, 3.85, 11.4]} castShadow>
          <boxGeometry args={[5.4, 0.48, 3.2]} />
          <meshStandardMaterial color="#4A5070" roughness={0.9} />
        </mesh>
        <mesh position={[-4.5, 3.59, 11.4]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.6, 2.2]} />
          <meshStandardMaterial color="#F2DFBE" emissive="#FFE1B0" emissiveIntensity={1.2} />
        </mesh>

        {/* Anodized dark portal frame posts */}
        <mesh position={[-6.65, 1.8, 10.0]}>
          <boxGeometry args={[0.16, 3.6, 0.24]} />
          <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.32} />
        </mesh>
        <mesh position={[-2.35, 1.8, 10.0]}>
          <boxGeometry args={[0.16, 3.6, 0.24]} />
          <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.32} />
        </mesh>
        <mesh position={[-4.5, 3.52, 10.0]}>
          <boxGeometry args={[4.46, 0.16, 0.24]} />
          <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.32} />
        </mesh>

        {/* Left Sliding Glass Door */}
        <group ref={leftDoorRef} position={[-5.55, 1.72, 10.0]}>
          <mesh>
            <boxGeometry args={[2.06, 3.44, 0.04]} />
            <meshStandardMaterial
              color="#9BAAC9"
              transparent
              opacity={0.24}
              roughness={0.12}
              metalness={0.25}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0.98, 0, 0.03]}>
            <boxGeometry args={[0.04, 1.1, 0.05]} />
            <meshStandardMaterial color="#C8A97E" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[2.08, 0.06, 0.08]} />
            <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>

        {/* Right Sliding Glass Door */}
        <group ref={rightDoorRef} position={[-3.45, 1.72, 10.0]}>
          <mesh>
            <boxGeometry args={[2.06, 3.44, 0.04]} />
            <meshStandardMaterial
              color="#9BAAC9"
              transparent
              opacity={0.24}
              roughness={0.12}
              metalness={0.25}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[-0.98, 0, 0.03]}>
            <boxGeometry args={[0.04, 1.1, 0.05]} />
            <meshStandardMaterial color="#C8A97E" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[2.08, 0.06, 0.08]} />
            <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>
      </group>

      {/* Plaza Dark-Steel Folded Sculpture (right side under overhang, echoing photo) */}
      <group position={[11.4, 0, 12.6]} rotation={[0, -0.42, 0]}>
        <mesh position={[0, 0.65, 0]} rotation={[0, 0, 0.55]} castShadow>
          <boxGeometry args={[1.9, 0.24, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.78} roughness={0.38} />
        </mesh>
        <mesh position={[0.92, 0.58, 0.04]} rotation={[0, 0, -0.68]} castShadow>
          <boxGeometry args={[1.65, 0.24, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.78} roughness={0.38} />
        </mesh>
        <mesh position={[1.7, 0.12, 0.04]} castShadow>
          <boxGeometry args={[0.95, 0.22, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.78} roughness={0.38} />
        </mesh>
      </group>
    </group>
  );
}
