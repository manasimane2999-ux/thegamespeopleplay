import { createRobedFigure, birdHead, material, mesh, THREE } from "./shared.js";

const config = {
  name: "The Realist",
  title: "GREEN · THE REALIST",
  description: "Reserved, grounded, and analytical. Moves only when the ground is clear.",
  color: "#687753",
  colors: {
    base: 0x303629,
    torso: 0x424a34,
    arm: 0x666d4a,
    head: 0x535d3e,
    hood: 0x333a2d,
    beak: 0x87906a,
    eyeRing: 0xb0ad79,
    facets: [0x343a2c, 0x464d36, 0x5a6243, 0x737a53, 0x3a4030],
  },
};

export function createGreenCharacter() {
  return createRobedFigure(config, (root) => {
    birdHead(root, { colors: config.colors, y: 4.58, beakLength: 1.18, crest: 0.62, eyeX: 0.23 });
    const hood = mesh(root, new THREE.ConeGeometry(0.48, 0.98, 5), material(0x51583b), [0, 4.74, -0.22]);
    hood.rotation.x = -0.16;
    hood.rotation.z = 0.08;
  });
}
