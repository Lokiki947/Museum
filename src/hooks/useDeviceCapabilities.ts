import { useEffect } from 'react';
import { useMuseumStore } from '../store/useMuseumStore';

function probeWebGL(): { webglSupported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { webglSupported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { webglSupported: true, isSoftwareGl };
  } catch {
    return { webglSupported: false, isSoftwareGl: true };
  }
}

export function useDeviceCapabilities() {
  const setCapabilities = useMuseumStore((s) => s.setCapabilities);

  useEffect(() => {
    const { webglSupported, isSoftwareGl } = probeWebGL();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (isSoftwareGl) {
      document.documentElement.setAttribute('data-software-gl', 'true');
    } else {
      document.documentElement.removeAttribute('data-software-gl');
    }

    const sync = () => {
      setCapabilities({
        webglSupported,
        isSoftwareGl,
        reducedMotion: motionQuery.matches,
      });
    };

    sync();
    motionQuery.addEventListener('change', sync);
    return () => motionQuery.removeEventListener('change', sync);
  }, [setCapabilities]);
}
