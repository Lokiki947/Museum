import { useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useMuseumStore } from '../store/useMuseumStore';
import { CameraRig } from './CameraRig';
import { LightingRig } from './LightingRig';
import { ExteriorPlaza } from './architecture/ExteriorPlaza';
import { EntranceLobby } from './architecture/EntranceLobby';
import { GalleryHall } from './architecture/GalleryHall';
import { NokSculptureRoom } from './architecture/NokSculptureRoom';
import { PaintingGallery } from './paintings/PaintingGallery';

function SceneReadyReporter() {
  const { gl, scene, camera } = useThree();
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);
  const setLoadProgress = useMuseumStore((s) => s.setLoadProgress);
  const setSceneReady = useMuseumStore((s) => s.setSceneReady);

  useEffect(() => {
    setLoadProgress(72);
    const id = window.requestAnimationFrame(() => {
      if (!isSoftwareGl) {
        try {
          gl.compile(scene, camera);
        } catch {
          // Safe fallback if driver skips precompile
        }
      }
      setLoadProgress(100);
      window.setTimeout(() => {
        setSceneReady(true);
      }, 160);
    });
    return () => window.cancelAnimationFrame(id);
  }, [gl, scene, camera, isSoftwareGl, setLoadProgress, setSceneReady]);

  return null;
}

export default function MuseumCanvas() {
  const isSoftwareGl = useMuseumStore((s) => s.isSoftwareGl);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const [contextLost, setContextLost] = useState(false);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 767;
  const maxDpr = isSoftwareGl ? 1 : isMobile ? 1.5 : 2;

  useEffect(() => {
    if (contextLost) {
      setViewMode('2d');
    }
  }, [contextLost, setViewMode]);

  return (
    <div
      className="museum-canvas-stage"
      role="img"
      aria-label="Interactive 3D architectural walkthrough of Alder Lagos — Museum of Nigerian Contemporary Art"
    >
      <Canvas
        shadows={!isSoftwareGl && !isMobile ? 'soft' : false}
        dpr={[1, maxDpr]}
        camera={{ fov: isMobile ? 54 : 44, near: 0.15, far: 160, position: [-2.6, 1.95, 27.2] }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const domEl = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          domEl.addEventListener('webglcontextlost', onLost, false);
        }}
      >
        <LightingRig />
        <CameraRig />
        <ExteriorPlaza />
        <EntranceLobby />
        <GalleryHall />
        <NokSculptureRoom />
        <PaintingGallery />
        <SceneReadyReporter />
      </Canvas>
    </div>
  );
}
