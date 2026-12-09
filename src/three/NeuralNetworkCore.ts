import * as THREE from 'three';

export interface NeuralNetworkRig {
  root: THREE.Group;
  update: (
    elapsed: number,
    delta: number,
    pointerX: number,
    pointerY: number,
    pulseWave: number,
    formationProgress: number,
    reducedMotion: boolean,
  ) => void;
}

interface SynapseEdge {
  from: THREE.Vector3;
  to: THREE.Vector3;
  layerIndex: number;
}

interface DataPacket {
  edgeIndex: number;
  progress: number;
  speed: number;
  isPrimary: boolean;
}

const _dummy = new THREE.Object3D();
const _pos = new THREE.Vector3();
const _color = new THREE.Color();

/**
 * Procedural 3D layered neural network with multi-part neuron nodes,
 * real synaptic connections, and live traveling acid-lemon data signals.
 * Optionally includes a minimal friendly AI optical core for the welcome experience.
 */
export function createNeuralNetworkCore(options: {
  includeCompanionCore?: boolean;
  scale?: number;
} = {}): NeuralNetworkRig {
  const { includeCompanionCore = false, scale = 1 } = options;

  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const networkGroup = new THREE.Group();
  root.add(networkGroup);

  // Calibrated PBR materials: pure matte charcoal, anodized silver-white, acid lemon
  const housingMat = new THREE.MeshStandardMaterial({
    color: 0x161616,
    roughness: 0.52,
    metalness: 0.45,
  });

  const metalRimMat = new THREE.MeshPhysicalMaterial({
    color: 0xd4d4d4,
    roughness: 0.22,
    metalness: 0.88,
    clearcoat: 0.25,
  });

  const nodeCoreMatBase = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.1,
  });

  const lemonNodeMat = new THREE.MeshStandardMaterial({
    color: 0xd7ff00,
    emissive: 0xd7ff00,
    emissiveIntensity: 1.5,
    roughness: 0.14,
    metalness: 0.1,
  });

  // 4-layer neural architecture: Input (5) -> Hidden 1 (7) -> Hidden 2 (6) -> Output (3)
  const layerSizes = [5, 7, 6, 3];
  const layerX = [-2.25, -0.75, 0.75, 2.25];
  const layerPositions: THREE.Vector3[][] = [];
  const nodeMeshes: { group: THREE.Group; core: THREE.Mesh; basePos: THREE.Vector3; layerIdx: number; phase: number }[] = [];

  const ringGeo = new THREE.TorusGeometry(0.115, 0.022, 12, 28);
  const coreGeo = new THREE.SphereGeometry(0.068, 20, 20);

  layerSizes.forEach((count, lIdx) => {
    const nodes: THREE.Vector3[] = [];
    const radiusY = count >= 7 ? 1.55 : count >= 5 ? 1.32 : 0.82;
    const radiusZ = lIdx === 1 || lIdx === 2 ? 0.92 : 0.55;

    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const angle = (t - 0.5) * Math.PI * 0.92;
      const y = Math.sin(angle) * radiusY;
      const z = Math.cos(angle * 1.45 + lIdx * 0.7) * radiusZ - 0.15;
      const pos = new THREE.Vector3(layerX[lIdx], y, z);
      nodes.push(pos);

      // Composite neuron node: outer machined ring + illuminated inner core
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      const housing = new THREE.Mesh(ringGeo, lIdx === 3 ? metalRimMat : housingMat);
      housing.rotation.y = Math.PI / 2;
      nodeGroup.add(housing);

      const isAccentNode = lIdx === 3 || (lIdx === 0 && i === 2);
      const coreMat = (isAccentNode ? lemonNodeMat : nodeCoreMatBase).clone();
      const core = new THREE.Mesh(coreGeo, coreMat);
      nodeGroup.add(core);

      networkGroup.add(nodeGroup);
      nodeMeshes.push({
        group: nodeGroup,
        core,
        basePos: pos.clone(),
        layerIdx: lIdx,
        phase: lIdx * 1.1 + i * 0.7,
      });
    }
    layerPositions.push(nodes);
  });

  // Connect adjacent neural layers with clean spatial synaptic edges
  const edges: SynapseEdge[] = [];
  const linePositions: number[] = [];

  for (let l = 0; l < layerPositions.length - 1; l++) {
    const currentLayer = layerPositions[l];
    const nextLayer = layerPositions[l + 1];
    for (let i = 0; i < currentLayer.length; i++) {
      for (let j = 0; j < nextLayer.length; j++) {
        // Keep topology legible and structured (connect nearby + key cross-links)
        const dist = currentLayer[i].distanceTo(nextLayer[j]);
        if (dist < 2.55 || (i + j) % 3 === 0) {
          edges.push({
            from: currentLayer[i],
            to: nextLayer[j],
            layerIndex: l,
          });
          linePositions.push(
            currentLayer[i].x,
            currentLayer[i].y,
            currentLayer[i].z,
            nextLayer[j].x,
            nextLayer[j].y,
            nextLayer[j].z,
          );
        }
      }
    }
  }

  const synapseGeo = new THREE.BufferGeometry();
  synapseGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(linePositions, 3),
  );
  const synapseMat = new THREE.LineBasicMaterial({
    color: 0x3a3a3a,
    transparent: true,
    opacity: 0.72,
  });
  const synapseLines = new THREE.LineSegments(synapseGeo, synapseMat);
  networkGroup.add(synapseLines);

  // Subtle architectural framing rings around the processing layers
  const frameRingGeo = new THREE.TorusGeometry(2.55, 0.012, 12, 96);
  const frameRingMat = new THREE.MeshStandardMaterial({
    color: 0x292929,
    roughness: 0.4,
    metalness: 0.7,
  });
  const frameRingA = new THREE.Mesh(frameRingGeo, frameRingMat);
  frameRingA.rotation.x = Math.PI / 2.2;
  networkGroup.add(frameRingA);

  // Live traveling data packets (InstancedMesh) moving along real synaptic edges
  const packetCount = Math.min(54, Math.max(edges.length, 24));
  const packetGeo = new THREE.SphereGeometry(0.036, 12, 12);
  const packetMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
  });
  const packetInstanced = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
  packetInstanced.frustumCulled = false;

  const packets: DataPacket[] = [];
  for (let i = 0; i < packetCount; i++) {
    const isPrimary = i % 3 !== 0; // 2/3 acid lemon data signals, 1/3 crisp white signals
    packets.push({
      edgeIndex: i % edges.length,
      progress: (i / packetCount) % 1,
      speed: 0.28 + (i % 7) * 0.065,
      isPrimary,
    });
    _color.setHex(isPrimary ? 0xd7ff00 : 0xffffff);
    packetInstanced.setColorAt(i, _color);
    _dummy.position.set(0, 0, 0);
    _dummy.updateMatrix();
    packetInstanced.setMatrixAt(i, _dummy.matrix);
  }
  packetInstanced.instanceMatrix.needsUpdate = true;
  if (packetInstanced.instanceColor) packetInstanced.instanceColor.needsUpdate = true;
  packetInstanced.computeBoundingSphere();
  networkGroup.add(packetInstanced);

  // Optional friendly AI optical core centered within the Welcome neural network
  let companionHead: THREE.Group | null = null;
  let leftEye: THREE.Mesh | null = null;
  let rightEye: THREE.Mesh | null = null;
  let nextBlinkAt = 2.4;
  let blinkProgress = 0;
  let isBlinking = false;

  if (includeCompanionCore) {
    companionHead = new THREE.Group();
    companionHead.position.set(0, 0, 0.35);
    networkGroup.add(companionHead);

    // Matte charcoal rounded core chassis
    const coreChassis = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.22, 16, 28),
      new THREE.MeshStandardMaterial({
        color: 0x101010,
        roughness: 0.42,
        metalness: 0.55,
      }),
    );
    coreChassis.rotation.z = Math.PI / 2;
    companionHead.add(coreChassis);

    // Crisp metal bezel ring
    const coreBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.018, 14, 48),
      metalRimMat,
    );
    companionHead.add(coreBezel);

    // Dark glossy visor panel
    const visor = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.2, 12, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0x050505,
        roughness: 0.06,
        metalness: 0.2,
        clearcoat: 1.0,
      }),
    );
    visor.rotation.z = Math.PI / 2;
    visor.position.z = 0.14;
    companionHead.add(visor);

    // Expressive acid-lemon optical eyes (blinking + friendly tilt)
    const eyeGeo = new THREE.CapsuleGeometry(0.036, 0.075, 8, 14);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xd7ff00 });
    leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.125, 0.01, 0.39);
    companionHead.add(leftEye);

    rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.125, 0.01, 0.39);
    companionHead.add(rightEye);
  }

  const update = (
    elapsed: number,
    delta: number,
    pointerX: number,
    pointerY: number,
    pulseWave: number,
    formationProgress: number,
    reducedMotion: boolean,
  ) => {
    const dt = Math.min(delta, 0.05);

    // Smooth mouse-responsive network orientation
    const targetRotY = THREE.MathUtils.clamp(pointerX * 0.42, -0.5, 0.5) + (reducedMotion ? 0 : Math.sin(elapsed * 0.32) * 0.16);
    const targetRotX = THREE.MathUtils.clamp(-pointerY * 0.26, -0.32, 0.32);

    networkGroup.rotation.y = THREE.MathUtils.damp(networkGroup.rotation.y, targetRotY, 4.2, dt);
    networkGroup.rotation.x = THREE.MathUtils.damp(networkGroup.rotation.x, targetRotX, 4.2, dt);

    // Formation reveal (nodes settle smoothly from dispersed to structured neural topology)
    const spread = (1 - THREE.MathUtils.clamp(formationProgress, 0, 1)) * 1.15;
    synapseMat.opacity = THREE.MathUtils.damp(
      synapseMat.opacity,
      0.2 + formationProgress * 0.58 + pulseWave * 0.22,
      4,
      dt,
    );

    if (!reducedMotion) {
      frameRingA.rotation.z = elapsed * 0.16;
    }

    // Update neuron nodes with subtle organic breathing + forward-pass activation wave
    for (let i = 0; i < nodeMeshes.length; i++) {
      const n = nodeMeshes[i];
      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.6 + n.phase) * 0.035;
      n.group.position.set(
        n.basePos.x * (1 + spread * 0.5),
        n.basePos.y * (1 + spread * 0.7) + bob,
        n.basePos.z * (1 + spread),
      );

      // Periodic forward-pass glow ripple across layers
      const wavePhase = ((elapsed * 0.9 - n.layerIdx * 0.35) % 2.4 + 2.4) % 2.4;
      const activation = wavePhase < 0.6 ? Math.sin((wavePhase / 0.6) * Math.PI) : 0;
      const boost = activation * 0.8 + pulseWave * 1.1;

      const mat = n.core.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.45 + boost;
      const nodeScale = 1 + boost * 0.14;
      n.core.scale.setScalar(nodeScale);
    }

    // Advance traveling data packets along synaptic paths
    const speedMult = 1 + pulseWave * 2.2;
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      if (!reducedMotion) {
        p.progress += dt * p.speed * speedMult;
        if (p.progress >= 1) {
          p.progress = p.progress % 1;
          p.edgeIndex = (p.edgeIndex + 5) % edges.length;
        }
      }
      const edge = edges[p.edgeIndex];
      _pos.lerpVectors(edge.from, edge.to, p.progress);
      _dummy.position.copy(_pos);
      const s = formationProgress < 0.15 ? 0.001 : (p.isPrimary ? 1.15 : 0.85) * (1 + pulseWave * 0.35);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      packetInstanced.setMatrixAt(i, _dummy.matrix);
    }
    packetInstanced.instanceMatrix.needsUpdate = true;

    // Friendly AI core eye tracking & natural blinking (Welcome Scene)
    if (companionHead && leftEye && rightEye) {
      companionHead.rotation.y = THREE.MathUtils.damp(
        companionHead.rotation.y,
        THREE.MathUtils.clamp(pointerX * 0.48, -0.45, 0.45),
        6,
        dt,
      );
      companionHead.rotation.x = THREE.MathUtils.damp(
        companionHead.rotation.x,
        THREE.MathUtils.clamp(-pointerY * 0.3, -0.28, 0.28),
        6,
        dt,
      );
      companionHead.position.y = reducedMotion ? 0 : Math.sin(elapsed * 2.2) * 0.05;

      if (!reducedMotion) {
        if (!isBlinking && elapsed >= nextBlinkAt) {
          isBlinking = true;
          blinkProgress = 0;
        }
        if (isBlinking) {
          blinkProgress += dt * 10;
          const eyeY = Math.max(0.12, Math.abs(Math.cos(blinkProgress * Math.PI)));
          leftEye.scale.y = eyeY;
          rightEye.scale.y = eyeY;
          if (blinkProgress >= 1) {
            isBlinking = false;
            leftEye.scale.y = 1;
            rightEye.scale.y = 1;
            nextBlinkAt = elapsed + 2.6 + ((elapsed * 11.3) % 2.4);
          }
        }
      }
    }
  };

  return { root, update };
}
