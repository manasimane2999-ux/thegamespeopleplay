import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js";
import { createRedCharacter } from "./red.js";
import { createBlueCharacter } from "./blue.js";
import { createGoldCharacter } from "./gold.js";
import { createGreenCharacter } from "./green.js";
import { createWhiteCharacter } from "./white.js";

const stage = document.querySelector("#stage");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090a0d);
scene.fog = new THREE.FogExp2(0x090a0d, 0.025);

const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 4.2, 16.2);
camera.lookAt(0, 3.1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.4 : 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
stage.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.04).texture;
pmrem.dispose();

scene.add(new THREE.HemisphereLight(0xc2d3ef, 0x131017, 1.45));
const key = new THREE.DirectionalLight(0xffdca4, 4.2);
key.position.set(-4.5, 9, 6);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -8;
key.shadow.camera.right = 8;
key.shadow.camera.top = 10;
key.shadow.camera.bottom = -3;
key.shadow.bias = -0.0002;
scene.add(key);
const coolFill = new THREE.DirectionalLight(0x9db8e2, 2.1);
coolFill.position.set(5, 5, -4);
scene.add(coolFill);
const softRim = new THREE.PointLight(0xffc26d, 28, 18, 2);
softRim.position.set(-3, 5.2, -2.8);
scene.add(softRim);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.27, metalness: 0.42 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.09;
floor.receiveShadow = true;
scene.add(floor);

const plinthGlow = new THREE.Mesh(
  new THREE.TorusGeometry(1.45, 0.018, 6, 64),
  new THREE.MeshBasicMaterial({ color: 0x967546, transparent: true, opacity: 0.48 }),
);
plinthGlow.rotation.x = Math.PI / 2;
plinthGlow.position.y = 0.04;
scene.add(plinthGlow);

const backdropRing = new THREE.Mesh(
  new THREE.TorusGeometry(4.55, 0.018, 6, 128),
  new THREE.MeshBasicMaterial({ color: 0x8c744f, transparent: true, opacity: 0.28 }),
);
backdropRing.position.set(0, 3.6, -2.7);
scene.add(backdropRing);

const builders = {
  red: createRedCharacter,
  blue: createBlueCharacter,
  gold: createGoldCharacter,
  green: createGreenCharacter,
  white: createWhiteCharacter,
};
const details = {
  red: { title: "RED · THE CHALLENGER", name: "The Challenger", description: "Expressive, emotional, always on the edge of action.", index: "01 / 05" },
  blue: { title: "BLUE · THE OBSERVER", name: "The Observer", description: "Quiet, watchful, strategic. Sees the shape of the whole board.", index: "02 / 05" },
  gold: { title: "GOLD · THE PLAYER", name: "The Player", description: "Theatrical, charismatic, and at home in the centre of attention.", index: "03 / 05" },
  green: { title: "GREEN · THE REALIST", name: "The Realist", description: "Reserved, grounded, and analytical. Moves only when the ground is clear.", index: "04 / 05" },
  white: { title: "WHITE · THE DREAMER", name: "The Dreamer", description: "Distant and imaginative, carrying a world no one else can see.", index: "05 / 05" },
};
const models = new Map();
let currentId = "blue";
let currentModel = null;
let spinning = false;
let dragging = false;
let moved = false;
let previousX = 0;
let previousY = 0;
let cameraDistance = 16.2;
let cameraTargetY = 3.1;
let targetRotation = 0;
const clock = new THREE.Clock();

function selectCharacter(id) {
  if (!builders[id]) return;
  currentId = id;
  if (currentModel) currentModel.visible = false;
  if (!models.has(id)) {
    const model = builders[id]();
    model.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    scene.add(model);
    models.set(id, model);
  }
  currentModel = models.get(id);
  currentModel.visible = true;
  if (!spinning) currentModel.rotation.y = targetRotation;
  const info = details[id];
  document.querySelector("#characterTitle").textContent = info.title;
  document.querySelector("#characterName").textContent = info.name;
  document.querySelector("#characterDescription").textContent = info.description;
  document.querySelector("#index").textContent = info.index;
  document.querySelectorAll(".character").forEach((button) => {
    button.classList.toggle("active", button.dataset.id === id);
  });
}

document.querySelectorAll(".character").forEach((button) => {
  button.addEventListener("click", () => selectCharacter(button.dataset.id));
});

function setView(view) {
  spinning = false;
  document.querySelector("#spin").classList.remove("active");
  document.querySelector("#spinState").textContent = "OFF";
  const angles = { front: 0, side: Math.PI / 2, back: Math.PI };
  targetRotation = angles[view] ?? 0;
  document.querySelectorAll(".view-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
}

document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
document.querySelector("#spin").addEventListener("click", () => {
  spinning = !spinning;
  document.querySelector("#spin").classList.toggle("active", spinning);
  document.querySelector("#spinState").textContent = spinning ? "ON" : "OFF";
  document.querySelectorAll(".view-button").forEach((button) => button.classList.remove("active"));
  if (!spinning && currentModel) targetRotation = currentModel.rotation.y;
});

renderer.domElement.addEventListener("pointerdown", (event) => {
  dragging = true;
  moved = false;
  previousX = event.clientX;
  previousY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
  renderer.domElement.style.cursor = "grabbing";
});
renderer.domElement.addEventListener("pointermove", (event) => {
  if (!dragging || !currentModel) return;
  const dx = event.clientX - previousX;
  const dy = event.clientY - previousY;
  if (Math.abs(dx) + Math.abs(dy) > 1) moved = true;
  currentModel.rotation.y += dx * 0.009;
  cameraTargetY = THREE.MathUtils.clamp(cameraTargetY + dy * 0.009, 2.1, 4.5);
  targetRotation = currentModel.rotation.y;
  previousX = event.clientX;
  previousY = event.clientY;
});
function finishDrag() {
  dragging = false;
  renderer.domElement.style.cursor = "grab";
}
renderer.domElement.addEventListener("pointerup", finishDrag);
renderer.domElement.addEventListener("pointercancel", finishDrag);
renderer.domElement.addEventListener("pointerleave", finishDrag);
renderer.domElement.addEventListener("wheel", (event) => {
  event.preventDefault();
  cameraDistance = THREE.MathUtils.clamp(cameraDistance + event.deltaY * 0.009, 10, 23);
}, { passive: false });
renderer.domElement.style.cursor = "grab";

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.4 : 1.8));
  renderer.setSize(innerWidth, innerHeight);
}
window.addEventListener("resize", resize);

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (currentModel) {
    if (spinning && !dragging) currentModel.rotation.y += dt * 0.34;
    else if (!dragging) {
      currentModel.rotation.y = THREE.MathUtils.damp(currentModel.rotation.y, targetRotation, 7, dt);
    }
  }
  camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraDistance, 5, dt);
  const lookY = THREE.MathUtils.damp(camera.position.y, cameraTargetY + 1.1, 5, dt);
  camera.position.y = lookY;
  camera.lookAt(0, cameraTargetY, 0);
  renderer.render(scene, camera);
}

selectCharacter(currentId);
animate();
requestAnimationFrame(() => document.querySelector("#loading").classList.add("done"));
