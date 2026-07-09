import * as THREE from "three";

const SPIRIT_TYPES = [
  { color: 0xffffff, label: "bunny" },
  { color: 0x87ceeb, label: "bird" },
  { color: 0xffd166, label: "cat" },
];

/**
 * Spawns simple glowing capsule creatures around the village that the
 * fox can walk into to "wake" and collect. Swap the geometry for real
 * .glb models later without touching QuestSystem.
 */
export function spawnSpirits(scene, count = 5) {
  const spirits = [];
  const positions = [
    [-6, -6], [5, -8], [-4, -16], [4, -18], [0, -25],
  ];

  for (let i = 0; i < count; i++) {
    const type = SPIRIT_TYPES[i % SPIRIT_TYPES.length];
    const group = new THREE.Group();

    const mat = new THREE.MeshStandardMaterial({
      color: type.color,
      emissive: type.color,
      emissiveIntensity: 0.4,
      roughness: 0.6,
    });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), mat);
    body.position.y = 0.4;
    group.add(body);

    const glow = new THREE.PointLight(type.color, 0.8, 3);
    glow.position.y = 0.5;
    group.add(glow);

    const [x, z] = positions[i] || [Math.random() * 20 - 10, -Math.random() * 25];
    group.position.set(x, 0, z);
    group.userData.collected = false;
    group.userData.bobOffset = Math.random() * Math.PI * 2;

    scene.add(group);
    spirits.push(group);
  }

  return spirits;
}

export function updateSpirits(spirits, elapsed) {
  spirits.forEach((s) => {
    if (s.userData.collected) return;
    s.position.y = 0.15 + Math.sin(elapsed * 2 + s.userData.bobOffset) * 0.12;
    s.rotation.y += 0.01;
  });
}
