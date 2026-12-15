import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useMuseumStore } from '../store/useMuseumStore';

const EXTERIOR_FOG = new THREE.Color('#6F7CA2');
const INTERIOR_FOG = new THREE.Color('#E8E4DC');
const EXTERIOR_SKY = new THREE.Color('#B8C4E0');
const INTERIOR_SKY = new THREE.Color('#FFFBF2');
const EXTERIOR_GROUND = new THREE.Color('#2B3046');
const INTERIOR_GROUND = new THREE.Color('#C8C0B4');

const _workingFogColor = new THREE.Color();
const _workingSkyColor = new THREE.Color();
const _workingGroundColor = new THREE.Color();

export function LightingRig() {
  const { gl, scene } = useThree();
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);
  const hemiRef = useRef<THREE.HemisphereLight>(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 767;
  const allowShadows = !isSoftwareGl && !isMobile;

  // High-fidelity studio environment reflection map (RoomEnvironment)
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const rt = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.56;
    roomEnv.dispose();
    pmrem.dispose();

    scene.background = EXTERIOR_FOG.clone();
    scene.fog = new THREE.FogExp2(EXTERIOR_FOG.getHex(), 0.011);

    return () => {
      rt.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);

  // Smoothly shift atmosphere from dusk brutalist exterior to bright luminous gallery hall
  useFrame(({ camera }) => {
    const insideBlend = THREE.MathUtils.clamp((10.5 - camera.position.z) / 7.5, 0, 1);

    if (scene.fog instanceof THREE.FogExp2) {
      _workingFogColor.copy(EXTERIOR_FOG).lerp(INTERIOR_FOG, insideBlend);
      scene.fog.color.copy(_workingFogColor);
      // Very light interior fog so artworks at the far North Sanctuary stay razor-sharp
      scene.fog.density = THREE.MathUtils.lerp(0.0105, 0.0024, insideBlend);
      if (scene.background instanceof THREE.Color) {
        scene.background.copy(_workingFogColor);
      }
    }

    if (hemiRef.current) {
      _workingSkyColor.copy(EXTERIOR_SKY).lerp(INTERIOR_SKY, insideBlend);
      _workingGroundColor.copy(EXTERIOR_GROUND).lerp(INTERIOR_GROUND, insideBlend);
      hemiRef.current.color.copy(_workingSkyColor);
      hemiRef.current.groundColor.copy(_workingGroundColor);
      hemiRef.current.intensity = THREE.MathUtils.lerp(0.92, 1.42, insideBlend);
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiRef}
        args={['#B8C4E0', '#2B3046', 0.92]}
        position={[0, 32, 0]}
      />

      {/* Exterior twilight architectural key light (shadow caster on desktop GPU) */}
      <directionalLight
        position={[-14, 24, 26]}
        intensity={1.15}
        color="#C9D3EC"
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

      {/* Warm grazing soffit downlights washing the limestone cantilever recess & pool */}
      <pointLight position={[0.8, 3.85, 13.0]} color="#FFE2B2" intensity={30} distance={20} decay={1.7} />
      <pointLight position={[5.8, 3.85, 13.0]} color="#FFDBA0" intensity={28} distance={20} decay={1.7} />
      <pointLight position={[10.4, 3.85, 13.0]} color="#FFE0AE" intensity={22} distance={18} decay={1.75} />
      {/* Warm entrance glow inviting visitors through the glass threshold */}
      <pointLight position={[-4.5, 3.25, 11.4]} color="#FFF0D4" intensity={18} distance={14} decay={1.8} />
    </>
  );
}
