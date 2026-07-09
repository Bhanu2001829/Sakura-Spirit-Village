import * as THREE from "three";

/**
 * Spirit Sense ability (E key). Sends out a visual pulse ring from the fox
 * and makes nearby spirits/lanterns glow brighter for a moment, per the
 * "Spirit Sense" ability described in the original game doc.
 */
export class SpiritSense {
    constructor(scene, fox, getTargets, radius = 9, cooldownMs = 1800) {
        this.scene = scene;
        this.fox = fox;
        this.getTargets = getTargets; // () => ({ spirits, lanterns })
        this.radius = radius;
        this.cooldownMs = cooldownMs;
        this.lastUsed = -Infinity;

        window.addEventListener("keydown", (e) => {
            if (e.key.toLowerCase() === "e") this.activate();
        });
    }

    activate() {
        const now = performance.now();
        if (now - this.lastUsed < this.cooldownMs) return; // still on cooldown
        this.lastUsed = now;

        createPulseRing(this.scene, this.fox.position);

        const { spirits = [], lanterns = [] } = this.getTargets();
        const foxPos = this.fox.position;

        spirits.forEach((s) => {
            if (s.userData.collected) return;
            if (foxPos.distanceTo(s.position) > this.radius) return;
            const body = s.children[0];
            if (body?.material) pulseEmissive(body.material, 1.8, 1000);
        });

        lanterns.forEach((l) => {
            if (foxPos.distanceTo(l.position) > this.radius) return;
            if (l.userData.bodyMat) pulseEmissive(l.userData.bodyMat, 1.4, 1000);
            if (l.userData.light) pulseLightIntensity(l.userData.light, 2.2, 1000);
        });
    }
}

/** Expanding, fading ring on the ground where the fox activated Spirit Sense */
function createPulseRing(scene, position) {
    const geometry = new THREE.RingGeometry(0.1, 0.35, 40);
    const material = new THREE.MeshBasicMaterial({
        color: 0xffb7c5,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        depthWrite: false,
    });
    const ring = new THREE.Mesh(geometry, material);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(position.x, 0.06, position.z);
    scene.add(ring);

    const duration = 900;
    const start = performance.now();

    function step(now) {
        const t = (now - start) / duration;
        if (t >= 1) {
            scene.remove(ring);
            geometry.dispose();
            material.dispose();
            return;
        }
        const scale = 0.2 + t * 9;
        ring.scale.set(scale, scale, scale);
        material.opacity = 0.6 * (1 - t);
        requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/** Briefly spikes a material's emissiveIntensity, then eases back to its original value */
function pulseEmissive(material, peak, duration) {
    const base = material.emissiveIntensity ?? 0.4;
    const start = performance.now();

    function step(now) {
        const t = (now - start) / duration;
        if (t >= 1) {
            material.emissiveIntensity = base;
            return;
        }
        material.emissiveIntensity = base + (peak - base) * Math.sin(t * Math.PI);
        requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/** Same idea as pulseEmissive but for a PointLight's intensity */
function pulseLightIntensity(light, peak, duration) {
    const base = light.intensity;
    const start = performance.now();

    function step(now) {
        const t = (now - start) / duration;
        if (t >= 1) {
            light.intensity = base;
            return;
        }
        light.intensity = base + (peak - base) * Math.sin(t * Math.PI);
        requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}