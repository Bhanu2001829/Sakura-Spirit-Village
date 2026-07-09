import * as THREE from "three";

/**
 * Builds the Forgotten Shrine: a wooden hall with a layered green hip
 * roof, flanking wings, entrance steps, and a soft interior glow — plus
 * the stone lantern path leading up to it. Returns the shrine group and
 * a flat list of "lanterns" (same shape as village paper lanterns:
 * { userData: { bodyMat, light } }) so Spirit Sense and other systems
 * can treat both lantern types identically.
 */
export function createShrine(scene, position = new THREE.Vector3(0, 0, -42)) {
    const shrineGroup = buildShrineBuilding();
    shrineGroup.position.copy(position);
    scene.add(shrineGroup);

    const stoneLanterns = buildLanternPath(scene, position);

    return { shrineGroup, stoneLanterns };
}

function buildShrineBuilding() {
    const group = new THREE.Group();

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9a978c, roughness: 1 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b1f1f, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x2f4d3a, roughness: 0.7 });
    const wingRoofMat = new THREE.MeshStandardMaterial({ color: 0x35573f, roughness: 0.7 });
    const windowMat = new THREE.MeshStandardMaterial({
        color: 0xffcf8a,
        emissive: 0xffb060,
        emissiveIntensity: 0.9,
        roughness: 0.4,
    });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 0.4, roughness: 0.4 });

    // ---------- Steps ----------
    for (let i = 0; i < 4; i++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(7 - i * 0.4, 0.25, 0.9), stoneMat);
        step.position.set(0, 0.12 + i * 0.25, 4.5 - i * 0.9);
        step.receiveShadow = true;
        group.add(step);
    }

    // ---------- Platform ----------
    const platform = new THREE.Mesh(new THREE.BoxGeometry(9, 0.6, 7), stoneMat);
    platform.position.set(0, 1.1, 0.5);
    platform.receiveShadow = true;
    group.add(platform);

    // ---------- Main hall walls ----------
    const hall = new THREE.Mesh(new THREE.BoxGeometry(7, 3.6, 5.5), woodMat);
    hall.position.set(0, 3.1, 0.5);
    hall.castShadow = true;
    group.add(hall);

    // Glowing window strip
    const window1 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.4, 0.1), windowMat);
    window1.position.set(0, 3.2, 3.26);
    group.add(window1);

    // ---------- Main roof (layered hip roof, pyramid-style) ----------
    const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 1.6, 4), roofMat);
    lowerRoof.rotation.y = Math.PI / 4;
    lowerRoof.position.set(0, 5.3, 0.5);
    lowerRoof.castShadow = true;
    group.add(lowerRoof);

    const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(4.3, 2.1, 4), roofMat);
    upperRoof.rotation.y = Math.PI / 4;
    upperRoof.position.set(0, 6.7, 0.5);
    upperRoof.castShadow = true;
    group.add(upperRoof);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), goldMat);
    finial.position.set(0, 7.9, 0.5);
    group.add(finial);

    // ---------- Flanking wings ----------
    [-1, 1].forEach((side) => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 3.4), woodMat);
        wing.position.set(side * 5.6, 2, 1.2);
        wing.castShadow = true;
        group.add(wing);

        const wingWindow = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 0.08), windowMat);
        wingWindow.position.set(side * 5.6, 2.1, 2.95);
        group.add(wingWindow);

        const wingRoof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.3, 4), wingRoofMat);
        wingRoof.rotation.y = Math.PI / 4;
        wingRoof.position.set(side * 5.6, 3.6, 1.2);
        wingRoof.castShadow = true;
        group.add(wingRoof);
    });

    // ---------- Soft interior glow so the shrine reads clearly through fog ----------
    const glow = new THREE.PointLight(0x9fd8c9, 1.6, 26, 2);
    glow.position.set(0, 5, 2);
    group.add(glow);

    const warmGlow = new THREE.PointLight(0xffb060, 1, 10, 2);
    warmGlow.position.set(0, 3.2, 3.5);
    group.add(warmGlow);

    return group;
}

/** Builds a single stone lantern (stacked stone, warm light inside) */
function buildStoneLantern() {
    const lantern = new THREE.Group();

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8a8a82, roughness: 1 });
    const glowMat = new THREE.MeshStandardMaterial({
        color: 0xffcf8a,
        emissive: 0xffb060,
        emissiveIntensity: 0.7,
        roughness: 0.5,
    });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.3, 8), stoneMat);
    base.position.y = 0.15;
    lantern.add(base);

    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.9, 8), stoneMat);
    pedestal.position.y = 0.75;
    lantern.add(pedestal);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), stoneMat);
    housing.position.y = 1.35;
    lantern.add(housing);

    const window = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.05), glowMat);
    window.position.set(0, 1.35, 0.28);
    lantern.add(window);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.4, 4), stoneMat);
    cap.rotation.y = Math.PI / 4;
    cap.position.y = 1.8;
    lantern.add(cap);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), stoneMat);
    finial.position.y = 2.05;
    lantern.add(finial);

    const light = new THREE.PointLight(0xffb060, 0.7, 5, 2);
    light.position.y = 1.35;
    lantern.add(light);

    lantern.userData.bodyMat = glowMat;
    lantern.userData.light = light;
    return lantern;
}

/** Places stone lanterns in pairs along the path leading up to the shrine */
function buildLanternPath(scene, shrinePosition) {
    const lanterns = [];
    const startZ = 6; // just past the sakura tree area
    const endZ = shrinePosition.z + 8;
    const spacing = 5;
    const sideOffset = 3.2;

    for (let z = startZ; z > endZ; z -= spacing) {
        [-1, 1].forEach((side) => {
            const lantern = buildStoneLantern();
            lantern.position.set(side * sideOffset, 0, z);
            scene.add(lantern);
            lanterns.push(lantern);
        });
    }

    return lanterns;
}