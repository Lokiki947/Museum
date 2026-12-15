import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createCameraCurves } from '../data/waypoints';
import { useMuseumStore, walkthroughRuntime } from '../store/useMuseumStore';

// Pre-allocated module-scope scratch vectors (zero per-frame GC allocations)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _currentPos = new THREE.Vector3(-2.6, 1.9, 27.0);
const _currentLook = new THREE.Vector3(1.8, 3.0, 11.5);

export function CameraRig() {
  const { camera } = useThree();
  const reducedMotion = useMuseumStore((s) => s.reducedMotion);
  const { posCurve, lookCurve, mapTrackToCurveU } = useMemo(() => createCameraCurves(), []);

  // Place camera at initial scroll offset immediately on mount
  useEffect(() => {
    const u = mapTrackToCurveU(walkthroughRuntime.trackT);
    posCurve.getPoint(u, _currentPos);
    lookCurve.getPoint(u, _currentLook);
    camera.position.copy(_currentPos);
    camera.lookAt(_currentLook);
  }, [camera, posCurve, lookCurve, mapTrackToCurveU]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const u = mapTrackToCurveU(walkthroughRuntime.trackT);

    posCurve.getPoint(u, _targetPos);
    lookCurve.getPoint(u, _targetLook);

    // Subtle pointer breathing parallax (disabled under prefers-reduced-motion)
    if (!reducedMotion) {
      const px = walkthroughRuntime.pointerX;
      const py = walkthroughRuntime.pointerY;
      _targetPos.x += px * 0.09;
      _targetPos.y -= py * 0.05;
      _targetLook.y -= py * 0.06;
    }

    if (reducedMotion) {
      _currentPos.copy(_targetPos);
      _currentLook.copy(_targetLook);
    } else {
      const lambda = 6.2;
      _currentPos.x = THREE.MathUtils.damp(_currentPos.x, _targetPos.x, lambda, delta);
      _currentPos.y = THREE.MathUtils.damp(_currentPos.y, _targetPos.y, lambda, delta);
      _currentPos.z = THREE.MathUtils.damp(_currentPos.z, _targetPos.z, lambda, delta);

      _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _targetLook.x, lambda, delta);
      _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _targetLook.y, lambda, delta);
      _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _targetLook.z, lambda, delta);
    }

    camera.position.copy(_currentPos);
    camera.lookAt(_currentLook);
  });

  return null;
}
