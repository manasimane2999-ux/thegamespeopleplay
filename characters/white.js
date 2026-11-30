import { createRobedFigure, eye, material, mesh, THREE } from "./shared.js";

const config = {
  name: "The Dreamer",
  title: "WHITE · THE DREAMER",
  description: "Distant and imaginative, carrying a world no one else can see.",
  color: "#c9c5c7",
  colors: {
    base: 0x77737e,
    torso: 0xa9a6ac,
    arm: 0xc6c1c9,
    facets: [0x8b8792, 0xa5a1a9, 0xc2bdc5, 0xd6d1d6, 0xaaa5b1],
  },
};

export function createWhiteCharacter() {
  return createRobedFigure(config, (root) => {
    const head = new THREE.Group();
    head.position.y = 4.62;
    root.add(head);
    mesh(head, new THREE.IcosahedronGeometry(0.38, 0), material(0xd1cbd2), [0, 0, 0]);
    eye(head, 0.1, 0.02, 0.34, 0xf0e6df);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const ray = mesh(head, new THREE.ConeGeometry(0.16, 0.78, 4), material(i % 2 ? 0xc6c0ca : 0xe3dce2), [Math.sin(angle) * 0.53, Math.cos(angle) * 0.53, 0]);
      ray.rotation.z = -angle;
      ray.rotation.x = Math.cos(angle) * 0.08;
    }
    const veil = mesh(root, new THREE.ConeGeometry(0.56, 1.08, 5), material(0xb9b5bf), [0, 4.13, -0.18]);
    veil.rotation.z = 0.08;
  });
}
