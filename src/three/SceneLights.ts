import * as THREE from 'three';

export interface StudioLightRig {
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  accentLight: THREE.PointLight;
  hemiLight: THREE.HemisphereLight;
}

/**
 * Clean monochrome + acid-lemon studio lighting rig for 3D AI neural scenes.
 */
export function addStudioLights(
  scene: THREE.Scene,
  options: { castShadows?: boolean; includeFog?: boolean } = {},
): StudioLightRig {
  const { castShadows = true, includeFog = true } = options;

  if (includeFog) {
    scene.fog = new THREE.FogExp2(0x000000, 0.055);
  }

  // Crisp neutral hemisphere fill
  const hemiLight = new THREE.HemisphereLight(0xf5f5f5, 0x101010, 0.9);
  hemiLight.position.set(0, 8, 0);
  scene.add(hemiLight);

  // Pure white studio key light
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4.5, 6.0, 5.5);
  if (castShadows) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 4.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  // Sharp acid-lemon edge rim light
  const rimLight = new THREE.DirectionalLight(0xd7ff00, 1.45);
  rimLight.position.set(-5.0, 3.2, -4.5);
  scene.add(rimLight);

  // Subtle close acid-lemon point fill for metallic housings
  const accentLight = new THREE.PointLight(0xd7ff00, 2.0, 12, 2);
  accentLight.position.set(0, -1.6, 3.2);
  scene.add(accentLight);

  return { keyLight, rimLight, accentLight, hemiLight };
}
