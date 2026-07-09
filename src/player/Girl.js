import * as THREE from "three";

/**
 * Builds an enhanced, highly-stylized anime girl (Yui) using refined primitives.
 * Keeps structural compatibility with existing leg and tail animation hooks.
 */
export function createGirl() {
    const girl = new THREE.Group();

    // ---------- Materials (Color Palette Tuned for Anime Aesthetic) ----------
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe5cc, roughness: 0.5 }); // Soft anime skin tone
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x4a3728, roughness: 0.6 }); // Rich chestnut hair
    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0xffa3b1, roughness: 0.7 }); // Pastel sakura pink
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x3d4a66, roughness: 0.7 }); // Deep navy pleated look
    const sockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }); // Pure white socks
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x9e2a2b, roughness: 0.5 }); // Uwabaki style red shoes
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xff4d6d, roughness: 0.5 }); // Vibrant ribbon red
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x241911, roughness: 0.2 });
    const eyeHighlightMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.2 });
    const blushMat = new THREE.MeshStandardMaterial({
        color: 0xff758f, roughness: 1.0, transparent: true, opacity: 0.4
    });

    // ---------- Legs & Shoes ----------
    const legs = [];
    [-0.14, 0.14].forEach((x) => {
        const legGroup = new THREE.Group();
        legGroup.position.set(x, 0.4, 0);

        // Upper leg (Skin)
        const upperLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.2, 4, 8), skinMat);
        upperLeg.position.y = 0.1;
        upperLeg.castShadow = true;
        legGroup.add(upperLeg);

        // Knee-high Socks
        const sock = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.24, 4, 8), sockMat);
        sock.position.y = -0.1;
        sock.castShadow = true;
        legGroup.add(sock);

        // Cute Rounded Shoes
        const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), shoeMat);
        shoe.scale.set(1, 0.8, 1.4); // Elongate for a cartoon foot shape
        shoe.position.set(0, -0.22, 0.04);
        shoe.castShadow = true;
        legGroup.add(shoe);

        girl.add(legGroup);
        legs.push(legGroup); // Controls.js will bob this entire group
    });

    // ---------- Outfit (Skirt & Oversized Hoodie) ----------
    // Flared Pleated Skirt
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 0.35, 16), skirtMat);
    skirt.position.y = 0.75;
    skirt.castShadow = true;
    girl.add(skirt);

    // Chunky Hoodie Torso
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.4, 12), hoodieMat);
    torso.position.y = 1.1;
    torso.castShadow = true;
    girl.add(torso);

    // Hoodie Bottom Band Hem
    const hoodieHem = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 8, 16), hoodieMat);
    hoodieHem.position.y = 0.9;
    hoodieHem.rotation.x = Math.PI / 2;
    girl.add(hoodieHem);

    // Cute Oversized Bow on the chest
    const chestBowGroup = new THREE.Group();
    chestBowGroup.position.set(0, 1.2, 0.24);
    [-0.06, 0.06].forEach((x) => {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), accentMat);
        wing.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2;
        wing.rotation.x = Math.PI / 6;
        wing.position.x = x;
        chestBowGroup.add(wing);
    });
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), accentMat);
    chestBowGroup.add(bowKnot);
    girl.add(chestBowGroup);

    // ---------- Cute Droopy Arms ----------
    [-0.32, 0.32].forEach((x) => {
        const armGroup = new THREE.Group();
        armGroup.position.set(x, 1.18, 0);

        // Oversized puffy sleeve
        const sleeve = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), hoodieMat);
        sleeve.scale.set(1, 1.8, 1);
        sleeve.rotation.z = x > 0 ? -0.2 : 0.2;
        sleeve.position.y = -0.12;
        sleeve.castShadow = true;
        armGroup.add(sleeve);

        // Tiny peeking hands out of sleeve
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), skinMat);
        hand.position.set(x > 0 ? -0.02 : 0.02, -0.28, 0.03);
        armGroup.add(hand);

        girl.add(armGroup);
    });

    // ---------- Head & Face (The Core Anime Look) ----------
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.55;

    // Head base (slightly flattened sphere for chubbier anime cheeks)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 18), skinMat);
    head.scale.set(1.05, 0.95, 1);
    head.castShadow = true;
    headGroup.add(head);

    // Anime Eyes (Large disks with distinctive white highlights)
    [-0.12, 0.12].forEach((x) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), eyeMat);
        eye.scale.set(1, 1.4, 0.3); // Tall anime eyes
        eye.position.set(x, 0.02, 0.28);
        eye.rotation.y = x > 0 ? 0.1 : -0.1;

        // Eye Highlight Sparkle (Essential for life/expression!)
        const sparkle = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), eyeHighlightMat);
        sparkle.position.set(x > 0 ? 0.02 : -0.01, 0.03, 0.05);
        eye.add(sparkle);

        headGroup.add(eye);

        // Oval soft blushes
        const blush = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), blushMat);
        blush.position.set(x * 1.4, -0.08, 0.29);
        blush.rotation.y = x > 0 ? 0.15 : -0.15;
        headGroup.add(blush);
    });

    // ---------- Stylized Hair System ----------
    // Main Hair Helmet Cap
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 16), hairMat);
    hairCap.position.set(0, 0.04, -0.02);
    hairCap.scale.set(1.03, 1.05, 1.05);
    headGroup.add(hairCap);

    // Front Blunt Cut Anime Bangs
    const bangs = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.22, 4), hairMat);
    bangs.position.set(0, 0.18, 0.18);
    bangs.rotation.x = 0.6;
    headGroup.add(bangs);

    // Long Side Strands framing the face
    [-0.3, 0.3].forEach((x) => {
        const strand = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.25, 4, 8), hairMat);
        strand.position.set(x, -0.08, 0.16);
        strand.rotation.z = x > 0 ? -0.1 : 0.1;
        strand.rotation.x = 0.1;
        strand.castShadow = true;
        headGroup.add(strand);
    });

    // ---------- Hair Twin-Ponytails (Animated via userData.tail) ----------
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.1, -0.26); // Anchored to back of head

    // Giant Cute Ribbon Bow pinning the hair together
    const hairBowGroup = new THREE.Group();
    [-0.15, 0.15].forEach((x) => {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 4), accentMat);
        wing.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2;
        wing.position.x = x;
        hairBowGroup.add(wing);
    });
    hairGroup.add(hairBowGroup);

    // Left & Right Ponytails
    [-0.26, 0.26].forEach((x) => {
        const ponytail = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.45, 4, 8), hairMat);
        ponytail.position.set(x, -0.28, -0.05);
        ponytail.rotation.z = x > 0 ? -0.15 : 0.15;
        ponytail.rotation.x = 0.2; // Curve backward gently
        ponytail.castShadow = true;
        hairGroup.add(ponytail);
    });

    headGroup.add(hairGroup);
    girl.add(headGroup);

    // ---------- System Wiring ----------
    girl.userData.legs = legs;
    girl.userData.tail = hairGroup; // Existing sway code hooks into this group seamlessly!

    // Enable global shadows
    girl.traverse((node) => {
        if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
        }
    });

    return girl;
}