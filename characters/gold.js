import { createRobedFigure, eye, material, mesh, THREE } from "./shared.js";

const config = {
  name: "The Player",
  title: "GOLD · THE PLAYER",
  description: "Theatrical, charismatic, and at home in the centre of attention.",
  color: "#d59a3d",
  colors: {
    base: 0x74421b,
    torso: 0x9e6320,
    arm: 0xb77a2b,
    facets: [0x855019, 0xa36722, 0xc1832b, 0xd99d43, 0x6e411b],
  },
  armReach: true,
};

export function createGoldCharacter() {
  return createRobedFigure(config, (root) => {
    const head = new THREE.Group();
    head.position.y = 4.78;
    root.add(head);
    mesh(head, new THREE.IcosahedronGeometry(0.48, 1), material(0xb97522), [0, 0, 0]);
    eye(head, 0.04, 0.02, 0.46, 0xe4ad52);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const ray = mesh(head, new THREE.ConeGeometry(i % 2 ? 0.16 : 0.22, i % 2 ? 0.66 : 0.94, 4), material(i % 3 ? 0xc8872c : 0xe0a94b), [Math.sin(angle) * 0.75, Math.cos(angle) * 0.75, 0]);
      ray.rotation.z = -angle;
      ray.rotation.x = Math.cos(angle) * 0.12;
    }
    const mantle = mesh(root, new THREE.ConeGeometry(0.78, 0.54, 8), material(0xd19537), [0, 3.54, 0]);
    mantle.rotation.y = Math.PI / 8;
  });
}
