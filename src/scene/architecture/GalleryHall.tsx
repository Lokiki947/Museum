import { useEffect, useMemo, useRef } from 'react';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import {
  createBoardFormedConcreteTextures,
  createCarvedPortalFriezeTextures,
} from '../textures/concreteTexture';
import { useMuseumStore } from '../../store/useMuseumStore';

const BAFFLE_COUNT = 13;

interface FlutedPilasterProps {
  position: [number, number, number];
  stoneMap: THREE.CanvasTexture;
  stoneNormal: THREE.CanvasTexture;
  stoneRoughness: THREE.CanvasTexture;
  normalScale: THREE.Vector2;
}

/**
 * Monumental sculpted limestone fluted colonnade pilaster with stepped plinth,
 * bronze astragal ring, carved capital abacus, and shadow reveal.
 * Frames each gallery artwork bay without obstructing camera sightlines.
 */
function FlutedColonnadeColumn({
  position,
  stoneMap,
  stoneNormal,
  stoneRoughness,
  normalScale,
}: FlutedPilasterProps) {
  return (
    <group position={position}>
      {/* Dark architectural shadow reveal plinth */}
      <mesh position={[0, 0.09, 0]} receiveShadow>
        <boxGeometry args={[0.82, 0.16, 0.82]} />
        <meshStandardMaterial color="#191C24" roughness={0.85} />
      </mesh>
      {/* Stepped stone plinth base */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.36, 0.74]} />
        <meshStandardMaterial
          map={stoneMap}
          normalMap={stoneNormal}
          normalScale={normalScale}
          roughnessMap={stoneRoughness}
          color="#DDD6C9"
          roughness={0.82}
        />
      </mesh>
      {/* Lower brushed-bronze collar torus */}
      <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.29, 0.036, 10, 24]} />
        <meshStandardMaterial color="#9A7843" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Fluted cylindrical limestone shaft (16 crisp sculptural facets) */}
      <mesh position={[0, 3.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.255, 0.285, 5.4, 16]} />
        <meshStandardMaterial
          map={stoneMap}
          normalMap={stoneNormal}
          normalScale={normalScale}
          roughnessMap={stoneRoughness}
          color="#E7E1D6"
          roughness={0.78}
        />
      </mesh>
      {/* Upper bronze astragal neck ring */}
      <mesh position={[0, 5.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.034, 10, 24]} />
        <meshStandardMaterial color="#C69D56" metalness={0.86} roughness={0.25} />
      </mesh>
      {/* Sculpted flared capital echinus */}
      <mesh position={[0, 6.18, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.26, 0.36, 16]} />
        <meshStandardMaterial
          map={stoneMap}
          normalMap={stoneNormal}
          normalScale={normalScale}
          color="#DDD6C9"
          roughness={0.76}
        />
      </mesh>
      {/* Capital abacus crown */}
      <mesh position={[0, 6.42, 0]} castShadow>
        <boxGeometry args={[0.84, 0.16, 0.84]} />
        <meshStandardMaterial color="#D4CCC0" roughness={0.8} />
      </mesh>
    </group>
  );
}

/**
 * Photorealistic Monumental Museum Gallery Hall (z: -6 to -38, x: -10 to +10, h = 6.8m):
 * - Sculpted fluted limestone colonnade framing every exhibition bay
 * - Two sunken mirror-like reflecting water basins inlaid into honed dark basalt stone floor
 *   (real-time planar reflections via MeshReflectorMaterial on GPU, clearcoat fallback on software GL)
 * - Carved sandstone & gilded bronze portal on East Wall (z = -8.2) opening into the
 *   Nigerian Heritage Sculpture Sanctuary
 * - Sobel tangent-space normal maps & sculptural skylight louver depth
 */
export function GalleryHall() {
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);
  const bafflesRef = useRef<THREE.InstancedMesh>(null);

  const galleryWallTex = useMemo(
    () =>
      createBoardFormedConcreteTextures('#EDE8DF', {
        repeatX: 8,
        repeatY: 2,
        seed: 97,
        normalStrength: 1.9,
        roughnessBase: 0.86,
      }),
    [],
  );
  const floorTerrazzoTex = useMemo(
    () =>
      createBoardFormedConcreteTextures('#232630', {
        repeatX: 7,
        repeatY: 11,
        seed: 109,
        paving: true,
        normalStrength: 2.1,
        roughnessBase: 0.28,
      }),
    [],
  );
  const sanctuaryPortalFrieze = useMemo(() => createCarvedPortalFriezeTextures(2, 1), []);

  const wallNormalScale = useMemo(() => new THREE.Vector2(0.85, 0.85), []);
  const columnNormalScale = useMemo(() => new THREE.Vector2(1.15, 1.15), []);
  const floorNormalScale = useMemo(() => new THREE.Vector2(0.6, 0.6), []);
  const friezeNormalScale = useMemo(() => new THREE.Vector2(1.5, 1.5), []);

  useEffect(() => {
    return () => {
      galleryWallTex.dispose();
      floorTerrazzoTex.dispose();
      sanctuaryPortalFrieze.dispose();
    };
  }, [galleryWallTex, floorTerrazzoTex, sanctuaryPortalFrieze]);

  useEffect(() => {
    const mesh = bafflesRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < BAFFLE_COUNT; i++) {
      const z = -8.4 - i * 2.25;
      dummy.position.set(0, 6.32, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  // Perimeter fluted colonnade bay markers (strictly between artworks, 3.5m clear of every canvas)
  const colonnadePositions: Array<[number, number, number]> = [
    // West Wall bays framing works 01, 02, 03, 04
    [-9.52, 0.02, -9.5],
    [-9.52, 0.02, -16.5],
    [-9.52, 0.02, -23.5],
    [-9.52, 0.02, -30.5],
    [-9.52, 0.02, -37.1],
    // East Wall bays framing works 06, 07, 08, 09
    [9.52, 0.02, -16.5],
    [9.52, 0.02, -23.5],
    [9.52, 0.02, -30.5],
    [9.52, 0.02, -37.1],
    // Monumental North Sanctuary framing columns flanking Ben Enwonwu's 'Tutu'
    [-4.35, 0.02, -37.25],
    [4.35, 0.02, -37.25],
  ];

  return (
    <group name="gallery-hall">
      {/* Honed Dark Basalt-Terrazzo Gallery Floor (z: -6 to -38) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -22.0]} receiveShadow>
        <planeGeometry args={[20.0, 32.4]} />
        <meshPhysicalMaterial
          map={floorTerrazzoTex.map}
          normalMap={floorTerrazzoTex.normalMap}
          normalScale={floorNormalScale}
          roughnessMap={floorTerrazzoTex.roughnessMap}
          color="#2C303B"
          roughness={0.24}
          metalness={0.16}
          clearcoat={0.62}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* TWO SUNKEN ARCHITECTURAL MIRROR REFLECTING WATER BASINS ALONG CENTRAL NAVE */}
      {[
        { z: -12.4, w: 3.5, l: 5.8 },
        { z: -22.75, w: 3.3, l: 5.2 },
      ].map((pool) => (
        <group key={pool.z} position={[0, 0.024, pool.z]}>
          {/* Brushed bronze flush perimeter coping */}
          <mesh position={[0, 0.004, -(pool.l / 2 + 0.04)]}>
            <boxGeometry args={[pool.w + 0.16, 0.014, 0.08]} />
            <meshStandardMaterial color="#9E7B42" metalness={0.84} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.004, pool.l / 2 + 0.04]}>
            <boxGeometry args={[pool.w + 0.16, 0.014, 0.08]} />
            <meshStandardMaterial color="#9E7B42" metalness={0.84} roughness={0.26} />
          </mesh>
          <mesh position={[-(pool.w / 2 + 0.04), 0.004, 0]}>
            <boxGeometry args={[0.08, 0.014, pool.l]} />
            <meshStandardMaterial color="#9E7B42" metalness={0.84} roughness={0.26} />
          </mesh>
          <mesh position={[pool.w / 2 + 0.04, 0.004, 0]}>
            <boxGeometry args={[0.08, 0.014, pool.l]} />
            <meshStandardMaterial color="#9E7B42" metalness={0.84} roughness={0.26} />
          </mesh>

          {/* Mirror Water Plane reflecting the skylight, fluted colonnade, and North Tutu Sanctuary */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
            <planeGeometry args={[pool.w, pool.l]} />
            {!isSoftwareGl ? (
              <MeshReflectorMaterial
                mirror={0.88}
                blur={[180, 60]}
                resolution={512}
                mixBlur={0.55}
                mixStrength={1.85}
                roughness={0.08}
                depthScale={0.35}
                minDepthThreshold={0.4}
                maxDepthThreshold={1.4}
                color="#141822"
                metalness={0.55}
              />
            ) : (
              <meshPhysicalMaterial
                color="#171C28"
                roughness={0.05}
                metalness={0.55}
                clearcoat={1.0}
                clearcoatRoughness={0.06}
              />
            )}
          </mesh>
        </group>
      ))}

      {/* Sculpted Fluted Limestone Colonnade Columns framing every Gallery Bay */}
      {colonnadePositions.map((pos, idx) => (
        <FlutedColonnadeColumn
          key={idx}
          position={pos}
          stoneMap={galleryWallTex.map}
          stoneNormal={galleryWallTex.normalMap}
          stoneRoughness={galleryWallTex.roughnessMap}
          normalScale={columnNormalScale}
        />
      ))}

      {/* West Exhibition Wall (x = -10.0, Works 01, 02, 03, 04) */}
      <mesh position={[-10.0, 3.4, -22.0]} receiveShadow>
        <boxGeometry args={[0.45, 6.8, 32.4]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          normalMap={galleryWallTex.normalMap}
          normalScale={wallNormalScale}
          roughnessMap={galleryWallTex.roughnessMap}
          color="#F3EFE8"
          roughness={0.86}
        />
      </mesh>

      {/* East Exhibition Wall (Split around Carved Bronze Portal to Heritage Sculpture Sanctuary at z = -8.2) */}
      <mesh position={[10.0, 3.4, -24.1]} receiveShadow>
        <boxGeometry args={[0.45, 6.8, 28.2]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          normalMap={galleryWallTex.normalMap}
          normalScale={wallNormalScale}
          roughnessMap={galleryWallTex.roughnessMap}
          color="#F3EFE8"
          roughness={0.86}
        />
      </mesh>
      <mesh position={[10.0, 3.4, -6.1]}>
        <boxGeometry args={[0.45, 6.8, 0.65]} />
        <meshStandardMaterial color="#F1EDE5" roughness={0.86} />
      </mesh>
      <mesh position={[10.0, 5.6, -8.2]}>
        <boxGeometry args={[0.45, 2.4, 3.65]} />
        <meshStandardMaterial color="#F1EDE5" roughness={0.86} />
      </mesh>

      {/* Carved Sandstone & Gilded Bronze Portal into Nigerian Heritage Sculpture Sanctuary */}
      <group name="sculpture-sanctuary-portal">
        <mesh position={[9.88, 2.2, -6.4]} castShadow>
          <boxGeometry args={[0.72, 4.44, 0.22]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[9.88, 2.2, -10.0]} castShadow>
          <boxGeometry args={[0.72, 4.44, 0.22]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[9.88, 4.42, -8.2]} castShadow>
          <boxGeometry args={[0.72, 0.22, 3.84]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Carved Benin-inspired bronze relief lintel frieze facing the Gallery Hall */}
        <mesh position={[9.64, 4.94, -8.2]} rotation={[0, -Math.PI / 2, 0]} castShadow>
          <boxGeometry args={[4.1, 0.76, 0.14]} />
          <meshStandardMaterial
            map={sanctuaryPortalFrieze.map}
            normalMap={sanctuaryPortalFrieze.normalMap}
            normalScale={friezeNormalScale}
            roughnessMap={sanctuaryPortalFrieze.roughnessMap}
            metalnessMap={sanctuaryPortalFrieze.metalnessMap}
            roughness={0.6}
            metalness={0.8}
          />
        </mesh>
      </group>

      {/* North Sanctuary Wall (z = -38.0, Ben Enwonwu 'Tutu' Centerpiece) */}
      <mesh position={[0, 3.4, -38.0]} receiveShadow>
        <boxGeometry args={[20.4, 6.8, 0.5]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          normalMap={galleryWallTex.normalMap}
          normalScale={wallNormalScale}
          roughnessMap={galleryWallTex.roughnessMap}
          color="#EAE4D9"
          roughness={0.84}
        />
      </mesh>
      {/* Carved Gilded Frieze Crown high above Ben Enwonwu's 'Tutu' */}
      <mesh position={[0, 5.45, -37.68]} castShadow>
        <boxGeometry args={[8.4, 0.68, 0.14]} />
        <meshStandardMaterial
          map={sanctuaryPortalFrieze.map}
          normalMap={sanctuaryPortalFrieze.normalMap}
          normalScale={friezeNormalScale}
          roughnessMap={sanctuaryPortalFrieze.roughnessMap}
          metalnessMap={sanctuaryPortalFrieze.metalnessMap}
          roughness={0.58}
          metalness={0.82}
        />
      </mesh>

      {/* Subtle Warm Architectural Floor Wash under Tutu Centerpiece */}
      <mesh position={[0, 0.15, -37.71]}>
        <planeGeometry args={[8.4, 0.07]} />
        <meshStandardMaterial color="#FFF3D8" emissive="#FFE3B0" emissiveIntensity={1.45} />
      </mesh>

      {/* Crisp Architectural Shadow-Gap Baseboards */}
      <mesh position={[-9.76, 0.075, -22.0]}>
        <boxGeometry args={[0.04, 0.13, 32.0]} />
        <meshStandardMaterial color="#181A22" roughness={0.88} />
      </mesh>
      <mesh position={[9.76, 0.075, -24.0]}>
        <boxGeometry args={[0.04, 0.13, 28.0]} />
        <meshStandardMaterial color="#181A22" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.075, -37.74]}>
        <boxGeometry args={[19.6, 0.13, 0.04]} />
        <meshStandardMaterial color="#181A22" roughness={0.88} />
      </mesh>

      {/* Flanking White Plaster Ceiling Slabs around Deep Central Skylight Clerestory */}
      <mesh position={[-6.5, 6.65, -22.0]}>
        <boxGeometry args={[7.2, 0.55, 32.4]} />
        <meshStandardMaterial color="#E1DCD3" roughness={0.9} />
      </mesh>
      <mesh position={[6.5, 6.65, -22.0]}>
        <boxGeometry args={[7.2, 0.55, 32.4]} />
        <meshStandardMaterial color="#E1DCD3" roughness={0.9} />
      </mesh>
      {/* Brushed Bronze Skylight Perimeter Trim */}
      <mesh position={[-2.92, 6.38, -22.0]}>
        <boxGeometry args={[0.08, 0.12, 31.8]} />
        <meshStandardMaterial color="#9E7B42" metalness={0.82} roughness={0.3} />
      </mesh>
      <mesh position={[2.92, 6.38, -22.0]}>
        <boxGeometry args={[0.08, 0.12, 31.8]} />
        <meshStandardMaterial color="#9E7B42" metalness={0.82} roughness={0.3} />
      </mesh>

      {/* Luminous Daylight Skylight Diffuser Plane above Louver Baffles */}
      <mesh position={[0, 6.96, -22.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.2, 29.0]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFF8EA"
          emissiveIntensity={1.75}
          roughness={0.5}
        />
      </mesh>

      {/* Instanced Architectural Ceiling Skylight Louvers */}
      <instancedMesh ref={bafflesRef} args={[undefined, undefined, BAFFLE_COUNT]}>
        <boxGeometry args={[6.2, 0.5, 0.22]} />
        <meshStandardMaterial color="#D8D3C8" roughness={0.85} />
      </instancedMesh>

      {/* Suspended Matte-Black Aluminum Gallery Track-Light Rails (West, East, North) */}
      <mesh position={[-6.6, 5.56, -23.5]}>
        <boxGeometry args={[0.09, 0.08, 25.0]} />
        <meshStandardMaterial color="#171922" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[6.6, 5.56, -23.5]}>
        <boxGeometry args={[0.09, 0.08, 25.0]} />
        <meshStandardMaterial color="#171922" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, 5.66, -33.2]}>
        <boxGeometry args={[10.0, 0.08, 0.09]} />
        <meshStandardMaterial color="#171922" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Sculpted Warm Skylight Fill Pools down the Center Axis (balanced for rich contrast) */}
      <pointLight position={[0, 5.6, -12.5]} color="#FFF5E4" intensity={20} distance={22} decay={1.7} />
      <pointLight position={[0, 5.6, -22.8]} color="#FFF5E4" intensity={20} distance={22} decay={1.7} />
      <pointLight position={[0, 5.6, -33.2]} color="#FFEED6" intensity={24} distance={24} decay={1.65} />

      {/* Two Serene Central Smoked-Iroko & Linen Viewing Benches (positioned neatly between reflecting basins) */}
      {[-17.7, -27.7].map((z) => (
        <group key={z} position={[0, 0.02, z]}>
          <mesh position={[0, 0.2, -1.12]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.4, 0.26]} />
            <meshStandardMaterial color="#21242E" metalness={0.55} roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.2, 1.12]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.4, 0.26]} />
            <meshStandardMaterial color="#21242E" metalness={0.55} roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.08, 3.1]} />
            <meshStandardMaterial color="#7C502E" roughness={0.46} />
          </mesh>
          <mesh position={[0, 0.50, 0]}>
            <boxGeometry args={[0.84, 0.075, 2.94]} />
            <meshStandardMaterial color="#EAE4D9" roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
