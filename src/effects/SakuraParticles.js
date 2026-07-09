import * as THREE from "three";

/**
 * Falling sakura petals using THREE.Points for performance.
 * intensity(1.0) can be increased later to power the "bloom moment".
 */
export class SakuraParticles {
  constructor(scene, count = 400) {
    this.count = count;
    this.spread = 26;
    this.intensity = 1;

    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const drift = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * this.spread * 2;
      positions[i * 3 + 1] = Math.random() * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * this.spread * 2 - 8;
      speeds[i] = 0.5 + Math.random() * 0.8;
      drift[i] = Math.random() * Math.PI * 2;
    }

    this.speeds = speeds;
    this.drift = drift;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffb7c5,
      size: 0.18,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });

    this.points = new THREE.Points(geometry, material);
    scene.add(this.points);
  }

  update(delta, elapsed) {
    const positions = this.points.geometry.attributes.position.array;
    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      positions[idx + 1] -= this.speeds[i] * delta * this.intensity;
      positions[idx] += Math.sin(elapsed + this.drift[i]) * 0.15 * delta;

      if (positions[idx + 1] < 0) {
        positions[idx + 1] = 12 + Math.random() * 4;
        positions[idx] = (Math.random() - 0.5) * this.spread * 2;
        positions[idx + 2] = (Math.random() - 0.5) * this.spread * 2 - 8;
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }

  /** Called during the "tree blooms" transformation to intensify the effect */
  burst() {
    this.intensity = 3;
    setTimeout(() => (this.intensity = 1), 4000);
  }
}
