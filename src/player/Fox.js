import * as THREE from "three";

/**
 * Builds Kiko, the fox spirit, out of simple primitives.
 * This is a placeholder "low-poly kawaii" style so the game is playable
 * immediately, without waiting on a modeled .glb file (see README for
 * how to swap in a real model later).
 */
export function createFox() {
  const fox = new THREE.Group();

  const furMat = new THREE.MeshStandardMaterial({ color: 0xff8c42, roughness: 0.7 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff3d6, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.5 });

  // Body
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 16), furMat);
  body.scale.set(1, 0.85, 1.2);
  body.position.y = 0.5;
  body.castShadow = true;
  fox.add(body);

  // Belly patch
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), creamMat);
  belly.scale.set(1, 0.8, 1);
  belly.position.set(0, 0.35, 0.25);
  fox.add(belly);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), furMat);
  head.position.set(0, 0.95, 0.35);
  head.castShadow = true;
  fox.add(head);

  // Snout
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 10), creamMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, 0.88, 0.68);
  fox.add(snout);

  // Nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), darkMat);
  nose.position.set(0, 0.88, 0.83);
  fox.add(nose);

  // Eyes
  [-0.13, 0.13].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), darkMat);
    eye.position.set(x, 0.98, 0.62);
    fox.add(eye);
  });

  // Ears
  [-0.22, 0.22].forEach((x) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 8), furMat);
    ear.position.set(x, 1.28, 0.3);
    ear.rotation.z = x > 0 ? -0.2 : 0.2;
    ear.castShadow = true;
    fox.add(ear);
  });

  // Tail
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 12), furMat);
  tail.position.set(0, 0.55, -0.55);
  tail.rotation.x = Math.PI / 2.4;
  tail.castShadow = true;
  fox.add(tail);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), creamMat);
  tailTip.position.set(0, 0.72, -0.95);
  fox.add(tailTip);

  // Scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 16), new THREE.MeshStandardMaterial({ color: 0xff6f91 }));
  scarf.position.set(0, 0.72, 0.32);
  scarf.rotation.x = Math.PI / 2;
  fox.add(scarf);

  // Simple legs
  const legMat = furMat;
  const legPositions = [[-0.2, 0.15, 0.25], [0.2, 0.15, 0.25], [-0.2, 0.15, -0.15], [0.2, 0.15, -0.15]];
  const legs = legPositions.map((p) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 8), legMat);
    leg.position.set(p[0], p[1], p[2]);
    leg.castShadow = true;
    fox.add(leg);
    return leg;
  });

  fox.userData.legs = legs;
  fox.userData.tail = tail;
  fox.castShadow = true;

  return fox;
}
