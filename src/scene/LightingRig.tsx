import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useMuseumStore } from '../store/useMuseumStore';

const EXTERIOR_FOG = new THREE.Color('#6C799F');
const INTERIOR_FOG = new THREE.Color('#DDD6CA');
const EXTERIOR_SKY = new THREE.Color('#BAC7E4');
const INTERIOR_SKY = new THREE.Color('#FFF8EC');
const EXTERIOR_GROUND = new THREE.Color('#272C40');
const INTERIOR_GROUND = new THREE.Color('#8E8272');

const _workingFogColor = new THREE.Color();
const _workingSkyColor = new THREE.Color();
const _workingGroundColor = new THREE.Color();

/**
 * Architectural chiaroscuro museum lighting rig:
 * - Dusk twilight exterior with warm grazing soffit light over Lagos street murals & reflecting pool
 * - Sculptural interior skylight key beam casting crisp architectural relief across fluted limestone
 *   and gilded bronze portals without washing out shadow depth
 * - Studio RoomEnvironment IBL reflections for realistic water, bronze, and stone speculars
 */
export function LightingRig() {
  const { gl, scene } = useThree();
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const gallerySunRef = useRef<THREE.DirectionalLight>(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 767;
  const allowShadows = !isSoftwareGl && !isMobile;

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const rt = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.64;
    roomEnv.dispose();
    pmrem.dispose();

    scene.background = EXTERIOR_FOG.clone();
    scene.fog = new THREE.FogExp2(EXTERIOR_FOG.getHex(), 0.011);

    return () => {
      rt.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);

  useFrame(({ camera }) => {
    const insideBlend = THREE.MathUtils.clamp((10.5 - camera.position.z) / 7.5, 0, 1);

    if (scene.fog instanceof THREE.FogExp2) {
      _workingFogColor.copy(EXTERIOR_FOG).lerp(INTERIOR_FOG, insideBlend);
      scene.fog.color.copy(_workingFogColor);
      scene.fog.density = THREE.MathUtils.lerp(0.0105, 0.0028, insideBlend);
      if (scene.background instanceof THREE.Color) {
        scene.background.copy(_workingFogColor);
      }
    }

    if (hemiRef.current) {
      _workingSkyColor.copy(EXTERIOR_SKY).lerp(INTERIOR_SKY, insideBlend);
      _workingGroundColor.copy(EXTERIOR_GROUND).lerp(INTERIOR_GROUND, insideBlend);
      hemiRef.current.color.copy(_workingSkyColor);
      hemiRef.current.groundColor.copy(_workingGroundColor);
      // Keep interior ambient restrained enough for rich chiaroscuro shadow modeling
      hemiRef.current.intensity = THREE.MathUtils.lerp(0.88, 1.02, insideBlend);
    }

    if (gallerySunRef.current) {
      gallerySunRef.current.intensity = THREE.MathUtils.lerp(0.35, 1.55, insideBlend);
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiRef}
        args={['#BAC7E4', '#272C40', 0.88]}
        position={[0, 32, 0]}
      />

      {/* Exterior dusk architectural key light (casts dramatic facade & planter shadows) */}
      <directionalLight
        position={[-14, 24, 26]}
        intensity={1.25}
        color="#CED8F0"
        castShadow={allowShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={2}
        shadow-camera-far={72}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={20}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Warm raking interior skylight sunbeam carving depth across fluted columns & portals */}
      <directionalLight
        ref={gallerySunRef}
        position={[4.5, 18, -14]}
        intensity={0.35}
        color="#FFEBD0"
        castShadow={allowShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={4}
        shadow-camera-far={54}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={24}
        shadow-camera-bottom={-26}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Warm grazing soffit downlights washing the limestone cantilever, Lagos murals & pool */}
      <pointLight position={[-9.5, 3.6, 17.5]} color="#FFE5BC" intensity={24} distance={18} decay={1.7} />
      <pointLight position={[0.8, 3.85, 13.0]} color="#FFE2B2" intensity={34} distance={22} decay={1.65} />
      <pointLight position={[5.8, 3.85, 13.0]} color="#FFDBA0" intensity={30} distance={22} decay={1.65} />
      <pointLight position={[10.4, 3.85, 13.0]} color="#FFE0AE" intensity={24} distance={20} decay={1.7} />
      {/* Warm entrance glow inviting visitors through the parting glass threshold */}
      <pointLight position={[-4.5, 3.25, 11.4]} color="#FFF0D4" intensity={22} distance={14} decay={1.75} />
    </>
  );
}
