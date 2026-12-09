import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { addStudioLights } from './SceneLights';
import { createNeuralNetworkCore } from './NeuralNetworkCore';
import {
  applyStudioEnvironment,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
  isWebGLAvailable,
  scheduleAfterDraw,
} from './webglUtils';

interface HeroSceneProps {
  reducedMotion: boolean;
}

export function HeroScene({ reducedMotion }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 540;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 40);
    camera.position.set(0, 0.08, 5.8);

    const renderer = createStudioRenderer(width, height, isSoftwareGl, true);
    const envTex = applyStudioEnvironment(scene, renderer);
    container.innerHTML = '';
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    addStudioLights(scene, { castShadows: !isSoftwareGl, includeFog: false });

    const network = createNeuralNetworkCore({
      includeCompanionCore: false,
      scale: 0.92,
    });
    scene.add(network.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let pulseWave = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2);
      pointerY = THREE.MathUtils.clamp(-(((e.clientY - rect.top) / rect.height) * 2 - 1), -1.2, 1.2);
    };

    const handleClick = () => {
      pulseWave = 1.0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('click', handleClick);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => setWebglReady(true);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let lastWidth = Math.max(Math.round(width), 1);
    let lastHeight = Math.max(Math.round(height), 1);
    let pendingWidth = lastWidth;
    let pendingHeight = lastHeight;
    let resizeRafId = 0;

    const applyResize = () => {
      resizeRafId = 0;
      if (disposed) return;
      if (pendingWidth === lastWidth && pendingHeight === lastHeight) return;
      lastWidth = pendingWidth;
      lastHeight = pendingHeight;
      camera.aspect = lastWidth / lastHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(lastWidth, lastHeight, false);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const nextW = Math.max(Math.round(entry.contentRect.width), 1);
      const nextH = Math.max(Math.round(entry.contentRect.height), 1);
      if (nextW === lastWidth && nextH === lastHeight) return;
      pendingWidth = nextW;
      pendingHeight = nextH;
      if (!resizeRafId) {
        resizeRafId = requestAnimationFrame(applyResize);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (pulseWave > 0.001) {
        pulseWave = THREE.MathUtils.damp(pulseWave, 0, 2.4, delta);
      }

      network.update(elapsed, delta, pointerX, pointerY, pulseWave, 1, reducedMotionRef.current);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      envTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="w-full h-full min-h-[340px] flex items-center justify-center bg-[#101010]">
        <div className="w-32 h-32 rounded-full border border-[#292929] flex items-center justify-center">
          <div className="w-14 h-14 rounded-full border border-[#D7FF00]/60" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative overflow-hidden w-full h-full min-h-[340px] lg:min-h-[460px] cursor-pointer"
      title="Move cursor to rotate or click to fire a signal pulse"
      aria-label="Interactive 3D neural network model"
    />
  );
}
