import * as THREE from "three";

/**
 * Approximates volumetric sunbeams using translucent, additive-blended
 * cones tilted through the canopy — a cheap but effective stand-in for
 * real volumetric lighting, matching the shafts in the reference image.
 */
export function createLightShafts(scene, center = new THREE.Vector3(0, 0, -38), count = 7, radius = 14) {
    const group = new THREE.Group();

    for (let i = 0; i < count; i++) {
        const material = new THREE.MeshBasicMaterial({
            color: 0xcfe8e0,
            transparent: true,
            opacity: 0.05 + Math.random() * 0.04,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        const height = THREE.MathUtils.randFloat(16, 24);
        const topRadius = THREE.MathUtils.randFloat(1.2, 2.4);
        const geometry = new THREE.CylinderGeometry(0.05, topRadius, height, 8, 1, true);
        const shaft = new THREE.Mesh(geometry, material);

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * radius;
        shaft.position.set(
            center.x + Math.cos(angle) * dist,
            height / 2 - 1,
            center.z + Math.sin(angle) * dist
        );

        shaft.rotation.z = THREE.MathUtils.degToRad(THREE.MathUtils.randFloat(-14, 14));
        shaft.rotation.x = THREE.MathUtils.degToRad(THREE.MathUtils.randFloat(-8, 8));

        group.add(shaft);
    }

    scene.add(group);
    return group;
}