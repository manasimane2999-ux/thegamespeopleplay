import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export const material = (color, roughness = 0.86, metalness = 0.03) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
    side: THREE.DoubleSide,
  });

export function mesh(group, geometry, mat, position = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  group.add(object);
  return object;
}

function radialPoint(angle, radius, y) {
  return [Math.sin(angle) * radius, y, Math.cos(angle) * radius];
}

function foldedPanel(angle, yTop, yBottom, rTop, rBottom, phase) {
  const half = (Math.PI * 2 / 12) * 0.46;
  const outer = 0.12 + 0.07 * Math.sin(phase * 2.1);
  const verts = [
    ...radialPoint(angle - half, rTop, yTop),
    ...radialPoint(angle + half, rTop, yTop),
    ...radialPoint(angle + half * 0.58, rBottom, yBottom + 0.16),
    ...radialPoint(angle - half * 0.16, rBottom + outer, yBottom - 0.12),
    ...radialPoint(angle - half * 0.58, rBottom, yBottom + 0.16),
    ...radialPoint(angle, (rTop + rBottom) * 0.5 + outer, (yTop + yBottom) * 0.5),
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geometry.setIndex([0, 1, 5, 1, 2, 5, 2, 3, 5, 3, 4, 5, 4, 0, 5]);
  geometry.computeVertexNormals();
  return geometry;
}

function facetedCloak(group, colors) {
  const rings = [
    [0.48, 3.72],
    [0.65, 2.95],
    [0.82, 2.15],
    [1.02, 1.25],
    [1.23, 0.18],
  ];
  const segments = 12;
  const positions = [];
  for (let row = 0; row < rings.length - 1; row++) {
    for (let i = 0; i < segments; i++) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      const [r0, y0] = rings[row];
      const [r1, y1] = rings[row + 1];
      positions.push(
        ...radialPoint(a0, r0, y0), ...radialPoint(a1, r0, y0),
        ...radialPoint(a1, r1, y1), ...radialPoint(a0, r0, y0),
        ...radialPoint(a1, r1, y1), ...radialPoint(a0, r1, y1),
      );
    }
  }
  const baseGeometry = new THREE.BufferGeometry();
  baseGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  baseGeometry.computeVertexNormals();
  mesh(group, baseGeometry, material(colors.base));

  // Four staggered rings of folded, overlapping facets wrap the full back and front.
  const layers = [
    [3.75, 2.92, 0.47, 0.7],
    [3.08, 2.12, 0.53, 0.88],
    [2.28, 1.18, 0.67, 1.08],
    [1.34, 0.18, 0.82, 1.34],
  ];
  const panelGeometry = [];
  layers.forEach(([top, bottom, topR, bottomR], row) => {
    for (let i = 0; i < segments; i++) {
      const angle = ((i + (row % 2) * 0.5) / segments) * Math.PI * 2;
      const color = colors.facets[(i + row * 2) % colors.facets.length];
      panelGeometry.push({
        geometry: foldedPanel(angle, top, bottom, topR, bottomR, i + row * 7),
        color,
      });
    }
  });
  const panelPositions = [];
  const panelColors = [];
  panelGeometry.forEach(({ geometry, color }) => {
    const flatGeometry = geometry.toNonIndexed();
    const position = flatGeometry.getAttribute("position");
    const shade = new THREE.Color(color);
    for (let i = 0; i < position.count; i++) {
      panelPositions.push(position.getX(i), position.getY(i), position.getZ(i));
      panelColors.push(shade.r, shade.g, shade.b);
    }
    geometry.dispose();
    flatGeometry.dispose();
  });
  const mergedPanels = new THREE.BufferGeometry();
  mergedPanels.setAttribute("position", new THREE.Float32BufferAttribute(panelPositions, 3));
  mergedPanels.setAttribute("color", new THREE.Float32BufferAttribute(panelColors, 3));
  mergedPanels.computeVertexNormals();
  mesh(
    group,
    mergedPanels,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.86,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
}

export function rod(group, a, b, radiusTop, radiusBottom, mat, sides = 5) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const direction = new THREE.Vector3().subVectors(end, start);
  const part = mesh(
    group,
    new THREE.CylinderGeometry(radiusTop, radiusBottom, direction.length(), sides, 1),
    mat,
    start.clone().add(end).multiplyScalar(0.5).toArray(),
  );
  part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return part;
}

export function eye(group, x, y, z, color) {
  const socket = mesh(
    group,
    new THREE.TorusGeometry(0.18, 0.055, 5, 12),
    material(color, 0.55),
    [x, y, z],
  );
  socket.scale.set(1, 1.12, 1);
  mesh(group, new THREE.SphereGeometry(0.105, 10, 8), material(0x08090d, 0.4), [x, y, z + 0.035]);
}

export function birdHead(group, config) {
  const { colors, y = 4.52, beakLength = 0.82, crest = 0, eyeX = 0.22 } = config;
  const head = new THREE.Group();
  head.position.y = y;
  group.add(head);
  mesh(head, new THREE.IcosahedronGeometry(0.52, 0), material(colors.head), [0, 0, 0]);
  // Hood planes taper backward around the skull so the silhouette reads in profile.
  const hood = material(colors.hood);
  for (let side of [-1, 1]) {
    const fin = mesh(
      head,
      new THREE.ConeGeometry(0.35, 1.18, 4, 1),
      hood,
      [side * 0.48, 0.18, -0.08],
    );
    fin.rotation.z = side * -0.55;
    fin.rotation.x = side * 0.24;
  }
  const beak = mesh(
    head,
    new THREE.ConeGeometry(0.23, beakLength, 4, 1),
    material(colors.beak),
    [0.02, -0.14, 0.55 + beakLength * 0.34],
  );
  beak.rotation.x = Math.PI / 2;
  beak.rotation.z = -0.08;
  if (crest) {
    const crestMesh = mesh(head, new THREE.ConeGeometry(0.23, crest, 4), material(colors.beak), [0, 0.68, -0.02]);
    crestMesh.rotation.z = 0.12;
  }
  eye(head, eyeX, 0.04, 0.445, colors.eyeRing);
  return head;
}

export function createRobedFigure(config, buildHead) {
  const root = new THREE.Group();
  root.name = config.name;
  const colors = config.colors;
  const robe = new THREE.Group();
  robe.name = "robeMotion";
  root.add(robe);
  facetedCloak(robe, colors);

  // Shoulder and chest remain tucked behind the layered mantle.
  mesh(root, new THREE.IcosahedronGeometry(0.54, 0), material(colors.torso), [0, 3.62, 0]);
  // Retain an empty motion group for the scene animation while omitting arm rods.
  const sleeve = new THREE.Group();
  sleeve.name = "sleeveMotion";
  root.add(sleeve);
  buildHead(root, config);
  const base = mesh(root, new THREE.CylinderGeometry(1.28, 1.35, 0.16, 12), material(colors.base, 0.5, 0.16), [0, 0.02, 0]);
  base.castShadow = false;
  root.userData.robe = robe;
  root.userData.sleeve = sleeve;
  return root;
}

export { THREE };
