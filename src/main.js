import * as THREE from "three";
import { createVillage } from "./world/Village.js";
import { createGirl } from "./player/Girl.js";
import { Controls } from "./player/Controls.js";
import { SakuraParticles } from "./effects/SakuraParticles.js";
import { Fireflies } from "./effects/Fireflies.js";
import { spawnSpirits, updateSpirits } from "./spirits/Spirits.js";
import { QuestSystem } from "./systems/QuestSystem.js";
import { SpiritSense } from "./systems/Interaction.js";
import { createLightShafts } from "./effects/LightShafts.js";
// ---------- Scene ----------
const scene = new THREE.Scene();
scene.background = new THREE.Color("#1B2A41");
scene.fog = new THREE.FogExp2(0x1b2a41, 0.028);

// ---------- Camera ----------
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 4.2, 6.5);

// ---------- Renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// ---------- Lighting ----------
const moonLight = new THREE.DirectionalLight(0xcdd9ff, 0.9);
moonLight.position.set(-8, 12, 6);
moonLight.castShadow = true;
moonLight.shadow.mapSize.set(1024, 1024);
moonLight.shadow.camera.left = -20;
moonLight.shadow.camera.right = 20;
moonLight.shadow.camera.top = 20;
moonLight.shadow.camera.bottom = -20;
scene.add(moonLight);

const ambient = new THREE.AmbientLight(0x4a5a7a, 0.6);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(0x8899cc, 0x223322, 0.4);
scene.add(hemi);

// ---------- World ----------
const { lanterns } = createVillage(scene);

// ---------- Player ----------
const fox = createGirl();
fox.position.set(0, 0, 6);
scene.add(fox);

const controls = new Controls(fox, camera);

// ---------- Effects ----------
const sakura = new SakuraParticles(scene, 400);
const fireflies = new Fireflies(scene, 25);

createLightShafts(scene, new THREE.Vector3(0, 0, -38), 7, 14);

// ---------- Spirit Sense ability (press E) ----------
const spiritSense = new SpiritSense(scene, fox, () => ({ spirits, lanterns }));

// ---------- Spirits & Quest ----------
const TOTAL_SPIRITS = 5;
const spirits = spawnSpirits(scene, TOTAL_SPIRITS);
const quest = new QuestSystem(spirits, TOTAL_SPIRITS, () => {
  sakura.burst();
  lanterns.forEach((l) => {
    l.userData.light.intensity = 3;
    l.userData.bodyMat.emissiveIntensity = 1.2;
  });
});

// ---------- Resize ----------
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Loading screen ----------
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").classList.add("hidden");
  }, 600);
});
// Fallback in case 'load' already fired
setTimeout(() => document.getElementById("loading-screen")?.classList.add("hidden"), 1500);

// ---------- Game loop ----------
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.1);
  const elapsed = clock.getElapsedTime();

  controls.update(delta);
  sakura.update(delta, elapsed);
  fireflies.update(elapsed);
  updateSpirits(spirits, elapsed);
  quest.checkCollisions(fox.position, 1.1);

  renderer.render(scene, camera);
}

animate();
