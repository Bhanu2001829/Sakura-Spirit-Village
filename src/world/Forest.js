import * as THREE from "three";

/**
 * Scatters tall cedar-style trees around the world, leaving the central
 * path corridor clear so the fox can always walk straight through.
 * Mirrors the framing trees in the shrine reference image.
 */
export function createForest(scene, {
    count = 70,
    xRange = [-42, 42],
    zRange = [8, -55],
    corridorHalfWidth = 4.2,
} = {}) {
    const group = new THREE.Group();

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7a4632, roughness: 0.95 });
    const foliageMats = [
        new THREE.MeshStandardMaterial({ color: 0x1f3d2b, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0x2d5a3d, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0x264a35, roughness: 0.9 }),
    ];

    let placed = 0;
    let attempts = 0;

    while (placed < count && attempts < count * 8) {
        attempts++;
        const x = THREE.MathUtils.randFloat(xRange[0], xRange[1]);
        const z = THREE.MathUtils.randFloat(zRange[1], zRange[0]);

        // Keep the walking corridor clear
        if (Math.abs(x) < corridorHalfWidth) continue;

        const tree = buildTree(trunkMat, foliageMats);
        tree.position.set(x, 0, z);
        tree.rotation.y = Math.random() * Math.PI * 2;
        const scale = THREE.MathUtils.randFloat(0.8, 1.5);
        tree.scale.setScalar(scale);

        group.add(tree);
        placed++;
    }

    scene.add(group);
    return group;
}

function buildTree(trunkMat, foliageMats) {
    const tree = new THREE.Group();

    const height = THREE.MathUtils.randFloat(8, 15);
    const trunkRadius = THREE.MathUtils.randFloat(0.35, 0.6);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkRadius * 0.7, trunkRadius, height, 7), trunkMat);
    trunk.position.y = height / 2;
    trunk.castShadow = true;
    tree.add(trunk);

    // Layered canopy clusters for a soft, painterly cedar silhouette
    const clusterCount = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < clusterCount; i++) {
        const mat = foliageMats[Math.floor(Math.random() * foliageMats.length)];
        const radius = THREE.MathUtils.randFloat(1.6, 2.6) * (1 - i * 0.12);
        const cluster = new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 8), mat);
        cluster.position.set(
            (Math.random() - 0.5) * 1.2,
            height * 0.55 + i * (height * 0.18),
            (Math.random() - 0.5) * 1.2
        );
        cluster.castShadow = true;
        tree.add(cluster);
    }

    return tree;
}