import { createRobedFigure, birdHead, material, mesh, THREE } from "./shared.js";

const config = {
  name: "The Challenger",
  title: "RED · THE CHALLENGER",
  description: "Expressive, emotional, always on the edge of action.",
  color: "#8e1824",
  colors: {
    base: 0x481018,
    torso: 0x65141e,
    arm: 0x8d202b,
    head: 0x7b1722,
    hood: 0x4f121c,
    beak: 0xa32b31,
    eyeRing: 0xb84842,
    facets: [0x59121b, 0x761923, 0x96242d, 0x4b1119, 0x84202a],
  },
  armReach: true,
};

export function createRedCharacter() {
  return createRobedFigure(config, (root) => {
    birdHead(root, { colors: config.colors, y: 4.54, beakLength: 0.92, crest: 0.48, eyeX: 0.27 });
    const collar = mesh(root, new THREE.ConeGeometry(0.64, 0.52, 6, 1), material(0x9a242b), [0, 3.78, 0]);
    collar.rotation.y = 0.3;
  });
}
