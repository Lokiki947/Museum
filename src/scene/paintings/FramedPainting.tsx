import { useEffect, useMemo, useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Artwork, FrameFinish } from '../../data/artworks';
import { WAYPOINTS } from '../../data/waypoints';
import { useMuseumStore } from '../../store/useMuseumStore';
import { usePaintingTextures } from '../textures/paintingTextures';

interface FramedPaintingProps {
  artwork: Artwork;
}

const FRAME_MATERIALS: Record<
  FrameFinish,
  { outer: string; innerLip: string; metalness: number; roughness: number }
> = {
  walnut: { outer: '#4A2E1B', innerLip: '#C8A36A', metalness: 0.14, roughness: 0.44 },
  brass: { outer: '#9E7B42', innerLip: '#E5C88B', metalness: 0.78, roughness: 0.28 },
  obsidian: { outer: '#181A24', innerLip: '#D6CEBF', metalness: 0.42, roughness: 0.36 },
  bronze: { outer: '#6B4226', innerLip: '#BFA06D', metalness: 0.64, roughness: 0.34 },
};

/**
 * Photorealistic Museum Artwork Installation supporting West (+X), North (+Z), and East (-X) walls.
 * Features multi-bevel museum frame, crisp gallery float mat, luminous color-true canvas,
 * aimed track spotlight + dual fixture head, wall label plaque, and inlaid brass floor marker.
 */
export function FramedPainting({ artwork }: FramedPaintingProps) {
  const { gl } = useThree();
  const activePainting = useMuseumStore((s) => s.activePainting);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const [hovered, setHovered] = useState(false);
  const spotTargetRef = useRef<THREE.Object3D>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  const maxAnisotropy = useMemo(() => Math.min(8, gl.capabilities.getMaxAnisotropy()), [gl]);
  const textures = usePaintingTextures(artwork, maxAnisotropy);

  const [width, height] = artwork.worldSize;
  const [wx, wy, wz] = artwork.wallPosition;
  const [sx, sy, sz] = artwork.spotPosition;
  const [fx, fz] = artwork.floorMarkerPos;

  const isActive = activePainting === artwork.id;
  const isMetallicRelief = artwork.proceduralPreset === 'bruce-onobrakpeya';
  const frameSpec = FRAME_MATERIALS[artwork.frameFinish];

  // Bind SpotLight target squarely to canvas center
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

  const handleJump = () => {
    const wp = WAYPOINTS.find((w) => w.id === artwork.waypointId);
    if (wp) {
      jumpToScroll(wp.targetScroll, wp.hash);
    }
  };

  const frameThickness = 0.068;
  const frameDepth = 0.095;
  const matGap = 0.042;
  const outerW = width + (frameThickness + matGap) * 2;
  const outerH = height + (frameThickness + matGap) * 2;

  // Compute track fixture aim angle based on wall side
  const fixtureRot: [number, number, number] =
    artwork.wallSide === 'west'
      ? [0, 0, -0.72]
      : artwork.wallSide === 'east'
        ? [0, 0, 0.72]
        : [0.72, 0, 0];

  return (
    <group name={`installation-${artwork.id}`}>
      {/* SpotLight Target centered on the canvas */}
      <object3D ref={spotTargetRef} position={[wx, wy, wz]} />

      {/* Warm Crisp Museum Track Spotlight illuminating canvas & wall wash */}
      <spotLight
        ref={spotLightRef}
        position={[sx, sy, sz]}
        color="#FFF2DC"
        intensity={isActive ? 34 : 26}
        distance={14}
        angle={artwork.wallSide === 'north' ? 0.62 : 0.48}
        penumbra={0.62}
        decay={1.55}
      />

      {/* Sleek Track-Light Fixture Housing on overhead aluminum rail */}
      <group position={[sx, sy + 0.08, sz]} rotation={fixtureRot}>
        <mesh>
          <cylinderGeometry args={[0.072, 0.086, 0.3, 14]} />
          <meshStandardMaterial color="#171922" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.155, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.068, 12]} />
          <meshStandardMaterial color="#FFF9EC" emissive="#FFE8BC" emissiveIntensity={2.6} />
        </mesh>
      </group>

      {/* Framed Canvas Assembly oriented to wall normal */}
      <group
        position={[wx, wy, wz]}
        rotation={[0, artwork.wallRotationY, 0]}
        onClick={(e) => {
          e.stopPropagation();
          handleJump();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Subtle wall drop-shadow backing plate */}
        <mesh position={[0, 0, -0.014]}>
          <boxGeometry args={[outerW + 0.03, outerH + 0.03, 0.025]} />
          <meshStandardMaterial color="#CFCBC2" roughness={0.96} />
        </mesh>

        {/* Recessed museum linen float-mat backing inside frame */}
        <mesh position={[0, 0, 0.012]}>
          <boxGeometry args={[outerW - frameThickness * 1.6, outerH - frameThickness * 1.6, 0.024]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.92} />
        </mesh>

        {/* Fine inner brass/ivory bevel lip */}
        <mesh position={[0, 0, 0.024]}>
          <boxGeometry args={[width + 0.028, height + 0.028, 0.018]} />
          <meshStandardMaterial
            color={frameSpec.innerLip}
            metalness={0.62}
            roughness={0.34}
          />
        </mesh>

        {/* Four mitered outer museum frame rails */}
        <mesh position={[0, outerH / 2 - frameThickness / 2, 0.024]}>
          <boxGeometry args={[outerW, frameThickness, frameDepth]} />
          <meshStandardMaterial
            color={frameSpec.outer}
            metalness={frameSpec.metalness}
            roughness={frameSpec.roughness}
          />
        </mesh>
        <mesh position={[0, -(outerH / 2 - frameThickness / 2), 0.024]}>
          <boxGeometry args={[outerW, frameThickness, frameDepth]} />
          <meshStandardMaterial
            color={frameSpec.outer}
            metalness={frameSpec.metalness}
            roughness={frameSpec.roughness}
          />
        </mesh>
        <mesh position={[-(outerW / 2 - frameThickness / 2), 0, 0.024]}>
          <boxGeometry args={[frameThickness, outerH - frameThickness * 2, frameDepth]} />
          <meshStandardMaterial
            color={frameSpec.outer}
            metalness={frameSpec.metalness}
            roughness={frameSpec.roughness}
          />
        </mesh>
        <mesh position={[outerW / 2 - frameThickness / 2, 0, 0.024]}>
          <boxGeometry args={[frameThickness, outerH - frameThickness * 2, frameDepth]} />
          <meshStandardMaterial
            color={frameSpec.outer}
            metalness={frameSpec.metalness}
            roughness={frameSpec.roughness}
          />
        </mesh>

        {/* High-Resolution Stretched Canvas / Metallic Relief Surface */}
        <mesh position={[0, 0, 0.038]}>
          <planeGeometry args={[width, height]} />
          {textures ? (
            <meshPhysicalMaterial
              map={textures.map}
              emissiveMap={textures.map}
              emissive="#FFFFFF"
              emissiveIntensity={isActive ? 0.24 : 0.18}
              bumpMap={textures.bumpMap ?? undefined}
              bumpScale={textures.bumpMap ? (isMetallicRelief ? 0.024 : 0.012) : 0}
              roughness={isMetallicRelief ? 0.36 : 0.58}
              metalness={isMetallicRelief ? 0.44 : 0.05}
              clearcoat={isMetallicRelief ? 0.28 : 0.16}
              clearcoatRoughness={0.35}
            />
          ) : (
            <meshStandardMaterial color="#D8D2C8" roughness={0.82} />
          )}
        </mesh>

        {/* Minimal Architectural Wall Plaque beside Frame (DOM holds readable label) */}
        <mesh position={[outerW / 2 + 0.26, -outerH / 2 + 0.32, 0.0]}>
          <boxGeometry args={[0.19, 0.25, 0.014]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </mesh>
        <mesh position={[outerW / 2 + 0.26, -outerH / 2 + 0.39, 0.008]}>
          <planeGeometry args={[0.13, 0.014]} />
          <meshStandardMaterial color="#B8422E" roughness={0.6} />
        </mesh>
      </group>

      {/* Flush Architectural Brushed-Brass Floor Viewing-Zone Marker (clickable hotspot) */}
      <group
        position={[fx, 0.026, fz]}
        rotation={[0, artwork.floorMarkerRotY, 0]}
        onClick={(e) => {
          e.stopPropagation();
          handleJump();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.48, 1.55]} />
          <meshStandardMaterial
            color={isActive ? '#3D4254' : '#292D3A'}
            roughness={0.55}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.18, 0.004, 0]}>
          <planeGeometry args={[0.04, 1.35]} />
          <meshStandardMaterial
            color={isActive || hovered ? '#E06B56' : '#D4AF6A'}
            emissive={isActive || hovered ? '#B8422E' : '#8F6F38'}
            emissiveIntensity={isActive || hovered ? 0.7 : 0.25}
            metalness={0.82}
            roughness={0.28}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>
      </group>
    </group>
  );
}
