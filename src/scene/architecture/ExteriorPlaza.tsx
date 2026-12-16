import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { createBoardFormedConcreteTextures } from '../textures/concreteTexture';
import { createWaterRippleTexture } from '../textures/waterTexture';
import { useImageTexture } from '../textures/useImageTexture';
import { useMuseumStore, walkthroughRuntime } from '../../store/useMuseumStore';

const SOFFIT_RIB_COUNT = 13;
const PLANTER_COUNT = 6;
const REED_COUNT = 42;

/**
 * Photorealistic Dusk Brutalist Exterior + Authentic Nigerian Lagos Street-Art Murals:
 * - Cantilevered board-formed concrete volume with Sobel tangent-space normal maps
 * - Vibrant Lagos street graffiti painted directly onto the brutalist concrete entry walls & piers
 *   (emerald green & white pride, danfo marigold yellow, sunset vermilion, Afro-futurist cobalt)
 * - Mirror-like reflecting pool using MeshReflectorMaterial on GPU (physical clearcoat fallback on software GL)
 * - Unobstructed arrival path through parting glass entrance doors (vermilion planters offset to right)
 */
export function ExteriorPlaza() {
  const reducedMotion = useMuseumStore((s) => s.reducedMotion);
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);

  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const soffitRibsRef = useRef<THREE.InstancedMesh>(null);
  const reedsRef = useRef<THREE.InstancedMesh>(null);

  const facadeConcrete = useMemo(
    () =>
      createBoardFormedConcreteTextures('#4A5070', {
        repeatX: 4,
        repeatY: 2,
        seed: 11,
        normalStrength: 2.6,
        roughnessBase: 0.9,
      }),
    [],
  );
  const warmWallConcrete = useMemo(
    () =>
      createBoardFormedConcreteTextures('#DED4BF', {
        repeatX: 3,
        repeatY: 2,
        seed: 23,
        normalStrength: 2.2,
        roughnessBase: 0.86,
      }),
    [],
  );
  const pavingConcrete = useMemo(
    () =>
      createBoardFormedConcreteTextures('#6D749A', {
        repeatX: 18,
        repeatY: 16,
        seed: 37,
        paving: true,
        normalStrength: 2.5,
        roughnessBase: 0.78,
      }),
    [],
  );
  const waterBump = useMemo(() => createWaterRippleTexture(), []);

  // Real Lagos street graffiti murals applied onto the exterior entrance architecture
  const lagosStoryMural = useImageTexture('/assets/aistudio/image_273cd818.png');
  const lagosDanfoMural = useImageTexture('/assets/aistudio/image_f142ad98.png');
  const lagosVermilionMural = useImageTexture('/assets/aistudio/image_42071ba8.png');
  const lagosFlagMural = useImageTexture('/assets/aistudio/image_786df85a.png');
  const lagosPillarMural = useImageTexture('/assets/aistudio/image_6bbfb0ff.png');

  // Dusk twilight gradient sky backdrop texture
  const skyTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, '#6B7AA0');
    g.addColorStop(0.32, '#9FAEC9');
    g.addColorStop(0.54, '#C7CFE2');
    g.addColorStop(0.68, '#8E98B8');
    g.addColorStop(1.0, '#272C40');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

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

  useEffect(() => {
    const mesh = reedsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let p = 0; p < PLANTER_COUNT; p++) {
      const baseX = -1.05 + p * 0.96;
      for (let r = 0; r < 7; r++) {
        if (idx >= REED_COUNT) break;
        const angle = (r / 7) * Math.PI * 2 + p * 0.7;
        const dist = 0.06 + ((r * 37) % 10) * 0.015;
        dummy.position.set(
          baseX + Math.cos(angle) * dist,
          1.22 + (r % 3) * 0.08,
          11.16 + Math.sin(angle) * dist,
        );
        dummy.rotation.set(((r % 3) - 1) * 0.14, angle, (((r + p) % 3) - 1) * 0.12);
        dummy.scale.set(1, 0.75 + (r % 4) * 0.18, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  useFrame((_, delta) => {
    const s = walkthroughRuntime.scrollProgress;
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

  const normalVec = useMemo(() => new THREE.Vector2(1.15, 1.15), []);
  const muralNormalVec = useMemo(() => new THREE.Vector2(0.55, 0.55), []);

  return (
    <group name="exterior-plaza">
      {/* Dusk Sky Dome */}
      <mesh position={[0, 12, 0]} scale={[-1, 1, 1]}>
        <sphereGeometry args={[95, 24, 16]} />
        <meshBasicMaterial map={skyTexture} side={THREE.BackSide} fog={false} depthWrite={false} />
      </mesh>

      {/* Horizon Extended Concrete Plaza Floor with tangent-space normal & roughness maps */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 26]} receiveShadow>
        <planeGeometry args={[120, 68]} />
        <meshStandardMaterial
          map={pavingConcrete.map}
          normalMap={pavingConcrete.normalMap}
          normalScale={normalVec}
          roughnessMap={pavingConcrete.roughnessMap}
          roughness={0.86}
          metalness={0.06}
        />
      </mesh>

      {/* Left Foreground Brutalist Courtyard Wall + Signature "REWRITE YOUR OWN STORY · LAGOS" Street Mural */}
      <group position={[-13.5, 1.55, 16.0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[10.5, 3.1, 1.1]} />
          <meshStandardMaterial
            map={facadeConcrete.map}
            normalMap={facadeConcrete.normalMap}
            normalScale={normalVec}
            roughnessMap={facadeConcrete.roughnessMap}
            roughness={0.92}
          />
        </mesh>
        {lagosStoryMural && (
          <mesh position={[0.4, 0.04, 0.562]} receiveShadow>
            <planeGeometry args={[8.8, 2.74]} />
            <meshStandardMaterial
              map={lagosStoryMural}
              normalMap={facadeConcrete.normalMap}
              normalScale={muralNormalVec}
              roughness={0.82}
              metalness={0.04}
            />
          </mesh>
        )}
      </group>

      {/* Rear Left Monolithic Concrete Tower + Nigerian Flag Youth Street Mural flanking Glass Entrance */}
      <group position={[-10.2, 4.8, 10.6]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[7.4, 9.6, 8.0]} />
          <meshStandardMaterial
            map={facadeConcrete.map}
            normalMap={facadeConcrete.normalMap}
            normalScale={normalVec}
            roughnessMap={facadeConcrete.roughnessMap}
            roughness={0.92}
          />
        </mesh>
        {/* Entrance-facing street art mural beside the glass doors (x: -6.5 -> -10.5, z = 14.62) */}
        {lagosFlagMural && (
          <mesh position={[0.85, -2.55, 4.02]} receiveShadow>
            <planeGeometry args={[4.4, 3.6]} />
            <meshStandardMaterial
              map={lagosFlagMural}
              normalMap={facadeConcrete.normalMap}
              normalScale={muralNormalVec}
              roughness={0.84}
            />
          </mesh>
        )}
      </group>

      {/* Sculpted Painted Lagos Entry Pier flanking left side of the arrival walkway (clear of path) */}
      <group position={[-7.6, 2.2, 13.8]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.92, 4.4, 0.92]} />
          <meshStandardMaterial
            map={lagosPillarMural ?? facadeConcrete.map}
            normalMap={facadeConcrete.normalMap}
            normalScale={muralNormalVec}
            roughness={0.78}
          />
        </mesh>
        <mesh position={[0, -2.14, 0]}>
          <boxGeometry args={[1.08, 0.14, 1.08]} />
          <meshStandardMaterial color="#252938" roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.14, 0]}>
          <boxGeometry args={[1.06, 0.12, 1.06]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.32} />
        </mesh>
      </group>

      {/* Primary Massive Cantilevered Concrete Volume */}
      <mesh position={[5.2, 7.6, 11.4]} castShadow receiveShadow>
        <boxGeometry args={[15.6, 6.4, 10.8]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          normalMap={facadeConcrete.normalMap}
          normalScale={normalVec}
          roughnessMap={facadeConcrete.roughnessMap}
          roughness={0.91}
          metalness={0.04}
        />
      </mesh>

      {/* Right Secondary Concrete Wing */}
      <mesh position={[13.6, 4.1, 8.2]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 8.2, 6.4]} />
        <meshStandardMaterial
          map={facadeConcrete.map}
          normalMap={facadeConcrete.normalMap}
          normalScale={normalVec}
          roughnessMap={facadeConcrete.roughnessMap}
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
          emissiveIntensity={1.55}
          roughness={0.5}
        />
      </mesh>

      {/* Warm Limestone-Washed Recessed Wall beneath Cantilever + Dual Vibrant Lagos Entrance Murals */}
      <group position={[4.6, 2.2, 10.15]}>
        <mesh receiveShadow>
          <boxGeometry args={[13.6, 4.4, 0.5]} />
          <meshStandardMaterial
            map={warmWallConcrete.map}
            normalMap={warmWallConcrete.normalMap}
            normalScale={normalVec}
            roughnessMap={warmWallConcrete.roughnessMap}
            roughness={0.88}
          />
        </mesh>
        {/* Left Cantilever Mural: Emerald Gele, Lagos Danfo & Street Energy */}
        {lagosDanfoMural && (
          <mesh position={[-3.35, 0.25, 0.265]} receiveShadow>
            <planeGeometry args={[5.9, 3.25]} />
            <meshStandardMaterial
              map={lagosDanfoMural}
              normalMap={warmWallConcrete.normalMap}
              normalScale={muralNormalVec}
              roughness={0.8}
            />
          </mesh>
        )}
        {/* Right Cantilever Mural: Vermilion Lagos Heritage, Hibiscus & Danfo Skyline */}
        {lagosVermilionMural && (
          <mesh position={[3.25, 0.25, 0.265]} receiveShadow>
            <planeGeometry args={[5.9, 3.25]} />
            <meshStandardMaterial
              map={lagosVermilionMural}
              normalMap={warmWallConcrete.normalMap}
              normalScale={muralNormalVec}
              roughness={0.8}
            />
          </mesh>
        )}
      </group>

      {/* Stepped Concrete Basin & Mirror Reflecting Pool (Right Foreground) */}
      <group position={[9.8, 0, 19.0]}>
        <mesh position={[-8.8, 0.09, 0]} receiveShadow>
          <boxGeometry args={[0.9, 0.18, 12.6]} />
          <meshStandardMaterial
            color="#676D91"
            normalMap={pavingConcrete.normalMap}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[0, 0.09, -6.1]} receiveShadow>
          <boxGeometry args={[18.2, 0.18, 0.85]} />
          <meshStandardMaterial
            color="#676D91"
            normalMap={pavingConcrete.normalMap}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[0, 0.04, 6.2]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.7]} />
          <meshStandardMaterial color="#5E6488" roughness={0.88} />
        </mesh>

        {/* Dark Pool Basin Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]}>
          <planeGeometry args={[17.2, 11.4]} />
          <meshStandardMaterial color="#121521" roughness={0.95} />
        </mesh>

        {/* Real-Time Mirror Reflecting Pool on GPU; crisp physical clearcoat fallback on software GL */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.032, 0]}>
          <planeGeometry args={[17.2, 11.4]} />
          {!isSoftwareGl ? (
            <MeshReflectorMaterial
              mirror={0.78}
              blur={[240, 80]}
              resolution={512}
              mixBlur={0.75}
              mixStrength={1.65}
              roughness={0.14}
              depthScale={0.4}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#22273B"
              metalness={0.45}
            />
          ) : (
            <meshPhysicalMaterial
              color="#262A40"
              roughness={0.1}
              metalness={0.35}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
              bumpMap={waterBump}
              bumpScale={0.016}
            />
          )}
        </mesh>
      </group>

      {/* Flanking Concrete Planter Plinth + 6 Angled Vermilion Planters (offset to right of entrance, keeping doorway unobstructed) */}
      <group name="vermilion-planters">
        <mesh position={[1.35, 0.35, 11.15]} castShadow receiveShadow>
          <boxGeometry args={[5.9, 0.7, 1.0]} />
          <meshStandardMaterial
            color="#545A7A"
            normalMap={facadeConcrete.normalMap}
            roughness={0.88}
          />
        </mesh>

        {Array.from({ length: PLANTER_COUNT }).map((_, i) => (
          <mesh
            key={i}
            geometry={planterGeometry}
            position={[-1.05 + i * 0.96, 0.7, 10.8]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#B8422E" roughness={0.64} metalness={0.06} />
          </mesh>
        ))}

        <instancedMesh ref={reedsRef} args={[undefined, undefined, REED_COUNT]}>
          <cylinderGeometry args={[0.008, 0.018, 0.56, 5]} />
          <meshStandardMaterial color="#59635B" roughness={0.88} />
        </instancedMesh>
      </group>

      {/* Recessed Glass Entrance Portal (x = -6.8 to -2.2, z = 10.0) */}
      <group name="glass-entrance">
        <mesh position={[-4.5, 3.85, 11.4]} castShadow>
          <boxGeometry args={[5.4, 0.48, 3.2]} />
          <meshStandardMaterial
            map={facadeConcrete.map}
            normalMap={facadeConcrete.normalMap}
            roughness={0.9}
          />
        </mesh>
        <mesh position={[-4.5, 3.59, 11.4]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.6, 2.2]} />
          <meshStandardMaterial color="#F2DFBE" emissive="#FFE1B0" emissiveIntensity={1.3} />
        </mesh>

        {/* Anodized Bronze-Dark Portal Frame Posts */}
        <mesh position={[-6.65, 1.8, 10.0]}>
          <boxGeometry args={[0.18, 3.6, 0.28]} />
          <meshStandardMaterial color="#1B1E2E" metalness={0.78} roughness={0.3} />
        </mesh>
        <mesh position={[-2.35, 1.8, 10.0]}>
          <boxGeometry args={[0.18, 3.6, 0.28]} />
          <meshStandardMaterial color="#1B1E2E" metalness={0.78} roughness={0.3} />
        </mesh>
        <mesh position={[-4.5, 3.52, 10.0]}>
          <boxGeometry args={[4.48, 0.18, 0.28]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Left Sliding Glass Door */}
        <group ref={leftDoorRef} position={[-5.55, 1.72, 10.0]}>
          <mesh>
            <boxGeometry args={[2.06, 3.44, 0.04]} />
            <meshStandardMaterial
              color="#9BAAC9"
              transparent
              opacity={0.22}
              roughness={0.1}
              metalness={0.28}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0.98, 0, 0.03]}>
            <boxGeometry args={[0.04, 1.1, 0.05]} />
            <meshStandardMaterial color="#C8A97E" metalness={0.86} roughness={0.26} />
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
              opacity={0.22}
              roughness={0.1}
              metalness={0.28}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[-0.98, 0, 0.03]}>
            <boxGeometry args={[0.04, 1.1, 0.05]} />
            <meshStandardMaterial color="#C8A97E" metalness={0.86} roughness={0.26} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[2.08, 0.06, 0.08]} />
            <meshStandardMaterial color="#1B1E2E" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>
      </group>

      {/* Plaza Dark-Steel Folded Architectural Form (right side under overhang) */}
      <group position={[11.4, 0, 12.6]} rotation={[0, -0.42, 0]}>
        <mesh position={[0, 0.65, 0]} rotation={[0, 0, 0.55]} castShadow>
          <boxGeometry args={[1.9, 0.24, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.8} roughness={0.36} />
        </mesh>
        <mesh position={[0.92, 0.58, 0.04]} rotation={[0, 0, -0.68]} castShadow>
          <boxGeometry args={[1.65, 0.24, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.8} roughness={0.36} />
        </mesh>
        <mesh position={[1.7, 0.12, 0.04]} castShadow>
          <boxGeometry args={[0.95, 0.22, 0.72]} />
          <meshStandardMaterial color="#1B1E2C" metalness={0.8} roughness={0.36} />
        </mesh>
      </group>
    </group>
  );
}
