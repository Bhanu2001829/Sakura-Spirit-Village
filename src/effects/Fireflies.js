import * as THREE from "three";

/**
 * Small glowing spheres that bob and drift near the ground,
 * giving the forest areas a magical night-time feel.
 */
export class Fireflies {
  constructor(scene, count = 25) {
    this.group = new THREE.Group();
    this.fireflies = [];

    const geometry = new THREE.SphereGeometry(0.045, 6, 6);
    const material = new THREE.MeshBasicMaterial({ color: 0xffffaa });

    for (let i = 0; i < count; i++) {
      const fly = new THREE.Mesh(geometry, material);
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 16;
      fly.position.set(Math.cos(angle) * radius, 0.5 + Math.random() * 2, Math.sin(angle) * radius - 10);
      fly.userData.base = fly.position.clone();
      fly.userData.offset = Math.random() * Math.PI * 2;
      this.group.add(fly);
      this.fireflies.push(fly);
    }

    scene.add(this.group);
  }

  update(elapsed) {
    this.fireflies.forEach((fly, i) => {
      const b = fly.userData.base;
      const o = fly.userData.offset;
      fly.position.x = b.x + Math.sin(elapsed * 0.5 + o) * 0.8;
      fly.position.y = b.y + Math.sin(elapsed * 1.3 + o) * 0.4;
      fly.position.z = b.z + Math.cos(elapsed * 0.4 + o) * 0.8;
    });
  }
}
