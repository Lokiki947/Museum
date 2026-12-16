import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  createBoardFormedConcreteTextures,
  createCarvedPortalFriezeTextures,
} from '../textures/concreteTexture';
import { useImageTexture } from '../textures/useImageTexture';

/**
 * Photorealistic Contemporary Museum Atrium & Reception Lobby (z: +10 to -6):
 * - Honed travertine stone floor & warm limestone plaster with Sobel tangent-space normal maps
 * - Minimal monochrome Nigerian street-art murals recessed softly into West & East atrium niches
 * - Monumental carved limestone & gilded bronze portal threshold (1.15m deep stepped jambs + carved frieze)
 *   framing the sightline into the Main Gallery Hall
 */
export function EntranceLobby() {
  const plasterWall = useMemo(
    () =>
      createBoardFormedConcreteTextures('#EAE4DA', {
        repeatX: 4,
        repeatY: 2,
        seed: 55,
        normalStrength: 1.85,
        roughnessBase: 0.85,
      }),
    [],
  );
  const concreteAccent = useMemo(
    () =>
      createBoardFormedConcreteTextures('#D5CEC3', {
        repeatX: 3,
        repeatY: 2,
        seed: 63,
        normalStrength: 2.35,
        roughnessBase: 0.82,
      }),
    [],
  );
  const travertineFloor = useMemo(
    () =>
      createBoardFormedConcreteTextures('#D2CBBF', {
        repeatX: 6,
        repeatY: 6,
        seed: 71,
        paving: true,
        normalStrength: 1.75,
        roughnessBase: 0.32,
      }),
    [],
  );
  const portalFrieze = useMemo(() => createCarvedPortalFriezeTextures(4, 1), []);

  // Minimal interior Nigerian street-art wall pieces (restrained monochrome charcoal & stencil)
  const minimalRedDropMural = useImageTexture('/assets/aistudio/image_ab4e9c32.png');
  const minimalStencilMural = useImageTexture('/assets/aistudio/image_71645d3a.png');

  const normalVec = useMemo(() => new THREE.Vector2(1.0, 1.0), []);
  const subtleNormalVec = useMemo(() => new THREE.Vector2(0.55, 0.55), []);
  const friezeNormalVec = useMemo(() => new THREE.Vector2(1.6, 1.6), []);

  useEffect(() => {
    return () => {
      plasterWall.dispose();
      concreteAccent.dispose();
      travertineFloor.dispose();
      portalFrieze.dispose();
    };
  }, [plasterWall, concreteAccent, travertineFloor, portalFrieze]);

  return (
    <group name="entrance-lobby">
      {/* Honed Travertine Lobby Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.0]} receiveShadow>
        <planeGeometry args={[19.8, 16.2]} />
        <meshPhysicalMaterial
          map={travertineFloor.map}
          normalMap={travertineFloor.normalMap}
          normalScale={subtleNormalVec}
          roughnessMap={travertineFloor.roughnessMap}
          roughness={0.34}
          metalness={0.08}
          clearcoat={0.42}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Compressed Entry Vestibule Ceiling (z: +10 to +6, h = 3.6m) */}
      <mesh position={[-4.5, 3.65, 8.0]}>
        <boxGeometry args={[5.4, 0.3, 4.0]} />
        <meshStandardMaterial color="#DFD9CE" roughness={0.86} />
      </mesh>
      <mesh position={[-4.5, 3.49, 7.8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 0.24]} />
        <meshStandardMaterial color="#FFF6E6" emissive="#FFE8C2" emissiveIntensity={2.0} />
      </mesh>

      {/* Main Double-Height Lobby Ceiling (y = 7.0m) */}
      <mesh position={[0, 7.1, 2.0]}>
        <boxGeometry args={[20.2, 0.4, 16.4]} />
        <meshStandardMaterial color="#E2DDD4" roughness={0.88} />
      </mesh>

      {/* Luminous Recessed Daylight Ceiling Coffers */}
      {[-3.2, 1.4, 5.4].map((z) => (
        <mesh key={z} position={[0, 6.88, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13.0, 0.68]} />
          <meshStandardMaterial color="#FFFDF8" emissive="#FFF2DC" emissiveIntensity={1.55} />
        </mesh>
      ))}

      {/* Sculptural Warm-White Lobby Illumination */}
      <pointLight position={[-1.2, 5.8, 2.2]} color="#FFF2DC" intensity={30} distance={22} decay={1.65} />
      <pointLight position={[2.8, 5.4, -2.8]} color="#FFEBD0" intensity={24} distance={18} decay={1.65} />

      {/* West Lobby Wall (x = -9.9) + Minimal Monochrome Nigerian Portrait Mural (recessed whisper) */}
      <mesh position={[-9.9, 3.55, 2.0]} receiveShadow>
        <boxGeometry args={[0.4, 7.1, 16.2]} />
        <meshStandardMaterial
          map={plasterWall.map}
          normalMap={plasterWall.normalMap}
          normalScale={normalVec}
          roughnessMap={plasterWall.roughnessMap}
          roughness={0.85}
        />
      </mesh>
      {minimalRedDropMural && (
        <group position={[-9.68, 2.85, 0.8]} rotation={[0, Math.PI / 2, 0]}>
          {/* Minimal recessed bronze shadow strip framing the mural subtly */}
          <mesh position={[0, 0, -0.008]}>
            <planeGeometry args={[4.48, 3.24]} />
            <meshStandardMaterial color="#C8BFA8" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.004]} receiveShadow>
            <planeGeometry args={[4.36, 3.12]} />
            <meshStandardMaterial
              map={minimalRedDropMural}
              normalMap={plasterWall.normalMap}
              normalScale={subtleNormalVec}
              roughness={0.88}
              transparent
              opacity={0.92}
            />
          </mesh>
        </group>
      )}

      {/* East Lobby Wall (x = +9.9) + Subtle Minimal Nigerian Graphic Stencil Wall Feature */}
      <mesh position={[9.9, 3.55, 2.0]} receiveShadow>
        <boxGeometry args={[0.4, 7.1, 16.2]} />
        <meshStandardMaterial
          map={plasterWall.map}
          normalMap={plasterWall.normalMap}
          normalScale={normalVec}
          roughnessMap={plasterWall.roughnessMap}
          roughness={0.85}
        />
      </mesh>
      {minimalStencilMural && (
        <group position={[9.68, 3.05, 1.8]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh position={[0, 0, 0.004]} receiveShadow>
            <planeGeometry args={[4.1, 2.55]} />
            <meshStandardMaterial
              map={minimalStencilMural}
              normalMap={plasterWall.normalMap}
              normalScale={subtleNormalVec}
              roughness={0.9}
              transparent
              opacity={0.84}
            />
          </mesh>
        </group>
      )}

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
        <meshStandardMaterial map={plasterWall.map} normalMap={plasterWall.normalMap} roughness={0.85} />
      </mesh>
      <mesh position={[-4.5, 5.35, 9.95]}>
        <boxGeometry args={[4.6, 3.5, 0.35]} />
        <meshStandardMaterial map={plasterWall.map} normalMap={plasterWall.normalMap} roughness={0.85} />
      </mesh>

      {/* MONUMENTAL CARVED STONE & GILDED BRONZE PORTAL INTO MAIN GALLERY HALL (z = -6.0) */}
      <group name="grand-gallery-portal">
        {/* Thick 1.1m architectural limestone dividing walls */}
        <mesh position={[-6.8, 3.55, -6.0]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 7.1, 1.05]} />
          <meshStandardMaterial
            map={concreteAccent.map}
            normalMap={concreteAccent.normalMap}
            normalScale={normalVec}
            roughnessMap={concreteAccent.roughnessMap}
            roughness={0.84}
          />
        </mesh>
        <mesh position={[6.4, 3.55, -6.0]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 7.1, 1.05]} />
          <meshStandardMaterial
            map={concreteAccent.map}
            normalMap={concreteAccent.normalMap}
            normalScale={normalVec}
            roughnessMap={concreteAccent.roughnessMap}
            roughness={0.84}
          />
        </mesh>
        {/* Monumental Portal Lintel above opening (y: 4.8 -> 7.1) */}
        <mesh position={[-0.4, 5.95, -6.0]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 2.3, 1.05]} />
          <meshStandardMaterial
            map={concreteAccent.map}
            normalMap={concreteAccent.normalMap}
            normalScale={normalVec}
            roughness={0.84}
          />
        </mesh>

        {/* Carved Sandstone & Gilded Bronze Relief Frieze Band spanning above the Grand Portal */}
        <mesh position={[-0.4, 5.38, -5.44]} castShadow receiveShadow>
          <boxGeometry args={[7.6, 0.88, 0.14]} />
          <meshStandardMaterial
            map={portalFrieze.map}
            normalMap={portalFrieze.normalMap}
            normalScale={friezeNormalVec}
            roughnessMap={portalFrieze.roughnessMap}
            metalnessMap={portalFrieze.metalnessMap}
            roughness={0.62}
            metalness={0.78}
          />
        </mesh>
        {/* Stepped Architectural Cornice Cap above Frieze */}
        <mesh position={[-0.4, 5.88, -5.36]} castShadow>
          <boxGeometry args={[8.1, 0.18, 0.34]} />
          <meshStandardMaterial color="#8F6E3E" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Deep Stepped Limestone & Brushed Bronze Portal Jambs framing the Gallery Sightline */}
        <mesh position={[-3.6, 2.4, -6.0]} castShadow>
          <boxGeometry args={[0.24, 4.82, 1.18]} />
          <meshStandardMaterial color="#8E6C3B" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[2.8, 2.4, -6.0]} castShadow>
          <boxGeometry args={[0.24, 4.82, 1.18]} />
          <meshStandardMaterial color="#8E6C3B" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[-0.4, 4.82, -6.0]} castShadow>
          <boxGeometry args={[6.68, 0.22, 1.18]} />
          <meshStandardMaterial color="#8E6C3B" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Subtle Inner Gilded Shadow Trim catching Lobby Light */}
        <mesh position={[-3.46, 2.4, -5.42]}>
          <boxGeometry args={[0.05, 4.74, 0.08]} />
          <meshStandardMaterial color="#D4AF6A" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[2.66, 2.4, -5.42]}>
          <boxGeometry args={[0.05, 4.74, 0.08]} />
          <meshStandardMaterial color="#D4AF6A" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[-0.4, 4.71, -5.42]}>
          <boxGeometry args={[6.2, 0.05, 0.08]} />
          <meshStandardMaterial color="#D4AF6A" metalness={0.88} roughness={0.22} />
        </mesh>
      </group>

      {/* Travertine & Smoked-Iroko Monolithic Reception Desk (East side of Lobby) */}
      <group position={[5.6, 0.02, 1.8]}>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 1.04, 4.6]} />
          <meshStandardMaterial color="#EFEBE3" roughness={0.58} />
        </mesh>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} position={[-0.59, 0.54, -2.0 + i * 0.31]}>
            <boxGeometry args={[0.04, 0.94, 0.09]} />
            <meshStandardMaterial color="#8C5932" roughness={0.46} />
          </mesh>
        ))}
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[1.22, 0.055, 4.68]} />
          <meshStandardMaterial color="#7C4E2B" roughness={0.42} />
        </mesh>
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
          <meshStandardMaterial color="#232530" metalness={0.62} roughness={0.34} />
        </mesh>
        <mesh position={[1.32, 0.22, 0]} castShadow>
          <boxGeometry args={[0.12, 0.44, 0.72]} />
          <meshStandardMaterial color="#232530" metalness={0.62} roughness={0.34} />
        </mesh>
      </group>
    </group>
  );
}
