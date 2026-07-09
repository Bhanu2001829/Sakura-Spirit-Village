// import * as THREE from "three";
//
// /**
//  * Builds the static village world: ground, sakura tree, torii gate, lanterns.
//  * Returns references the rest of the game needs (lantern list, tree, bounds).
//  */
// export function createVillage(scene) {
//   const group = new THREE.Group();
//
//   // ---------- Ground ----------
//   const groundGeo = new THREE.CircleGeometry(40, 64);
//   const groundMat = new THREE.MeshStandardMaterial({ color: 0x6ba368, roughness: 1 });
//   const ground = new THREE.Mesh(groundGeo, groundMat);
//   ground.rotation.x = -Math.PI / 2;
//   ground.receiveShadow = true;
//   group.add(ground);
//
//   // ---------- Stone path ----------
//   const pathMat = new THREE.MeshStandardMaterial({ color: 0xcfc3a8, roughness: 0.9 });
//   for (let i = 0; i < 14; i++) {
//     const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.15, 8), pathMat);
//     stone.position.set(Math.sin(i * 0.3) * 1.5, 0.05, -i * 2.2 + 4);
//     stone.receiveShadow = true;
//     group.add(stone);
//   }
//
//   // ---------- Sakura Tree ----------
//   const tree = buildSakuraTree();
//   tree.position.set(0, 0, -22);
//   group.add(tree);
//
//   // ---------- Torii Gate ----------
//   const torii = buildToriiGate();
//   torii.position.set(0, 0, -10);
//   group.add(torii);
//
//   // ---------- Lanterns ----------
//   const lanterns = [];
//   const lanternPositions = [
//     [-3, 0, -2], [3, 0, -2],
//     [-4, 0, -14], [4, 0, -14],
//     [-2.5, 0, -20], [2.5, 0, -20],
//   ];
//   lanternPositions.forEach((p) => {
//     const lantern = buildLantern();
//     lantern.position.set(p[0], p[1], p[2]);
//     group.add(lantern);
//     lanterns.push(lantern);
//   });
//
//   scene.add(group);
//
//   return { group, tree, lanterns };
// }
//
// function buildSakuraTree() {
//   const tree = new THREE.Group();
//
//   const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4033, roughness: 0.9 });
//   const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.7, 5, 8), trunkMat);
//   trunk.position.y = 2.5;
//   trunk.castShadow = true;
//   tree.add(trunk);
//
//   const blossomMat = new THREE.MeshStandardMaterial({
//     color: 0xffb7c5,
//     roughness: 0.8,
//     emissive: 0xff6f91,
//     emissiveIntensity: 0.05,
//   });
//
//   const blossomPositions = [
//     [0, 6, 0, 3.2], [1.8, 5.2, 1.2, 2.2], [-1.8, 5.2, -1, 2.2],
//     [1.5, 6.5, -1.5, 2], [-1.5, 6.8, 1.3, 2],
//   ];
//   blossomPositions.forEach((b) => {
//     const blossom = new THREE.Mesh(new THREE.SphereGeometry(b[3], 12, 12), blossomMat);
//     blossom.position.set(b[0], b[1], b[2]);
//     blossom.castShadow = true;
//     tree.add(blossom);
//   });
//
//   tree.userData.blossomMat = blossomMat;
//   return tree;
// }
//
// function buildToriiGate() {
//   const torii = new THREE.Group();
//   const mat = new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.7 });
//
//   const legGeo = new THREE.CylinderGeometry(0.25, 0.25, 4, 8);
//   const legL = new THREE.Mesh(legGeo, mat);
//   legL.position.set(-2.2, 2, 0);
//   const legR = new THREE.Mesh(legGeo, mat);
//   legR.position.set(2.2, 2, 0);
//
//   const topBarGeo = new THREE.BoxGeometry(5.4, 0.35, 0.5);
//   const topBar = new THREE.Mesh(topBarGeo, mat);
//   topBar.position.set(0, 4.1, 0);
//
//   const underBarGeo = new THREE.BoxGeometry(5, 0.25, 0.35);
//   const underBar = new THREE.Mesh(underBarGeo, mat);
//   underBar.position.set(0, 3.6, 0);
//
//   [legL, legR, topBar, underBar].forEach((m) => (m.castShadow = true));
//   torii.add(legL, legR, topBar, underBar);
//   return torii;
// }
//
// function buildLantern() {
//   const lantern = new THREE.Group();
//
//   const postMat = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.8 });
//   const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), postMat);
//   post.position.y = 0.8;
//   lantern.add(post);
//
//   const bodyMat = new THREE.MeshStandardMaterial({
//     color: 0xff9f43,
//     emissive: 0xff9f43,
//     emissiveIntensity: 0.6,
//     roughness: 0.5,
//   });
//   const body = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 10), bodyMat);
//   body.position.y = 1.75;
//   lantern.add(body);
//
//   const light = new THREE.PointLight(0xffb060, 1.2, 6, 2);
//   light.position.y = 1.75;
//   lantern.add(light);
//
//   lantern.userData.bodyMat = bodyMat;
//   lantern.userData.light = light;
//   return lantern;
// }
import * as THREE from "three";
import { createForest } from "./Forest.js";
import { createShrine } from "./Shrine.js";

/**
 * Builds the static village world: ground, path, torii gate, paper
 * lanterns, sakura tree (the night intro area) — plus the extended
 * approach path, dense forest, and Forgotten Shrine further down the
 * path (the misty second zone).
 *
 * Returns references the rest of the game needs: combined lantern list
 * (for Spirit Sense), the tree, and the shrine group.
 */
export function createVillage(scene) {
  const group = new THREE.Group();

  // ---------- Ground ----------
  const groundGeo = new THREE.CircleGeometry(55, 64);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x6ba368, roughness: 1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = -10;
  ground.receiveShadow = true;
  group.add(ground);

  // ---------- Stone path (extended all the way to the shrine) ----------
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xcfc3a8, roughness: 0.9 });
  const pathStoneCount = 24;
  for (let i = 0; i < pathStoneCount; i++) {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.15, 8), pathMat);
    stone.position.set(Math.sin(i * 0.3) * 1.5, 0.05, -i * 2.2 + 4);
    stone.receiveShadow = true;
    group.add(stone);
  }

  // ---------- Sakura Tree (village intro area) ----------
  const tree = buildSakuraTree();
  tree.position.set(0, 0, -22);
  group.add(tree);

  // ---------- Torii Gate (village intro area) ----------
  const torii = buildToriiGate();
  torii.position.set(0, 0, -10);
  group.add(torii);

  // ---------- Paper lanterns (village intro area) ----------
  const lanterns = [];
  const lanternPositions = [
    [-3, 0, -2], [3, 0, -2],
    [-4, 0, -14], [4, 0, -14],
    [-2.5, 0, -20], [2.5, 0, -20],
  ];
  lanternPositions.forEach((p) => {
    const lantern = buildLantern();
    lantern.position.set(p[0], p[1], p[2]);
    group.add(lantern);
    lanterns.push(lantern);
  });

  scene.add(group);

  // ---------- Forgotten Shrine zone (further down the path) ----------
  const shrinePosition = new THREE.Vector3(0, 0, -42);
  createForest(scene, {
    count: 70,
    xRange: [-42, 42],
    zRange: [8, -58],
    corridorHalfWidth: 4.2,
  });
  const { shrineGroup, stoneLanterns } = createShrine(scene, shrinePosition);

  // Merge both lantern types so Spirit Sense and other systems treat
  // them identically — each has { userData: { bodyMat, light } }.
  const allLanterns = [...lanterns, ...stoneLanterns];

  return { group, tree, lanterns: allLanterns, shrineGroup };
}

function buildSakuraTree() {
  const tree = new THREE.Group();

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4033, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.7, 5, 8), trunkMat);
  trunk.position.y = 2.5;
  trunk.castShadow = true;
  tree.add(trunk);

  const blossomMat = new THREE.MeshStandardMaterial({
    color: 0xffb7c5,
    roughness: 0.8,
    emissive: 0xff6f91,
    emissiveIntensity: 0.05,
  });

  const blossomPositions = [
    [0, 6, 0, 3.2], [1.8, 5.2, 1.2, 2.2], [-1.8, 5.2, -1, 2.2],
    [1.5, 6.5, -1.5, 2], [-1.5, 6.8, 1.3, 2],
  ];
  blossomPositions.forEach((b) => {
    const blossom = new THREE.Mesh(new THREE.SphereGeometry(b[3], 12, 12), blossomMat);
    blossom.position.set(b[0], b[1], b[2]);
    blossom.castShadow = true;
    tree.add(blossom);
  });

  tree.userData.blossomMat = blossomMat;
  return tree;
}

function buildToriiGate() {
  const torii = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.7 });

  const legGeo = new THREE.CylinderGeometry(0.25, 0.25, 4, 8);
  const legL = new THREE.Mesh(legGeo, mat);
  legL.position.set(-2.2, 2, 0);
  const legR = new THREE.Mesh(legGeo, mat);
  legR.position.set(2.2, 2, 0);

  const topBarGeo = new THREE.BoxGeometry(5.4, 0.35, 0.5);
  const topBar = new THREE.Mesh(topBarGeo, mat);
  topBar.position.set(0, 4.1, 0);

  const underBarGeo = new THREE.BoxGeometry(5, 0.25, 0.35);
  const underBar = new THREE.Mesh(underBarGeo, mat);
  underBar.position.set(0, 3.6, 0);

  [legL, legR, topBar, underBar].forEach((m) => (m.castShadow = true));
  torii.add(legL, legR, topBar, underBar);
  return torii;
}

function buildLantern() {
  const lantern = new THREE.Group();

  const postMat = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.8 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), postMat);
  post.position.y = 0.8;
  lantern.add(post);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xff9f43,
    emissive: 0xff9f43,
    emissiveIntensity: 0.6,
    roughness: 0.5,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 10), bodyMat);
  body.position.y = 1.75;
  lantern.add(body);

  const light = new THREE.PointLight(0xffb060, 1.2, 6, 2);
  light.position.y = 1.75;
  lantern.add(light);

  lantern.userData.bodyMat = bodyMat;
  lantern.userData.light = light;
  return lantern;
}