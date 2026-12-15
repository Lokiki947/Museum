import { useEffect, useMemo } from 'react';
import { createBoardFormedConcreteTextures } from '../textures/concreteTexture';

/**
 * Luminous Contemporary Museum Atrium & Reception Lobby (z: +10 to -6).
 * Features warm-white architectural plaster walls, travertine floor,
 * oak-slatted reception desk, sculptural museum bench, and bronze-trimmed
 * grand threshold framing the bright Main Gallery Hall.
 */
export function EntranceLobby() {
  const plasterWall = useMemo(
    () => createBoardFormedConcreteTextures('#ECE8E0', { repeatX: 4, repeatY: 2, seed: 55 }),
    [],
  );
  const concreteAccent = useMemo(
    () => createBoardFormedConcreteTextures('#D9D4CB', { repeatX: 3, repeatY: 2, seed: 63 }),
    [],
  );
  const travertineFloor = useMemo(
    () => createBoardFormedConcreteTextures('#D8D2C8', { repeatX: 6, repeatY: 6, seed: 71, paving: true }),
    [],
  );

  useEffect(() => {
    return () => {
      plasterWall.dispose();
      concreteAccent.dispose();
      travertineFloor.dispose();
    };
  }, [plasterWall, concreteAccent, travertineFloor]);

  return (
    <group name="entrance-lobby">
      {/* Honed Travertine Lobby Floor (bright, satin reflective) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.0]} receiveShadow>
        <planeGeometry args={[19.8, 16.2]} />
        <meshPhysicalMaterial
          map={travertineFloor.map}
          bumpMap={travertineFloor.bumpMap}
          bumpScale={0.01}
          roughness={0.28}
          metalness={0.06}
          clearcoat={0.35}
          clearcoatRoughness={0.24}
        />
      </mesh>

      {/* Compressed Entry Vestibule Ceiling (z: +10 to +6, h = 3.6m) */}
      <mesh position={[-4.5, 3.65, 8.0]}>
        <boxGeometry args={[5.4, 0.3, 4.0]} />
        <meshStandardMaterial color="#E2DDD4" roughness={0.85} />
      </mesh>
      {/* Warm Vestibule Linear Architectural Light */}
      <mesh position={[-4.5, 3.49, 7.8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 0.24]} />
        <meshStandardMaterial color="#FFF6E6" emissive="#FFE8C2" emissiveIntensity={2.0} />
      </mesh>

      {/* Main Double-Height Lobby Ceiling (y = 7.0m) */}
      <mesh position={[0, 7.1, 2.0]}>
        <boxGeometry args={[20.2, 0.4, 16.4]} />
        <meshStandardMaterial color="#E6E2DA" roughness={0.88} />
      </mesh>

      {/* Luminous Recessed Daylight Ceiling Coffers */}
      {[-3.2, 1.4, 5.4].map((z) => (
        <mesh key={z} position={[0, 6.88, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13.0, 0.72]} />
          <meshStandardMaterial color="#FFFDF8" emissive="#FFF4E0" emissiveIntensity={1.65} />
        </mesh>
      ))}

      {/* Bright Warm-White Lobby Ambient Illumination */}
      <pointLight position={[-1.0, 5.9, 2.0]} color="#FFF5E4" intensity={34} distance={22} decay={1.6} />
      <pointLight position={[3.2, 5.5, -2.5]} color="#FFF8EE" intensity={26} distance={18} decay={1.6} />

      {/* West Lobby Wall (x = -9.9) */}
      <mesh position={[-9.9, 3.55, 2.0]} receiveShadow>
        <boxGeometry args={[0.4, 7.1, 16.2]} />
        <meshStandardMaterial
          map={plasterWall.map}
          bumpMap={plasterWall.bumpMap}
          bumpScale={0.012}
          roughness={0.82}
        />
      </mesh>

      {/* East Lobby Wall (x = +9.9) */}
      <mesh position={[9.9, 3.55, 2.0]} receiveShadow>
        <boxGeometry args={[0.4, 7.1, 16.2]} />
        <meshStandardMaterial
          map={plasterWall.map}
          bumpMap={plasterWall.bumpMap}
          bumpScale={0.012}
          roughness={0.82}
        />
      </mesh>

      {/* Architectural Dark Baseboard Reveal along Lobby Walls */}
      <mesh position={[-9.68, 0.08, 2.0]}>
        <boxGeometry args={[0.04, 0.14, 16.0]} />
        <meshStandardMaterial color="#1A1C26" roughness={0.85} />
      </mesh>
      <mesh position={[9.68, 0.08, 2.0]}>
        <boxGeometry args={[0.04, 0.14, 16.0]} />
        <meshStandardMaterial color="#1A1C26" roughness={0.85} />
      </mesh>

      {/* South Interior Wall framing the Glass Portal (z = +10.0) */}
      <mesh position={[-8.3, 3.55, 9.95]}>
        <boxGeometry args={[3.2, 7.1, 0.35]} />
        <meshStandardMaterial map={plasterWall.map} roughness={0.84} />
      </mesh>
      <mesh position={[-4.5, 5.35, 9.95]}>
        <boxGeometry args={[4.6, 3.5, 0.35]} />
        <meshStandardMaterial map={plasterWall.map} roughness={0.84} />
      </mesh>

      {/* North Dividing Wall between Lobby & Main Gallery Hall (z = -6.0, 6.4m wide grand portal) */}
      <mesh position={[-6.8, 3.55, -6.0]} receiveShadow>
        <boxGeometry args={[6.4, 7.1, 0.55]} />
        <meshStandardMaterial
          map={concreteAccent.map}
          bumpMap={concreteAccent.bumpMap}
          bumpScale={0.016}
          roughness={0.84}
        />
      </mesh>
      <mesh position={[6.4, 3.55, -6.0]} receiveShadow>
        <boxGeometry args={[7.2, 7.1, 0.55]} />
        <meshStandardMaterial
          map={concreteAccent.map}
          bumpMap={concreteAccent.bumpMap}
          bumpScale={0.016}
          roughness={0.84}
        />
      </mesh>
      {/* Portal Lintel above opening (y: 4.8 -> 7.1) */}
      <mesh position={[-0.4, 5.95, -6.0]}>
        <boxGeometry args={[6.4, 2.3, 0.55]} />
        <meshStandardMaterial map={concreteAccent.map} roughness={0.84} />
      </mesh>

      {/* Brushed Bronze Architectural Portal Trim framing the Gallery Hall Entrance */}
      <mesh position={[-3.6, 2.4, -5.7]}>
        <boxGeometry args={[0.12, 4.8, 0.62]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[2.8, 2.4, -5.7]}>
        <boxGeometry args={[0.12, 4.8, 0.62]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[-0.4, 4.8, -5.7]}>
        <boxGeometry args={[6.52, 0.12, 0.62]} />
        <meshStandardMaterial color="#8F6E3E" metalness={0.78} roughness={0.3} />
      </mesh>

      {/* Travertine & Smoked-Oak Monolithic Reception Desk (East side of Lobby) */}
      <group position={[5.6, 0.02, 1.8]}>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 1.04, 4.6]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.62} />
        </mesh>
        {/* Warm Nigerian Iroko wood vertical slat front accent */}
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} position={[-0.59, 0.54, -2.0 + i * 0.31]}>
            <boxGeometry args={[0.04, 0.94, 0.09]} />
            <meshStandardMaterial color="#8C5932" roughness={0.48} />
          </mesh>
        ))}
        {/* Top brushed-oak counter inset */}
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[1.22, 0.055, 4.68]} />
          <meshStandardMaterial color="#7C4E2B" roughness={0.44} />
        </mesh>
        {/* Warm recessed base kick light */}
        <mesh position={[-0.59, 0.08, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[4.3, 0.06]} />
          <meshStandardMaterial color="#FFF0D4" emissive="#FFE0A8" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Sculptural Smoked-Oak & Ivory Linen Museum Bench in Lobby */}
      <group position={[2.2, 0.02, -2.6]} rotation={[0, 0.06, 0]}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 0.09, 0.82]} />
          <meshStandardMaterial color="#7D5231" roughness={0.46} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.51, 0]}>
          <boxGeometry args={[2.9, 0.07, 0.74]} />
          <meshStandardMaterial color="#EAE4D8" roughness={0.85} />
        </mesh>
        <mesh position={[-1.32, 0.22, 0]} castShadow>
          <boxGeometry args={[0.12, 0.44, 0.72]} />
          <meshStandardMaterial color="#232530" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[1.32, 0.22, 0]} castShadow>
          <boxGeometry args={[0.12, 0.44, 0.72]} />
          <meshStandardMaterial color="#232530" metalness={0.6} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
