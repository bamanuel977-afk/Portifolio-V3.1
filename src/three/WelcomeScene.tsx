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

interface WelcomeSceneProps {
  stage: number;
  reducedMotion: boolean;
  pulseSignal: number;
  onCoreInteract?: () => void;
}

export function WelcomeScene({
  stage,
  reducedMotion,
  pulseSignal,
  onCoreInteract,
}: WelcomeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  const stageRef = useRef(stage);
  const reducedMotionRef = useRef(reducedMotion);
  const pulseWaveRef = useRef(0.8);
  const onInteractRef = useRef(onCoreInteract);

  stageRef.current = stage;
  reducedMotionRef.current = reducedMotion;
  onInteractRef.current = onCoreInteract;

  useEffect(() => {
    if (pulseSignal > 0) {
      pulseWaveRef.current = 1.0;
    }
  }, [pulseSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(height, 1), 0.1, 60);
    camera.position.set(0, 0.15, 6.2);

    const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
    const envTex = applyStudioEnvironment(scene, renderer);
    container.innerHTML = '';
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    addStudioLights(scene, { castShadows: !isSoftwareGl, includeFog: true });

    const network = createNeuralNetworkCore({
      includeCompanionCore: true,
      scale: 0.96,
    });
    network.root.position.set(0, 0.25, 0);
    scene.add(network.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let formation = 0.25;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handleClick = () => {
      pulseWaveRef.current = 1.0;
      onInteractRef.current?.();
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

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(Math.round(container.clientWidth || window.innerWidth), 1);
      const h = Math.max(Math.round(container.clientHeight || window.innerHeight), 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const isReduced = reducedMotionRef.current;

      const targetFormation = isReduced ? 1 : Math.min(1, 0.35 + stageRef.current * 0.26);
      formation = THREE.MathUtils.damp(formation, targetFormation, 2.8, delta);

      if (pulseWaveRef.current > 0.001) {
        pulseWaveRef.current = THREE.MathUtils.damp(pulseWaveRef.current, 0, 2.6, delta);
      }

      network.update(
        elapsed,
        delta,
        pointerX,
        pointerY,
        pulseWaveRef.current,
        formation,
        isReduced,
      );

      const targetCamZ = stageRef.current >= 3 ? 5.7 : 6.2;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.25, 3.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 + pointerY * 0.14, 3.2, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 2.8, delta);
      camera.lookAt(0, 0.18, 0);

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
      clearTimeout(timerId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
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
      <div className="w-full h-full flex items-center justify-center bg-[#000000]">
        <div className="w-40 h-40 rounded-full border border-[#292929] flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border border-[#D7FF00]/60 flex items-center justify-center">
            <span className="font-mono text-sm text-[#D7FF00]">AI</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative overflow-hidden w-full h-full cursor-pointer"
      aria-label="Interactive 3D neural network visualization"
    />
  );
}
