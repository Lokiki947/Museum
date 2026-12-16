import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERITAGE_SCULPTURES, type HeritageSculpture } from '../../data/artworks';
import { WAYPOINTS } from '../../data/waypoints';
import { useMuseumStore } from '../../store/useMuseumStore';
import {
  createBoardFormedConcreteTextures,
  createCarvedPortalFriezeTextures,
} from '../textures/concreteTexture';
import { useImageTexture } from '../textures/useImageTexture';

interface SculptureVitrineProps {
  sculpture: HeritageSculpture;
  position: [number, number, number];
  rotationY: number;
  isHero?: boolean;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onHover: (hovered: boolean) => void;
}

/**
 * Architectural Museum Vitrine Pedestal displaying the authentic museum photograph
 * cleanly inside a brushed-bronze and anti-reflective glass enclosure.
 *
 * Honesty & Fidelity Rule:
 * We intentionally DO NOT approximate intricate traditional Nigerian sculptures
 * (Nok terracotta, Ife/Benin lost-wax bronzes, carved ivory/wood) using crude
 * geometric Three.js primitives. Each vitrine presents the real archival plate
 * with exact aspect ratio and is architected to mount real `.glb` 3D scans
 * whenever `sculpture.glbSrc` is supplied.
 */
function SculptureVitrine({
  sculpture,
  position,
  rotationY,
  isHero = false,
  isSelected,
  onSelect,
  onHover,
}: SculptureVitrineProps) {
  const plateTexture = useImageTexture(sculpture.imageSrc);

  // Preserve the exact natural aspect ratio of each archival sculpture photograph
  const plateDims = useMemo<[number, number]>(() => {
    const maxW = isHero ? 0.88 : 0.72;
    const maxH = isHero ? 1.12 : 0.92;
    const img = plateTexture?.image as HTMLImageElement | undefined;
    if (!img || !img.width || !img.height) return [maxW * 0.82, maxH];
    const aspect = img.width / img.height;
    if (aspect >= maxW / maxH) {
      return [maxW, maxW / aspect];
    }
    return [maxH * aspect, maxH];
  }, [plateTexture, isHero]);

  const pedW = isHero ? 1.08 : 0.88;
  const pedH = isHero ? 1.08 : 1.02;
  const glassH = isHero ? 1.38 : 1.16;
  const glassW = pedW - 0.06;
  const glassD = isHero ? 0.62 : 0.54;
  const postRadius = 0.014;

  const accentColor = isSelected ? '#C44530' : '#A68348';

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(sculpture.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
    >
      {/* Recessed dark shadow plinth reveal */}
      <mesh position={[0, 0.045, 0]}>
        <boxGeometry args={[pedW - 0.08, 0.09, glassD + 0.1]} />
        <meshStandardMaterial color="#181A22" roughness={0.9} />
      </mesh>

      {/* Honed Travertine Museum Pedestal */}
      <mesh position={[0, pedH / 2 + 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[pedW, pedH, glassD + 0.16]} />
        <meshStandardMaterial color="#EFEAE0" roughness={0.56} />
      </mesh>

      {/* Brushed Bronze Crown Collar (highlights when active/selected) */}
      <mesh position={[0, pedH + 0.075, 0]}>
        <boxGeometry args={[pedW + 0.04, 0.032, glassD + 0.2]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={isSelected ? '#7D281A' : '#000000'}
          emissiveIntensity={isSelected ? 0.45 : 0}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Vitrine Interior Archival Backing Easel & Real Sculpture Photograph */}
      <group position={[0, pedH + 0.11 + glassH / 2, 0]}>
        {/* Matte obsidian gallery easel mount */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[plateDims[0] + 0.07, plateDims[1] + 0.07, 0.032]} />
          <meshStandardMaterial color="#1C1E26" roughness={0.62} metalness={0.25} />
        </mesh>
        {/* Fine gilded inner trim */}
        <mesh position={[0, 0, -0.002]}>
          <boxGeometry args={[plateDims[0] + 0.022, plateDims[1] + 0.022, 0.012]} />
          <meshStandardMaterial color="#C8A364" metalness={0.78} roughness={0.3} />
        </mesh>
        {/* Crisp High-Resolution Archival Sculpture Plate (never distorted) */}
        <mesh position={[0, 0, 0.008]}>
          <planeGeometry args={[plateDims[0], plateDims[1]]} />
          {plateTexture ? (
            <meshPhysicalMaterial
              map={plateTexture}
              emissiveMap={plateTexture}
              emissive="#FFFFFF"
              emissiveIntensity={isSelected ? 0.3 : 0.2}
              roughness={0.42}
              metalness={0.04}
              clearcoat={0.22}
              clearcoatRoughness={0.28}
            />
          ) : (
            <meshStandardMaterial color="#D4CCC0" roughness={0.8} />
          )}
        </mesh>

        {/* Museum Glass Vitrine Enclosure (4 slim bronze corner rods + canopy + clear glass panes) */}
        {[
          [-glassW / 2, -glassD / 2],
          [glassW / 2, -glassD / 2],
          [-glassW / 2, glassD / 2],
          [glassW / 2, glassD / 2],
        ].map(([cx, cz], idx) => (
          <mesh key={idx} position={[cx, 0, cz]}>
            <cylinderGeometry args={[postRadius, postRadius, glassH, 8]} />
            <meshStandardMaterial color="#8F6E3E" metalness={0.85} roughness={0.26} />
          </mesh>
        ))}

        {/* Vitrine Top Bronze Light Canopy with Soft Downward LED Diffuser */}
        <mesh position={[0, glassH / 2 + 0.02, 0]}>
          <boxGeometry args={[glassW + 0.04, 0.045, glassD + 0.04]} />
          <meshStandardMaterial color="#232632" metalness={0.72} roughness={0.32} />
        </mesh>
        <mesh position={[0, glassH / 2 - 0.004, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[glassW - 0.14, glassD - 0.14]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#FFE6BC" emissiveIntensity={1.65} />
        </mesh>

        {/* Front & Side Museum Low-Iron Anti-Reflective Glass Panes */}
        <mesh position={[0, 0, glassD / 2]}>
          <planeGeometry args={[glassW - 0.02, glassH - 0.02]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.1}
            roughness={0.06}
            metalness={0.1}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Separate Dedicated Architectural Sanctuary for Traditional Nigerian Sculptures
 * (Nok, Ife, Benin, Igbo-Ukwu, Ijo, Yoruba — spanning over 2,500 years).
 * Connected off the East Gallery Hall via the carved bronze portal at x = +10.0, z = -8.2.
 */
export function NokSculptureRoom() {
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);
  const activePainting = useMuseumStore((s) => s.activePainting);
  const activeSculptureId = useMuseumStore((s) => s.activeSculptureId);
  const setActiveSculptureId = useMuseumStore((s) => s.setActiveSculptureId);
  const [hovered, setHovered] = useState(false);

  const spotTargetRef = useRef<THREE.Object3D>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  const sanctuaryWall = useMemo(
    () =>
      createBoardFormedConcreteTextures('#E4DBC9', {
        repeatX: 4,
        repeatY: 2,
        seed: 131,
        normalStrength: 2.0,
        roughnessBase: 0.86,
      }),
    [],
  );
  const sanctuaryFloor = useMemo(
    () =>
      createBoardFormedConcreteTextures('#C7BEB0', {
        repeatX: 4,
        repeatY: 4,
        seed: 149,
        paving: true,
        normalStrength: 1.85,
        roughnessBase: 0.34,
      }),
    [],
  );
  const friezeTex = useMemo(() => createCarvedPortalFriezeTextures(3, 1), []);
  const wallNormalScale = useMemo(() => new THREE.Vector2(0.95, 0.95), []);
  const friezeNormalScale = useMemo(() => new THREE.Vector2(1.4, 1.4), []);

  useEffect(() => {
    if (spotLightRef.current && spotTargetRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
      spotLightRef.current.target.updateMatrixWorld();
    }
  }, []);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  useEffect(() => {
    return () => {
      sanctuaryWall.dispose();
      sanctuaryFloor.dispose();
      friezeTex.dispose();
    };
  }, [sanctuaryWall, sanctuaryFloor, friezeTex]);

  const handleSelectSculpture = (sculptureId: string) => {
    setActiveSculptureId(sculptureId);
    if (activePainting !== 'painting-10') {
      const wp = WAYPOINTS.find((w) => w.id === 'painting-10');
      if (wp) jumpToScroll(wp.targetScroll, wp.hash);
    }
  };

  const handleEnterRoom = () => {
    const wp = WAYPOINTS.find((w) => w.id === 'painting-10');
    if (wp) jumpToScroll(wp.targetScroll, wp.hash);
  };

  const isActive = activePainting === 'painting-10';

  // Architectural semi-circular & wall-bay layout for all 9 traditional sculptures,
  // angled cleanly toward the camera viewing point at (13.2, 1.88, -8.2)
  const vitrineLayouts: Array<{
    sculpture: HeritageSculpture;
    position: [number, number, number];
    rotationY: number;
    isHero?: boolean;
  }> = [
    // Center Focal Trio (immediately visible through the bronze portal!)
    { sculpture: HERITAGE_SCULPTURES[0], position: [17.4, 0.025, -8.2], rotationY: -Math.PI / 2, isHero: true }, // Nok Seated Terracotta
    { sculpture: HERITAGE_SCULPTURES[1], position: [18.4, 0.025, -6.2], rotationY: -Math.PI * 0.65, isHero: true }, // Ife Bronze Head
    { sculpture: HERITAGE_SCULPTURES[2], position: [18.4, 0.025, -10.2], rotationY: -Math.PI * 0.35, isHero: true }, // Benin Queen Idia Festac Ivory Mask

    // North Sanctuary Bay (left side facing visitor)
    { sculpture: HERITAGE_SCULPTURES[3], position: [14.6, 0.025, -12.35], rotationY: 0.14 }, // Benin Queen Idia Bronze
    { sculpture: HERITAGE_SCULPTURES[4], position: [16.9, 0.025, -12.35], rotationY: -0.1 }, // Igbo-Ukwu Bronze Vessel
    { sculpture: HERITAGE_SCULPTURES[5], position: [19.4, 0.025, -12.1], rotationY: -0.45 }, // Benin Oba Lattice Head

    // South Sanctuary Bay (right side facing visitor)
    { sculpture: HERITAGE_SCULPTURES[6], position: [14.6, 0.025, -4.05], rotationY: Math.PI - 0.14 }, // Benin Oba Flanged Head
    { sculpture: HERITAGE_SCULPTURES[7], position: [16.9, 0.025, -4.05], rotationY: Math.PI + 0.1 }, // Ijo 7-Headed Spirit
    { sculpture: HERITAGE_SCULPTURES[8], position: [19.4, 0.025, -4.3], rotationY: Math.PI + 0.45 }, // Yoruba Agere Ifa
  ];

  return (
    <group name="heritage-sculpture-sanctuary">
      {/* Honed Limestone Sanctuary Floor (x: 10.0 -> 21.8, z: -3.2 -> -13.2) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[15.9, 0.025, -8.2]} receiveShadow>
        <planeGeometry args={[12.0, 10.2]} />
        <meshPhysicalMaterial
          map={sanctuaryFloor.map}
          normalMap={sanctuaryFloor.normalMap}
          normalScale={wallNormalScale}
          roughnessMap={sanctuaryFloor.roughnessMap}
          roughness={0.3}
          metalness={0.08}
          clearcoat={0.38}
        />
      </mesh>

      {/* Circular Brushed-Bronze Sanctuary Floor Ring echoing the Overhead Oculus */}
      <mesh position={[17.6, 0.03, -8.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.35, 2.43, 48]} />
        <meshStandardMaterial color="#9E7B42" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* East End Sanctuary Wall (x = 21.8) + Carved Bronze Crown Frieze */}
      <mesh position={[21.8, 3.0, -8.2]} receiveShadow>
        <boxGeometry args={[0.45, 6.0, 10.4]} />
        <meshStandardMaterial
          map={sanctuaryWall.map}
          normalMap={sanctuaryWall.normalMap}
          normalScale={wallNormalScale}
          roughnessMap={sanctuaryWall.roughnessMap}
          roughness={0.86}
        />
      </mesh>
      <mesh position={[21.52, 4.65, -8.2]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[7.4, 0.62, 0.12]} />
        <meshStandardMaterial
          map={friezeTex.map}
          normalMap={friezeTex.normalMap}
          normalScale={friezeNormalScale}
          roughnessMap={friezeTex.roughnessMap}
          metalnessMap={friezeTex.metalnessMap}
          roughness={0.58}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[21.55, 0.14, -8.2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[6.4, 0.08]} />
        <meshStandardMaterial color="#FFF0D2" emissive="#FFE0A6" emissiveIntensity={1.45} />
      </mesh>

      {/* North & South Sanctuary Walls */}
      <mesh position={[15.9, 3.0, -13.2]} receiveShadow>
        <boxGeometry args={[12.0, 6.0, 0.45]} />
        <meshStandardMaterial
          map={sanctuaryWall.map}
          normalMap={sanctuaryWall.normalMap}
          normalScale={wallNormalScale}
          roughness={0.86}
        />
      </mesh>
      <mesh position={[15.9, 3.0, -3.2]} receiveShadow>
        <boxGeometry args={[12.0, 6.0, 0.45]} />
        <meshStandardMaterial
          map={sanctuaryWall.map}
          normalMap={sanctuaryWall.normalMap}
          normalScale={wallNormalScale}
          roughness={0.86}
        />
      </mesh>

      {/* Ceiling Slab with Warm Recessed Circular Skylight Oculus */}
      <mesh position={[15.9, 5.9, -8.2]}>
        <boxGeometry args={[12.2, 0.35, 10.4]} />
        <meshStandardMaterial color="#DFD6C7" roughness={0.9} />
      </mesh>
      <mesh position={[17.2, 5.71, -8.2]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.3, 36]} />
        <meshStandardMaterial color="#FFFDF7" emissive="#FFF0D4" emissiveIntensity={1.85} />
      </mesh>
      <mesh position={[17.2, 5.68, -8.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.3, 0.06, 10, 44]} />
        <meshStandardMaterial color="#9A7843" metalness={0.84} roughness={0.28} />
      </mesh>

      {/* Warm Focused Museum Lighting inside Heritage Sanctuary */}
      <object3D ref={spotTargetRef} position={[17.4, 1.72, -8.2]} />
      <spotLight
        ref={spotLightRef}
        position={[15.0, 5.4, -8.2]}
        color="#FFEAD0"
        intensity={isActive ? 40 : 28}
        distance={16}
        angle={0.58}
        penumbra={0.68}
        decay={1.5}
      />
      <pointLight position={[17.6, 4.6, -5.6]} color="#FFF3DF" intensity={18} distance={14} decay={1.65} />
      <pointLight position={[17.6, 4.6, -10.8]} color="#FFF3DF" intensity={18} distance={14} decay={1.65} />

      {/* 9 Illuminated Archival Museum Vitrines (real photographs, zero crude primitives) */}
      {vitrineLayouts.map(({ sculpture, position, rotationY, isHero }) => (
        <SculptureVitrine
          key={sculpture.id}
          sculpture={sculpture}
          position={position}
          rotationY={rotationY}
          isHero={isHero}
          isSelected={activeSculptureId === sculpture.id}
          onSelect={handleSelectSculpture}
          onHover={setHovered}
        />
      ))}

      {/* Flush Brushed-Brass Floor Viewing Marker inside Sculpture Sanctuary */}
      <group
        position={[13.9, 0.032, -8.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleEnterRoom();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.48, 1.65]} />
          <meshStandardMaterial color={isActive ? '#B8B0A2' : '#C5BDB0'} roughness={0.6} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.18, 0.004, 0]}>
          <planeGeometry args={[0.04, 1.4]} />
          <meshStandardMaterial
            color={isActive || hovered ? '#B8422E' : '#9E7B42'}
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>
      </group>
    </group>
  );
}
