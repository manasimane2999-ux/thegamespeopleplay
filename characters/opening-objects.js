import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const gold = new THREE.MeshStandardMaterial({ color: 0xc69a50, metalness: 0.55, roughness: 0.3 });
const brightGold = new THREE.MeshStandardMaterial({ color: 0xf0d08c, metalness: 0.48, roughness: 0.24, emissive: 0x4a2b08, emissiveIntensity: 0.16 });
const darkGold = new THREE.MeshStandardMaterial({ color: 0x76552a, metalness: 0.52, roughness: 0.38 });
const ivory = new THREE.MeshStandardMaterial({ color: 0xe5d5b4, metalness: 0.12, roughness: 0.42 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8d9bb, metalness: 0.12, roughness: 0.055, transmission: 0.12, transparent: true, opacity: 0.82, thickness: 0.45, ior: 1.52, reflectivity: 1, clearcoat: 1, clearcoatRoughness: 0.035, side: THREE.DoubleSide, depthWrite: false });
function makeMirrorReflection() {
  const canvas=document.createElement("canvas"); canvas.width=512; canvas.height=1024;
  const ctx=canvas.getContext("2d");
  const bg=ctx.createLinearGradient(0,0,512,1024); bg.addColorStop(0,"#f0e6d2"); bg.addColorStop(.18,"#8995a1"); bg.addColorStop(.38,"#27364a"); bg.addColorStop(.56,"#d4c7ad"); bg.addColorStop(.73,"#536176"); bg.addColorStop(.88,"#17243a"); bg.addColorStop(1,"#e4d6bb"); ctx.fillStyle=bg; ctx.fillRect(0,0,512,1024);
  const glow=ctx.createRadialGradient(250,385,20,250,400,480); glow.addColorStop(0,"rgba(255,239,203,.62)"); glow.addColorStop(1,"rgba(255,239,203,0)"); ctx.fillStyle=glow; ctx.fillRect(0,0,512,1024);
  ctx.fillStyle="rgba(255,242,211,.82)"; ctx.fillRect(45,0,13,1024); ctx.fillRect(450,0,9,1024); ctx.fillRect(125,80,5,710); ctx.fillRect(385,80,5,710);
  ctx.strokeStyle="rgba(245,226,188,.82)"; ctx.lineWidth=17; ctx.beginPath(); ctx.moveTo(94,970); ctx.lineTo(94,410); ctx.quadraticCurveTo(94,104,256,104); ctx.quadraticCurveTo(418,104,418,410); ctx.lineTo(418,970); ctx.stroke();
  ctx.strokeStyle="rgba(14,25,42,.72)"; ctx.lineWidth=46; ctx.beginPath(); ctx.moveTo(0,650); ctx.lineTo(512,544); ctx.stroke();
  ctx.fillStyle="rgba(246,231,203,.6)"; ctx.fillRect(0,828,512,12); ctx.fillRect(0,848,512,4);
  const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace; return texture;
}
const mirrorMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: makeMirrorReflection(), metalness: 0.02, roughness: 0.045, clearcoat: 1, clearcoatRoughness: .025, reflectivity: 1, side: THREE.DoubleSide });
const crackDark = new THREE.MeshStandardMaterial({ color: 0x171a20, roughness: .36, metalness: .22 });
const wine = new THREE.MeshStandardMaterial({ color: 0x4d101b, roughness: 0.32, metalness: 0.12 });
const sandMat = new THREE.MeshStandardMaterial({ color: 0xe7ae47, metalness: 0.62, roughness: 0.34, emissive: 0x6d3907, emissiveIntensity: 0.5 });

function mesh(parent, geometry, material, position = [0, 0, 0], scale) {
  const m = new THREE.Mesh(geometry, material); m.position.set(...position); if (scale) m.scale.set(...scale); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function line(parent, points, material, radius = 0.025) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(parent, new THREE.TubeGeometry(curve, Math.max(20, points.length * 8), radius, 6, false), material);
}
function torus(parent, r, tube, material, pos, scale = [1, 1, 1]) {
  return mesh(parent, new THREE.TorusGeometry(r, tube, 10, 64), material, pos, scale);
}
function addMirror(g) {
  const frame = new THREE.Group(); g.add(frame);
  frame.position.y=2.08;
  // A small carved floor stand lifts the frame clear of the chessboard.
  mesh(g,new THREE.CylinderGeometry(.58,.72,.18,32),darkGold,[0,.12,-.12]);
  mesh(g,new THREE.CylinderGeometry(.43,.22,.24,24),brightGold,[0,.31,-.12]);
  mesh(g,new THREE.CylinderGeometry(.16,.24,1.28,16),gold,[0,1.03,-.16]);
  mesh(g,new THREE.CylinderGeometry(.28,.34,.16,20),brightGold,[0,1.66,-.12]);
  mesh(frame, new THREE.CylinderGeometry(0.12, 0.16, 0.32, 16), darkGold, [0, 0.17, 0]);
  // A Rococo silhouette, built from a carved gold perimeter and layered scrolls.
  const outline = [[0,2.2,0],[.72,2.05,0],[.98,1.55,0],[.82,.9,0],[.94,.12,0],[.72,-.72,0],[.42,-1.75,0],[0,-2.05,0],[-.42,-1.75,0],[-.72,-.72,0],[-.94,.12,0],[-.82,.9,0],[-.98,1.55,0],[-.72,2.05,0],[0,2.2,0]];
  line(frame, outline, gold, .105); line(frame, outline.map(([x,y,z])=>[x*.87,y*.87,z+.03]), brightGold, .035);
  torus(frame, .21, .045, brightGold, [0, 2.14, 0]); torus(frame, .2, .04, brightGold, [0, -1.98, 0]);
  for (const s of [-1,1]) {
    line(frame, [[s*.78,1.8,.03],[s*1.02,1.96,.03],[s*.84,2.12,.03],[s*.63,2.02,.03]], brightGold, .055);
    line(frame, [[s*.88,.92,.02],[s*1.08,1.2,.02],[s*.84,1.37,.02],[s*.71,1.18,.02]], gold, .045);
    line(frame, [[s*.84,-.42,.02],[s*1.03,-.18,.02],[s*.77,.02,.02],[s*.65,-.21,.02]], brightGold, .05);
    for (let j=0;j<3;j++) mesh(frame,new THREE.SphereGeometry(.09-j*.014,8,6),j===1?brightGold:gold,[s*(.89-j*.08),1.65-j*.16,.08],[1.25,.7,.55]);
  }
  // The reflected glass remains in five separately moving shards; fine seams glint as they settle.
  const shards = [];
  const polys = [ [[0,1.72],[.56,1.52],[.11,.48]], [[-.7,1.5],[0,1.72],[.11,.48],[-.62,.34]], [[.56,1.52],[.76,.72],[.11,.48]], [[-.62,.34],[.11,.48],[-.08,-.65],[-.76,-.5]], [[.11,.48],[.76,.72],[.66,-.45],[-.08,-.65]], [[-.76,-.5],[-.08,-.65],[0,-1.76]], [[-.08,-.65],[.66,-.45],[0,-1.76]] ];
  polys.forEach((poly,i)=>{
    const sh=new THREE.Shape(); sh.moveTo(poly[0][0],poly[0][1]); poly.slice(1).forEach(p=>sh.lineTo(p[0],p[1])); sh.closePath();
    const geometry=new THREE.ShapeGeometry(sh); const pos=geometry.attributes.position, uv=geometry.attributes.uv;
    for(let v=0;v<pos.count;v++) uv.setXY(v,(pos.getX(v)+.82)/1.64,(pos.getY(v)+1.82)/3.64);
    uv.needsUpdate=true;
    const m=mesh(frame,geometry,mirrorMat,[0,0,.08]);
    const cx=poly.reduce((sum,p)=>sum+p[0],0)/poly.length, cy=poly.reduce((sum,p)=>sum+p[1],0)/poly.length;
    const length=Math.hypot(cx,cy-.08)||1, gap=.035+(i%3)*.012;
    m.userData.scatterX=(cx/length)*gap; m.userData.scatterY=((cy-.08)/length)*gap;
    m.position.x=m.userData.scatterX; m.position.y=m.userData.scatterY;
    shards.push(m);
  });
  const cracks = [ [[0,1.8],[.08,1.24],[-.05,.8],[.11,.48],[.62,.22],[.72,-.36]], [[.11,.48],[-.42,.12],[-.62,-.48]], [[.11,.48],[.06,-.2],[-.08,-.65],[.05,-1.66]] ];
  const crackLines=cracks.map(points=>{
    const mapped=points.map(([x,y])=>[x,y,.145]);
    const dark=line(frame,mapped,crackDark,.023); const glint=line(frame,mapped.map(([x,y,z])=>[x,y,z+.012]),brightGold,.008);
    return {dark,glint};
  });
  return { group:frame, shards, crackLines };
}
function addKeyBox(g) {
  const box=new THREE.Group(); g.add(box);
  mesh(box,new THREE.BoxGeometry(2.6,2.75,2.05),glass,[0,1.67,0]);
  const edges=new THREE.EdgesGeometry(new THREE.BoxGeometry(2.63,2.78,2.08));
  const edgeLines=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:0xc79a4e,transparent:true,opacity:.8})); edgeLines.position.y=1.67; box.add(edgeLines);
  for(const x of [-1.28,1.28]) for(const z of [-1.02,1.02]) mesh(box,new THREE.BoxGeometry(.065,2.8,.065),brightGold,[x,1.67,z]);
  for(const y of [.28,3.06]) { mesh(box,new THREE.BoxGeometry(2.65,.07,.07),brightGold,[0,y,1.04]); mesh(box,new THREE.BoxGeometry(.07,.07,2.08),brightGold,[-1.29,y,0]); mesh(box,new THREE.BoxGeometry(.07,.07,2.08),brightGold,[1.29,y,0]); }
  const key=new THREE.Group(); box.add(key);
  torus(key,.36,.075,brightGold,[-.58,1.7,.22]); torus(key,.19,.04,darkGold,[-.58,1.7,.24]);
  mesh(key,new THREE.CylinderGeometry(.075,.075,.92,12),gold,[.02,1.7,.2],[1,1,1]).rotation.z=Math.PI/2;
  mesh(key,new THREE.BoxGeometry(.25,.13,.11),brightGold,[.48,1.7,.2]);
  mesh(key,new THREE.BoxGeometry(.13,.3,.12),gold,[.52,1.52,.2]);
  mesh(key,new THREE.OctahedronGeometry(.14,0),brightGold,[.55,1.36,.2],[1,.7,.5]);
  return { group:box, key };
}
function addHourglass(g) {
  const group=new THREE.Group(); g.add(group);
  const profile=[[.04,-1.85],[.67,-1.85],[.82,-1.68],[.76,-1.25],[.54,-.72],[.12,-.12],[.1,.12],[.54,.72],[.76,1.25],[.82,1.68],[.67,1.85],[.04,1.85]].map(p=>new THREE.Vector2(...p));
  mesh(group,new THREE.LatheGeometry(profile,48),glass,[0,2.05,0]);
  for(const y of [.2,3.9]) { mesh(group,new THREE.CylinderGeometry(.85,.85,.12,48),darkGold,[0,y,0]); torus(group,.78,.065,brightGold,[0,y+.07,0]); }
  for(const x of [-.72,.72]) mesh(group,new THREE.CylinderGeometry(.055,.055,3.45,10),brightGold,[x,2.05,0]);
  // Sand heaps are low-poly lathed mounds, with the stream made from glowing grains.
  const lower=mesh(group,new THREE.ConeGeometry(.73,.72,32),sandMat,[0,.6,0]);
  const upper=mesh(group,new THREE.ConeGeometry(.72,.9,32),sandMat,[0,3.03,0]); upper.rotation.z=Math.PI;
  const particles=[];
  for(let i=0;i<42;i++){const p=mesh(group,new THREE.SphereGeometry(.022+Math.random()*.018,6,5),sandMat,[0,1.95,0]); particles.push({mesh:p,phase:Math.random(),x:(Math.random()-.5)*.07,z:(Math.random()-.5)*.07});}
  return { group, upper, lower, particles };
}
function addMask(g) {
  const group=new THREE.Group(); g.add(group);
  group.scale.x=1.12;
  const shape=new THREE.Shape();
  shape.moveTo(0,3.04);
  shape.bezierCurveTo(.17,2.91,.38,2.84,.63,2.91);
  shape.bezierCurveTo(.98,3.03,1.34,2.87,1.56,2.77);
  shape.lineTo(1.39,2.02);
  shape.bezierCurveTo(1.13,1.66,.72,1.58,.24,1.96);
  shape.quadraticCurveTo(0,2.13,-.24,1.96);
  shape.bezierCurveTo(-.72,1.58,-1.13,1.66,-1.39,2.02);
  shape.lineTo(-1.56,2.77);
  shape.bezierCurveTo(-1.34,2.87,-.98,3.03,-.63,2.91);
  shape.bezierCurveTo(-.38,2.84,-.17,2.91,0,3.04);
  for(const cx of [-.64,.64]) {
    const hole=new THREE.Path();
    hole.moveTo(cx-.49,2.39);
    hole.bezierCurveTo(cx-.36,2.63,cx+.24,2.65,cx+.49,2.42);
    hole.bezierCurveTo(cx+.3,2.12,cx-.25,2.11,cx-.49,2.39);
    shape.holes.push(hole);
  }
  mesh(group,new THREE.ExtrudeGeometry(shape,{depth:.2,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.055,bevelThickness:.055,curveSegments:28}),ivory,[0,0,0]);
  const z=.285;
  // Gold contour follows the wide eye-mask silhouette and its lifted center brow.
  line(group,[[0,3.04],[.25,2.91],[.63,2.91],[1.05,2.97],[1.56,2.77],[1.39,2.02],[1.07,1.68],[.68,1.72],[.24,1.96],[0,2.13],[-.24,1.96],[-.68,1.72],[-1.07,1.68],[-1.39,2.02],[-1.56,2.77],[-1.05,2.97],[-.63,2.91],[-.25,2.91],[0,3.04]].map(([x,y])=>[x,y,z]),brightGold,.035);
  // Raised rims and finely chased brows frame the almond-shaped eye openings.
  for(const s of [-1,1]) {
    line(group,[[s*.15,2.4,.31],[s*.28,2.59,.32],[s*.62,2.68,.32],[s*.99,2.54,.32],[s*1.12,2.37,.31],[s*.92,2.17,.32],[s*.57,2.14,.32],[s*.27,2.22,.32],[s*.15,2.4,.31]],gold,.032);
    line(group,[[s*.19,2.44,.34],[s*.4,2.56,.34],[s*.7,2.58,.34],[s*.98,2.46,.34]],brightGold,.018);
    // Scrolls sit above and below each eye, leaving the eye openings clear.
    line(group,[[s*.19,2.76,.31],[s*.42,2.84,.33],[s*.73,2.83,.33],[s*.99,2.72,.31],[s*.87,2.8,.33],[s*.67,2.78,.34],[s*.53,2.71,.34]],gold,.024);
    line(group,[[s*1.13,2.22,.31],[s*.98,2.02,.33],[s*.79,1.88,.33],[s*.62,1.92,.32],[s*.72,2.06,.33],[s*.9,2.11,.33],[s*1.01,2.02,.33]],brightGold,.023);
    line(group,[[s*.98,2.7,.31],[s*1.2,2.56,.32],[s*1.31,2.37,.31]],gold,.02);
  }
  // A small raised fleur-de-lis crest echoes the reference's central ornament.
  line(group,[[0,3.38,.24],[.13,3.18,.3],[.12,3.01,.33],[0,2.91,.35],[-.12,3.01,.33],[-.13,3.18,.3],[0,3.38,.24]],brightGold,.055);
  line(group,[[0,3.28,.31],[.3,3.06,.32],[.49,2.99,.31]],gold,.03);
  line(group,[[0,3.28,.31],[-.3,3.06,.32],[-.49,2.99,.31]],gold,.03);
  // Deep wine ribbons trail from the temples behind the ivory eye mask.
  for(const s of [-1,1]) {
    line(group,[[s*1.48,2.65,-.08],[s*1.72,2.42,-.12],[s*1.64,1.9,-.15],[s*1.84,1.46,-.18]],wine,.075);
    line(group,[[s*1.5,2.55,-.06],[s*1.82,2.29,-.12],[s*1.78,1.78,-.16],[s*1.98,1.35,-.2]],wine,.045);
  }
  return { group };
}
function addWatch(g) {
  const group=new THREE.Group(); g.add(group);
  mesh(group,new THREE.CylinderGeometry(1.23,1.23,.34,64),darkGold,[0,2.02,0]).rotation.x=Math.PI/2;
  mesh(group,new THREE.CylinderGeometry(1.12,1.12,.18,64),brightGold,[0,2.02,.2]).rotation.x=Math.PI/2;
  mesh(group,new THREE.CircleGeometry(1.04,64),ivory,[0,2.02,.31]);
  torus(group,1.08,.04,gold,[0,2.02,.34]); torus(group,1.28,.075,brightGold,[0,2.02,.04]);
  const hands=new THREE.Group(); hands.position.set(0,2.02,.38); group.add(hands);
  const hour=mesh(hands,new THREE.BoxGeometry(.075,.5,.035),darkGold,[0,.18,0]);
  const minute=mesh(hands,new THREE.BoxGeometry(.045,.76,.04),darkGold,[0,.3,.025]);
  const second=mesh(hands,new THREE.BoxGeometry(.018,.88,.025),wine,[0,.34,.05]);
  mesh(hands,new THREE.SphereGeometry(.09,12,10),brightGold,[0,0,.09]);
  const numerals=[]; const roman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  const canvas=document.createElement('canvas'); canvas.width=512; canvas.height=512; const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,512,512); ctx.fillStyle='#5a4526'; ctx.font='26px Georgia'; ctx.textAlign='center'; ctx.textBaseline='middle';
  roman.forEach((n,i)=>{ const a=i*Math.PI/6; const x=256+Math.sin(a)*202, y=256-Math.cos(a)*202; ctx.fillText(n,x,y); });
  const tex=new THREE.CanvasTexture(canvas); tex.colorSpace=THREE.SRGBColorSpace;
  mesh(group,new THREE.CircleGeometry(.94,64),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),[0,2.02,.335]);
  mesh(group,new THREE.BoxGeometry(.22,.32,.25),gold,[0,3.35,0]); torus(group,.14,.055,brightGold,[0,3.54,0]);
  for(const s of [-1,1]) mesh(group,new THREE.SphereGeometry(.16,12,10),brightGold,[s*1.2,2.02,0],[.7,1,1]);
  return { group, hands, hour, minute, second };
}

export function createOpeningObjects(parent, xs) {
  const builders=[addMirror,addKeyBox,addHourglass,addMask,addWatch];
  return builders.map((build,i)=>{
    const root=new THREE.Group(); root.position.set(xs[i],.08,-17); root.scale.setScalar(1.18); parent.add(root);
    const parts=build(root); root.visible=false;
    return { root, parts, index:i, initialY:root.position.y };
  });
}

export function updateOpeningObjects(objects, choosing, focusIndex, t, p) {
  const introProgress=THREE.MathUtils.clamp((p-.12)/.1,0,1);
  for(const item of objects){
    const {root,parts,index}=item; root.visible=choosing;
    if(!choosing) continue;
    if(index===0){
      root.rotation.y=Math.sin(t*.23)*.035; root.rotation.z=Math.sin(t*.31)*.012;
      const crack=THREE.MathUtils.smoothstep(introProgress,.12,.58);
      parts.crackLines.forEach(({dark,glint},i)=>{dark.material.opacity=.25+crack*.75;dark.material.transparent=true;dark.scale.setScalar(.22+crack*.78);glint.material.opacity=.18+crack*.82;glint.material.transparent=true;glint.scale.setScalar(.22+crack*.78);});
      parts.shards.forEach((s,i)=>{const settle=THREE.MathUtils.smoothstep(introProgress,.35,.78);s.position.z=.08+settle*.035+Math.sin(t*4+i)*.003;s.rotation.z=Math.sin(t*4+i)*.006*(1-settle);});
    } else if(index===1){
      const turn=t*.42; parts.key.rotation.y=Math.sin(turn)*.2; parts.key.rotation.z=Math.sin(turn*.7)*.14; parts.key.position.y= Math.sin(t*.8)*.08;
    } else if(index===2){
      const phase=(t*.32)%1; parts.upper.scale.y=Math.max(.08,1-phase*.78); parts.upper.position.y=3.03+phase*.17; parts.lower.scale.y=.35+phase*.62; parts.lower.position.y=.43+phase*.19;
      parts.particles.forEach(({mesh:m,phase:offset,x,z})=>{const q=(t*.65+offset)%1;m.position.set(x,2.03-q*1.18,z);m.visible=q<.94;});
    } else if(index===3){root.position.y=item.initialY+Math.sin(t*.62)*.12;root.rotation.y=Math.sin(t*.28)*.18;root.rotation.x=Math.sin(t*.43)*.045;}
    else if(index===4){parts.hands.rotation.z=-t*.22;parts.hour.rotation.z=-t*.0007;parts.minute.rotation.z=-t*.003;parts.second.rotation.z=-Math.floor(t*1.6)*Math.PI/30;root.rotation.y=Math.sin(t*.35)*.055;}
  }
}

