import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createBoardFormedConcreteTextures } from '../textures/concreteTexture';

const BAFFLE_COUNT = 13;

/**
 * Bright, Photorealistic Contemporary Museum Gallery Hall (z: -6 to -38, x: -10 to +10, h = 6.8m).
 * Houses 9 paintings across West (01–04), North Sanctuary Centerpiece (05 Tutu), and East (06–09),
 * with a bronze-framed architectural portal on the East Wall (z = -8.2) opening directly into
 * the separate 2,000+ year-old Nok Culture Terracotta Sculpture Room.
 */
export function GalleryHall() {
  const bafflesRef = useRef<THREE.InstancedMesh>(null);

  const galleryWallTex = useMemo(
    () => createBoardFormedConcreteTextures('#F2EFE9', { repeatX: 8, repeatY: 2, seed: 97 }),
    [],
  );
  const floorTerrazzoTex = useMemo(
    () => createBoardFormedConcreteTextures('#242731', { repeatX: 7, repeatY: 11, seed: 109, paving: true }),
    [],
  );

  useEffect(() => {
    return () => {
      galleryWallTex.dispose();
      floorTerrazzoTex.dispose();
    };
  }, [galleryWallTex, floorTerrazzoTex]);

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

  return (
    <group name="gallery-hall">
      {/* Satin-Polished Dark Basalt-Terrazzo Gallery Floor (z: -6 to -38) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -22.0]} receiveShadow>
        <planeGeometry args={[20.0, 32.4]} />
        <meshPhysicalMaterial
          map={floorTerrazzoTex.map}
          bumpMap={floorTerrazzoTex.bumpMap}
          bumpScale={0.008}
          color="#2E323D"
          roughness={0.2}
          metalness={0.14}
          clearcoat={0.62}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* West Exhibition Wall (x = -10.0, Works 01, 02, 03, 04) */}
      <mesh position={[-10.0, 3.4, -22.0]} receiveShadow>
        <boxGeometry args={[0.45, 6.8, 32.4]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          bumpMap={galleryWallTex.bumpMap}
          bumpScale={0.008}
          color="#F5F3EE"
          roughness={0.86}
        />
      </mesh>

      {/* East Exhibition Wall (Split around Bronze Portal to Nok Sculpture Room at z = -8.2) */}
      {/* Main East Gallery Wall Segment (z: -10.0 to -38.2, Works 06, 07, 08, 09) */}
      <mesh position={[10.0, 3.4, -24.1]} receiveShadow>
        <boxGeometry args={[0.45, 6.8, 28.2]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          bumpMap={galleryWallTex.bumpMap}
          bumpScale={0.008}
          color="#F5F3EE"
          roughness={0.86}
        />
      </mesh>
      {/* East Wall Short South Jamb beside Nok Portal (z: -5.8 to -6.4) */}
      <mesh position={[10.0, 3.4, -6.1]}>
        <boxGeometry args={[0.45, 6.8, 0.65]} />
        <meshStandardMaterial color="#F5F3EE" roughness={0.86} />
      </mesh>
      {/* East Wall Portal Lintel above Nok Sculpture Room Doorway (z: -6.4 to -10.0, y: 4.4 -> 6.8) */}
      <mesh position={[10.0, 5.6, -8.2]}>
        <boxGeometry args={[0.45, 2.4, 3.65]} />
        <meshStandardMaterial color="#F5F3EE" roughness={0.86} />
      </mesh>

      {/* Brushed Bronze Architectural Doorway Frame into Separate Nok Sculpture Room */}
      <mesh position={[10.0, 2.2, -6.4]}>
        <boxGeometry args={[0.54, 4.4, 0.12]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[10.0, 2.2, -10.0]}>
        <boxGeometry args={[0.54, 4.4, 0.12]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[10.0, 4.4, -8.2]}>
        <boxGeometry args={[0.54, 0.12, 3.72]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>

      {/* North Sanctuary Wall (z = -38.0, Ben Enwonwu 'Tutu' Centerpiece) */}
      <mesh position={[0, 3.4, -38.0]} receiveShadow>
        <boxGeometry args={[20.4, 6.8, 0.5]} />
        <meshStandardMaterial
          map={galleryWallTex.map}
          bumpMap={galleryWallTex.bumpMap}
          bumpScale={0.008}
          color="#EFECE4"
          roughness={0.84}
        />
      </mesh>

      {/* Subtle Architectural Flanking Light Reveals & Floor Wash for Tutu Centerpiece */}
      <mesh position={[0, 0.15, -37.71]}>
        <planeGeometry args={[10.4, 0.07]} />
        <meshStandardMaterial color="#FFF3D8" emissive="#FFE3B0" emissiveIntensity={1.3} />
      </mesh>
      <mesh position={[-4.2, 3.4, -37.73]}>
        <boxGeometry args={[0.04, 5.6, 0.04]} />
        <meshStandardMaterial color="#C49343" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[4.2, 3.4, -37.73]}>
        <boxGeometry args={[0.04, 5.6, 0.04]} />
        <meshStandardMaterial color="#C49343" metalness={0.75} roughness={0.32} />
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

      {/* Flanking White Plaster Ceiling Slabs around Central Skylight Clerestory */}
      <mesh position={[-6.5, 6.65, -22.0]}>
        <boxGeometry args={[7.2, 0.45, 32.4]} />
        <meshStandardMaterial color="#E6E3DC" roughness={0.9} />
      </mesh>
      <mesh position={[6.5, 6.65, -22.0]}>
        <boxGeometry args={[7.2, 0.45, 32.4]} />
        <meshStandardMaterial color="#E6E3DC" roughness={0.9} />
      </mesh>

      {/* Bright Daylight Skylight Diffuser Plane above Louver Baffles */}
      <mesh position={[0, 6.92, -22.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.2, 29.0]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFDF6"
          emissiveIntensity={1.65}
          roughness={0.5}
        />
      </mesh>

      {/* Instanced Architectural Ceiling Skylight Louvers */}
      <instancedMesh ref={bafflesRef} args={[undefined, undefined, BAFFLE_COUNT]}>
        <boxGeometry args={[6.2, 0.48, 0.22]} />
        <meshStandardMaterial color="#DDD9D0" roughness={0.85} />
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

      {/* Even Museum-Grade Skylight Fill Lights down the Center Axis */}
      <pointLight position={[0, 5.6, -13.0]} color="#FFF9F0" intensity={24} distance={24} decay={1.65} />
      <pointLight position={[0, 5.6, -23.0]} color="#FFF9F0" intensity={24} distance={24} decay={1.65} />
      <pointLight position={[0, 5.6, -33.0]} color="#FFF6E8" intensity={26} distance={24} decay={1.65} />

      {/* Two Serene Central Smoked-Iroko & Linen Viewing Benches (Clear of Camera Track) */}
      {[-18.0, -27.5].map((z) => (
        <group key={z} position={[0, 0.02, z]}>
          <mesh position={[0, 0.2, -1.15]} receiveShadow>
            <boxGeometry args={[0.78, 0.4, 0.26]} />
            <meshStandardMaterial color="#21242E" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.2, 1.15]} receiveShadow>
            <boxGeometry args={[0.78, 0.4, 0.26]} />
            <meshStandardMaterial color="#21242E" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.08, 3.2]} />
            <meshStandardMaterial color="#7C502E" roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.50, 0]}>
            <boxGeometry args={[0.84, 0.075, 3.04]} />
            <meshStandardMaterial color="#EAE4D9" roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
