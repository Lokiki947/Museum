import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { WAYPOINTS } from '../../data/waypoints';
import { useMuseumStore } from '../../store/useMuseumStore';
import { createBoardFormedConcreteTextures } from '../textures/concreteTexture';

interface NokHeadSculptureProps {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  variant?: 'hero' | 'companion-left' | 'companion-right';
  onSelect?: () => void;
  onHover?: (h: boolean) => void;
}

/**
 * Multi-part procedural 3D Nok Culture Terracotta Head (c. 500 BCE – 200 CE):
 * Elongated ovoid clay form, signature pierced triangular eye sockets with raised rims,
 * flaring nostrils, parted lips, tiered spherical coiffure buns, and beaded neck rings.
 */
function NokHeadSculpture({
  position,
  rotationY = -Math.PI / 2,
  scale = 1,
  variant = 'hero',
  onSelect,
  onHover,
}: NokHeadSculptureProps) {
  // Elongated Nok neck & torso profile via LatheGeometry
  const neckGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.22, 0.0),
      new THREE.Vector2(0.19, 0.09),
      new THREE.Vector2(0.14, 0.22),
      new THREE.Vector2(0.13, 0.36),
      new THREE.Vector2(0.16, 0.44),
      new THREE.Vector2(0.0, 0.46),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  // Signature Triangular Pierced Eye Aperture shape (ExtrudeGeometry)
  const eyeSocketGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.068, 0.018);
    s.lineTo(0.068, 0.018);
    s.lineTo(0.0, -0.058);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.025,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
  }, []);

  useEffect(() => {
    return () => {
      neckGeo.dispose();
      eyeSocketGeo.dispose();
    };
  }, [neckGeo, eyeSocketGeo]);

  const clayColor =
    variant === 'hero' ? '#B55533' : variant === 'companion-left' ? '#A44C2E' : '#C1623D';
  const darkCavity = '#240E08';
  const ridgeHighlight = '#CC6C46';

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      scale={scale}
      onClick={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        if (!onHover) return;
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Sculpted Fired Terracotta Neck & Bust Base */}
      <mesh geometry={neckGeo} castShadow receiveShadow>
        <meshStandardMaterial color={clayColor} roughness={0.82} metalness={0.04} />
      </mesh>

      {/* Stacked Ancient Beaded Terracotta Neck Rings */}
      {[0.14, 0.21, 0.28].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.158, 0.024, 10, 24]} />
          <meshStandardMaterial color={ridgeHighlight} roughness={0.78} />
        </mesh>
      ))}

      {/* Elongated Cylindrical-Ovoid Nok Terracotta Head */}
      <mesh position={[0, 0.68, 0]} scale={[0.88, 1.32, 0.92]} castShadow receiveShadow>
        <sphereGeometry args={[0.23, 28, 22]} />
        <meshStandardMaterial color={clayColor} roughness={0.8} metalness={0.04} />
      </mesh>

      {/* Tiered Spherical Nok Coiffure Buns & Pierced Topknot */}
      {[
        [0, 0.98, 0, 0.088],
        [-0.14, 0.93, 0.02, 0.072],
        [0.14, 0.93, 0.02, 0.072],
        [-0.18, 0.84, -0.05, 0.068],
        [0.18, 0.84, -0.05, 0.068],
        [0, 0.92, -0.14, 0.082],
      ].map(([bx, by, bz, br], idx) => (
        <group key={idx} position={[bx, by, bz]}>
          <mesh castShadow>
            <sphereGeometry args={[br, 16, 14]} />
            <meshStandardMaterial color={clayColor} roughness={0.82} />
          </mesh>
          {/* Pierced Hairpin Aperture */}
          <mesh position={[0, br * 0.6, br * 0.65]} rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[0.016, 0.016, 0.02, 10]} />
            <meshStandardMaterial color={darkCavity} roughness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Sculpted Sweeping Nok Arched Brow Ridges & Pierced Triangular Eyes (facing +Z in local frame) */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.082, 0.72, 0.175]}>
          {/* Raised Arched Eyebrow Ridge */}
          <mesh position={[0, 0.045, 0.012]} rotation={[0, 0, side * -0.14]}>
            <torusGeometry args={[0.062, 0.012, 8, 16, Math.PI * 0.82]} />
            <meshStandardMaterial color={ridgeHighlight} roughness={0.78} />
          </mesh>
          {/* Triangular Sculpted Eyelid Rim */}
          <mesh geometry={eyeSocketGeo} position={[0, 0.01, -0.004]}>
            <meshStandardMaterial color={ridgeHighlight} roughness={0.76} />
          </mesh>
          {/* Deep Pierced Triangular Cavity & Circular Pupil Aperture */}
          <mesh position={[0, -0.01, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.018, 0.026, 12]} />
            <meshStandardMaterial color={darkCavity} roughness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Broad Sculpted Nose Bridge & Pierced Nostrils */}
      <mesh position={[0, 0.62, 0.215]} rotation={[-0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.064, 0.125, 0.058]} />
        <meshStandardMaterial color={ridgeHighlight} roughness={0.8} />
      </mesh>
      {[-0.022, 0.022].map((nx) => (
        <mesh key={nx} position={[nx, 0.562, 0.236]}>
          <sphereGeometry args={[0.012, 10, 8]} />
          <meshStandardMaterial color={darkCavity} roughness={0.95} />
        </mesh>
      ))}

      {/* Sculpted Full Parted Terracotta Lips with Pierced Mouth Slot */}
      <mesh position={[0, 0.495, 0.196]} scale={[1.45, 0.55, 0.85]}>
        <sphereGeometry args={[0.046, 16, 12]} />
        <meshStandardMaterial color={ridgeHighlight} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.495, 0.232]}>
        <boxGeometry args={[0.072, 0.014, 0.02]} />
        <meshStandardMaterial color={darkCavity} roughness={0.95} />
      </mesh>

      {/* Sculpted Lateral Ears */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.205, 0.68, -0.01]} rotation={[0, 0, side * 0.15]}>
          <torusGeometry args={[0.042, 0.014, 8, 16]} />
          <meshStandardMaterial color={clayColor} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Separate Dedicated Architectural Sanctuary for Nok Culture Terracotta (2,000+ years old).
 * Connected off the East Gallery Hall via a bronze-framed portal at x = +10.0, z = -8.2.
 */
export function NokSculptureRoom() {
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);
  const activePainting = useMuseumStore((s) => s.activePainting);
  const [hovered, setHovered] = useState(false);

  const spotTargetRef = useRef<THREE.Object3D>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  const sanctuaryWall = useMemo(
    () => createBoardFormedConcreteTextures('#EAE2D4', { repeatX: 4, repeatY: 2, seed: 131 }),
    [],
  );
  const sanctuaryFloor = useMemo(
    () => createBoardFormedConcreteTextures('#CFC6B8', { repeatX: 4, repeatY: 4, seed: 149, paving: true }),
    [],
  );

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
    };
  }, [sanctuaryWall, sanctuaryFloor]);

  const handleSelectNokRoom = () => {
    const wp = WAYPOINTS.find((w) => w.id === 'painting-10');
    if (wp) jumpToScroll(wp.targetScroll, wp.hash);
  };

  const isActive = activePainting === 'painting-10';

  return (
    <group name="nok-sculpture-room">
      {/* Honed Limestone Sanctuary Floor (x: 10.0 -> 21.8, z: -3.2 -> -13.2) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[15.9, 0.025, -8.2]} receiveShadow>
        <planeGeometry args={[12.0, 10.2]} />
        <meshPhysicalMaterial
          map={sanctuaryFloor.map}
          bumpMap={sanctuaryFloor.bumpMap}
          bumpScale={0.008}
          roughness={0.28}
          metalness={0.06}
          clearcoat={0.32}
        />
      </mesh>

      {/* East End Sanctuary Wall (x = 21.8) */}
      <mesh position={[21.8, 3.0, -8.2]} receiveShadow>
        <boxGeometry args={[0.45, 6.0, 10.4]} />
        <meshStandardMaterial map={sanctuaryWall.map} roughness={0.86} />
      </mesh>
      {/* Subtle warm vertical light wash slot on East Sanctuary Wall */}
      <mesh position={[21.55, 0.14, -8.2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[6.4, 0.08]} />
        <meshStandardMaterial color="#FFF0D2" emissive="#FFE0A6" emissiveIntensity={1.4} />
      </mesh>

      {/* North Wall of Nok Room (z = -13.2) */}
      <mesh position={[15.9, 3.0, -13.2]} receiveShadow>
        <boxGeometry args={[12.0, 6.0, 0.45]} />
        <meshStandardMaterial map={sanctuaryWall.map} roughness={0.86} />
      </mesh>

      {/* South Wall of Nok Room (z = -3.2) */}
      <mesh position={[15.9, 3.0, -3.2]} receiveShadow>
        <boxGeometry args={[12.0, 6.0, 0.45]} />
        <meshStandardMaterial map={sanctuaryWall.map} roughness={0.86} />
      </mesh>

      {/* Ceiling Slab with Warm Recessed Circular Skylight Oculus */}
      <mesh position={[15.9, 5.9, -8.2]}>
        <boxGeometry args={[12.2, 0.35, 10.4]} />
        <meshStandardMaterial color="#E2D9CB" roughness={0.9} />
      </mesh>
      <mesh position={[16.8, 5.71, -8.2]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 32]} />
        <meshStandardMaterial color="#FFFDF7" emissive="#FFF0D4" emissiveIntensity={1.8} />
      </mesh>
      {/* Bronze Oculus Rim */}
      <mesh position={[16.8, 5.68, -8.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.055, 10, 40]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.3} />
      </mesh>

      {/* Dedicated Warm Museum Lighting inside Nok Sanctuary */}
      <object3D ref={spotTargetRef} position={[16.8, 1.72, -8.2]} />
      <spotLight
        ref={spotLightRef}
        position={[15.2, 5.4, -8.2]}
        color="#FFEAD0"
        intensity={isActive ? 42 : 30}
        distance={14}
        angle={0.52}
        penumbra={0.65}
        decay={1.5}
      />
      <pointLight position={[18.2, 4.6, -5.8]} color="#FFF3DF" intensity={18} distance={14} decay={1.6} />
      <pointLight position={[18.2, 4.6, -10.6]} color="#FFF3DF" intensity={18} distance={14} decay={1.6} />

      {/* HERO CENTERPIECE PEDESTAL: Elongated Nok Terracotta Head (x=16.8, z=-8.2) */}
      <group position={[16.8, 0.025, -8.2]}>
        {/* Shadow Plinth Reveal */}
        <mesh position={[0, 0.045, 0]}>
          <boxGeometry args={[1.04, 0.09, 1.04]} />
          <meshStandardMaterial color="#181A22" roughness={0.9} />
        </mesh>
        {/* Warm Travertine Museum Pedestal */}
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.14, 1.12, 1.14]} />
          <meshStandardMaterial color="#F3EFE7" roughness={0.55} />
        </mesh>
        {/* Brushed Bronze Crown Collar on Pedestal */}
        <mesh position={[0, 1.19, 0]}>
          <boxGeometry args={[1.18, 0.028, 1.18]} />
          <meshStandardMaterial color="#9E7B42" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Monumental Nok Terracotta Head */}
        <NokHeadSculpture
          position={[0, 1.20, 0]}
          rotationY={-Math.PI / 2}
          scale={1.18}
          variant="hero"
          onSelect={handleSelectNokRoom}
          onHover={setHovered}
        />
      </group>

      {/* COMPANION PEDESTAL 1 (North-East): Nok Terracotta Figure Study */}
      <group position={[18.9, 0.025, -5.8]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 1.12, 0.88]} />
          <meshStandardMaterial color="#F1EDE5" roughness={0.58} />
        </mesh>
        <NokHeadSculpture
          position={[0, 1.12, 0]}
          rotationY={-Math.PI * 0.68}
          scale={0.86}
          variant="companion-left"
          onSelect={handleSelectNokRoom}
          onHover={setHovered}
        />
      </group>

      {/* COMPANION PEDESTAL 2 (South-East): Nok Terracotta Head Fragment */}
      <group position={[18.9, 0.025, -10.6]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 1.12, 0.88]} />
          <meshStandardMaterial color="#F1EDE5" roughness={0.58} />
        </mesh>
        <NokHeadSculpture
          position={[0, 1.12, 0]}
          rotationY={-Math.PI * 0.34}
          scale={0.82}
          variant="companion-right"
          onSelect={handleSelectNokRoom}
          onHover={setHovered}
        />
      </group>

      {/* Subtle Brushed-Brass Floor Viewing Marker inside Nok Room */}
      <group
        position={[13.9, 0.03, -8.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleSelectNokRoom();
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
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}
