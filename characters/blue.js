import { createRobedFigure, birdHead, material, mesh, THREE } from "./shared.js";

const config = {
  name: "The Observer",
  title: "BLUE · THE OBSERVER",
  description: "Quiet, watchful, strategic. Sees the shape of the whole board.",
  color: "#526b91",
  colors: {
    base: 0x182239,
    torso: 0x293c5b,
    arm: 0x435876,
    head: 0x324965,
    hood: 0x1b2b45,
    beak: 0x586c86,
    eyeRing: 0x8c9ab0,
    facets: [0x18243a, 0x253753, 0x344967, 0x425a78, 0x202f49],
  },
};

export function createBlueCharacter() {
  return createRobedFigure(config, (root) => {
    birdHead(root, { colors: config.colors, y: 4.62, beakLength: 0.72, crest: 0.74, eyeX: 0.25 });
    for (const side of [-1, 1]) {
      const blade = mesh(root, new THREE.ConeGeometry(0.29, 1.2, 4), material(0x536b8b), [side * 0.56, 5.25, -0.03]);
      blade.rotation.z = side * -0.86;
      blade.rotation.x = side * 0.22;
    }
  });
}
