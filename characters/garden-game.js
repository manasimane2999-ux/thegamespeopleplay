import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const profiles = {
  midnight: {
    name:"The Manipulator", game:"MANIPULATION", insight:"Recognising when persuasion stops being a conversation and starts steering your choices.",
    scenes:[
      "I need your help with a plan, and I already have an idea of how it should go. What would you want to know before deciding?",
      "Don't you think things would be easier if you simply trusted me?",
      "I already told everyone you would help. I thought you'd understand why it matters to me.",
      "If you say no now, I'll have to explain why the plan fell apart. I thought we were on the same side.",
      "I keep trying to guide your answer before you've had room to choose. I tell myself it's helpful, but maybe it just makes it harder for you to disagree.",
      "You asked me to explain why your help matters. I do need support with this plan, but I haven't said what the work involves or left you much room to decide.",
      "I can hear that you want the choice to be yours. I still hope you'll help, but I can ask plainly and accept your answer."
    ],
    options:[["I prefer making my own decisions.","Maybe. Tell me why.","Why do you need me to agree?"],["I want to choose for myself.","What makes your way easier?","Can I say no without a penalty?"],["I didn't agree to that.","Why did you promise for me?","Please ask before committing me."],["I hear this matters to you.","What part is actually my responsibility?","I won't take blame for a plan I didn't make."],["I can hear that you're trying to help.","What makes you think I need guiding?","Please give me space to decide."],["Tell me what support you need.","What would the work involve?","I need to choose freely, without guilt."],["I appreciate you asking directly.","Can we talk through the details first?","I can care about you and still say no."]],
    reacts:["You're open to hearing me, so I'll explain without deciding for you.","You're asking for the reason behind my request. I can answer that directly.","You're making your choice clear. I need to respect it, even if I hoped you'd agree."],
    final:"Interesting. I thought I was leading this conversation. Perhaps you noticed more than I expected."
  },
  amber: {
    name:"The People Pleaser", game:"PEOPLE-PLEASING", insight:"When approval outranks your own needs, agreement can stop feeling like a real choice.",
    scenes:[
      "I keep saying I'm fine with whatever everyone chooses. What do you think I might want if I stopped trying to please them?",
      "Would it really hurt to say yes, just this once?",
      "I said the plan was fine, but I was hoping we'd do something else. I didn't want to disappoint anyone.",
      "I can stay late and help, even though I promised myself I'd leave on time.",
      "I laughed when they teased me. I didn't like it, but I wanted everyone to feel comfortable. Now I'm not sure how to say that it hurt.",
      "You're asking what I want, and I think I do know: I'd rather not stay late. I said yes before checking whether I had the time or energy.",
      "I want to tell you what I actually prefer, even if you choose something different. I can be honest and still care about how you feel."
    ],
    options:[["What do you want?","I don't want to disappoint you.","I need to think about what I want."],["I'd like to understand your ask.","Okay, if it matters to you.","I can't say yes just to keep you happy."],["We can choose together.","I'll go along with your plan.","It's okay to say what you prefer."],["You should keep your promise to yourself.","I'll take the task instead.","You can leave when you planned."],["I'm glad you told me. What would feel better now?","Maybe they didn't mean to hurt you.","You can tell them you didn't like it."],["Let's check how much time and energy you have.","I can help you fit it in.","You don't have to commit yet."],["I hear what you prefer.","I'll choose what you think is best.","A different choice doesn't mean I care about you less."]],
    reacts:["You're listening without asking me to hide what I feel.","You're asking me to say what I want, and I'm trying to be honest.","You're making room for my choice. I can try saying it clearly."],
    final:"I suppose I've spent so much time keeping everyone happy that I forgot to ask myself what makes me happy."
  },
  forest: {
    name:"The Victim", game:"VICTIMHOOD", insight:"You can acknowledge what was difficult without giving up your ability to choose what happens next.",
    scenes:[
      "When I think about what went wrong, I can only see how other people let me down. What might help me look at what I can do next?",
      "After everything I've been through, how can you expect me to change?",
      "I carried the whole project again. Nobody noticed until one small thing went wrong.",
      "You weren't there when I needed you. It always seems to happen to me.",
      "They changed the plan without asking. I felt overlooked, and now I'm telling myself my opinion never mattered anyway.",
      "You're asking what I could do next. I'm afraid that if I try and fail, everyone will say it was my fault—but I could ask to be included before the plan is settled.",
      "I can name what hurt and still decide what I want to do now. I don't have to pretend it was fair in order to take one step forward."
    ],
    options:[["I'm sorry it was so hard.","What could you change now?","What part is yours to take responsibility for?"],["I can understand why you're hurt.","What is one small next step?","Does your past decide what you do next?"],["That sounds exhausting.","What support would help?","Could you share the work before it becomes too much?"],["I hear that you felt alone.","What did you need from me then?","I can't be responsible for every time you felt let down."],["It makes sense to feel overlooked.","Could you tell them how the change affected you?","You could ask to be included in the next plan."],["It's understandable to worry about failing.","What would make trying feel safer?","You can choose a next step without knowing the outcome."],["I believe that it hurt.","What feels like one possible next step?","Your experience matters, and you still have choices now."]],
    reacts:["Thank you for hearing how much that affected me.","You're asking what I might do next. I can think about that without dismissing what happened.","It's hard to hear, but I can own my next step without saying the hurt was my fault."],
    final:"Maybe I've become so familiar with what happened to me that I've forgotten I can decide what happens next."
  },
  lightBlue: {
    name:"The Avoider", game:"AVOIDANCE", insight:"Stepping away can bring temporary relief, while leaving the conversation unresolved.",
    scenes:[
      "There is something difficult we need to discuss, and part of me wants to leave it alone. How would you respond?",
      "Can't we just talk about something else?",
      "I saw your message. I haven't answered because I don't want this to turn into a difficult conversation.",
      "Maybe we can decide about the trip later. The date isn't that close, is it?",
      "I went quiet yesterday because I kept waiting for the right words. I can see how leaving your message unanswered made this harder to return to.",
      "You're asking what would help me answer. I don't need perfect words; I need a little time to think, and then I can tell you what I mean.",
      "Could we choose a time to finish talking? I want to take a pause without leaving you wondering whether I'll come back to it."
    ],
    options:[["We can leave it for now.","What feels complicated about it?","Avoiding it may leave it unresolved."],["Sure, let's change the subject.","What are you worried might happen?","This still matters to me."],["Take your time.","What would make a reply easier?","Can we agree when you'll respond?"],["We can decide later.","What information do you still need?","Let's choose a decision time."],["I understand why you needed time.","What words are you looking for?","We can talk before you have the perfect words."],["Take a few minutes, then let's check in.","What are you feeling about it?","Let's stay with one part before changing the subject."],["Yes, let's choose a time to come back to it.","What might make it hard to return?","I want to finish this together when you're ready."]],
    reacts:["Thanks for giving me room. I can try to say what feels difficult.","You're asking what is behind my silence. I'll try to answer, even if I don't have every word yet.","You're asking me to stay with this. I can take a pause and still agree to return."],
    final:"Perhaps silence has been my easiest answer. But it hasn't really solved anything."
  },
  crimson: {
    name:"The Controller", game:"CONTROL", insight:"The desire for certainty can crowd out trust, flexibility and connection.",
    scenes:[
      "I have a plan for how this should go, and changes make me uneasy. What would you want me to consider?",
      "Why take a chance when I can make sure everything goes according to plan?",
      "I made the itinerary and booked the table. It works better if we stick to it.",
      "I rewrote your invitation. The details need to be right or people will get confused.",
      "We'll rest once we reach the end. We agreed on the goal, so let's keep moving. I know I can get so focused on the plan that I miss what people need along the way.",
      "You want to stop and consider another route. I can see some risks, but I haven't asked what matters most to you or whether the plan still works.",
      "Could you make the next choice? I want to hear what you prefer and see what happens when I don't manage every detail."
    ],
    options:[["I like knowing the plan.","What if something changes?","I want a say in what I do."],["A plan can help.","What feels risky about uncertainty?","Not everything needs to be controlled."],["Thanks for organising it.","Can we leave room to change it?","I'd like to choose one part myself."],["Accuracy matters.","What are you worried they'll think?","Please let me use my own words."],["Let's keep going.","What would a useful pause change?","I need to stop now."],["Tell me which risks concern you most.","What if there's something you haven't considered?","I'll choose the route that works for me."],["I'll decide the next step.","What is it like to let go a little?","We can share the choices and adjust the plan together."]],
    reacts:["I hear that the plan helps you feel prepared. I can explain why I made it.","You're asking what I'm worried about. I can name the risks instead of making the choice for both of us.","You're telling me what you need. I can make room for your choice, even if I don't know exactly how it will turn out."],
    final:"I suppose I've been so busy controlling the outcome that I've forgotten to experience the moment."
  }
};

const followupQuestions = {
  midnight: [
    ["When I ask for trust, what would help you decide freely?", "What do you need to know about my request before deciding whether to trust it?", "How can you tell the difference between trust and pressure to agree?"],
    ["What would a real chance to choose have looked like before I made that promise?", "Why do you think I told everyone you would help before asking you?", "What would you want me to do now that I committed you without asking?"],
    ["If the plan matters to me, how can I explain that without making you responsible for it?", "What part of the plan would you need clarified before deciding what you can take on?", "Where does my responsibility for the plan end and your choice begin?"],
    ["What would help you feel heard while we talk about your decision?", "What information would make this request clear enough to answer?", "What would a respectful request sound like if your answer could be no?"],
    ["How can I be honest that I need help while leaving your answer open?", "What details would you want before deciding whether to help?", "What would tell you this is a genuine request rather than pressure?"]
  ],
  amber: [
    ["When I say I am fine with anything, what do you think I might be holding back?", "What makes it difficult for me to say what I actually want?", "How could I share my preference without making myself responsible for everyone's reaction?"],
    ["What might help me notice whether I want to say yes or just want to avoid disappointing someone?", "What am I afraid could happen if I choose differently?", "How can I pause before agreeing, even when someone is waiting for an answer?"],
    ["What would help me admit that I wanted a different plan?", "Why might I say a plan is fine when it isn't what I want?", "How can I be considerate without giving up my preference?"],
    ["What did the teasing bring up for me that I did not want to say in the moment?", "What might help me decide whether I want to address the joke with them?", "How can I tell them it crossed a line without taking responsibility for their reaction?"],
    ["What could help me say what I want before I try to please everyone else?", "How can I tell the difference between kindness and agreeing out of fear?", "What small boundary would let me be honest and still care about the relationship?"]
  ],
  forest: [
    ["What part of what happened still feels hardest to carry?", "Which part of this situation is outside my control, and which part might still be mine to choose?", "How can I acknowledge the hurt without letting it decide every next step?"],
    ["What would help me feel understood before we talk about what comes next?", "What is one thing I could try, even if the past cannot be changed?", "How can I recognize what others did and still name my own next choice?"],
    ["What support would help me share this work before it becomes overwhelming?", "What could I ask for instead of waiting for others to notice I need help?", "What responsibility can I take without taking blame for everything?"],
    ["What would help me explain how being left out of the plan affected me?", "What do I want them to understand before the next plan is made?", "How can I ask to be included without handing someone else responsibility for my choices?"],
    ["What is one next step that respects both the hurt and my ability to act?", "What would make trying feel safe enough, even if I cannot guarantee the result?", "What choice can I make now without pretending the situation was fair?"]
  ],
  lightBlue: [
    ["What feels most difficult about staying with this conversation?", "What do I imagine might happen if we keep talking about it?", "How can I ask for a pause without leaving the other person unsure if I will return?"],
    ["What would make this easier to talk about one piece at a time?", "What am I hoping will happen if we change the subject?", "How can I say I need a break while making clear that this still matters?"],
    ["What would help me answer the message without needing perfect words?", "What am I trying to avoid by waiting to reply?", "When can I commit to responding, so taking time does not become disappearing?"],
    ["What could I say even if I do not have the perfect words yet?", "What am I waiting to feel certain about before I speak?", "How can I tell you I need time and still make clear that I will return to this?"],
    ["What would help me pause and still come back to finish this conversation?", "What am I worried might happen when we return to this topic?", "What time can I agree to so the pause has a clear ending?"]
  ],
  crimson: [
    ["What part of the plan matters most to me, and what could stay flexible?", "What do I think would go wrong if the plan changed?", "How can I make room for your choice while still sharing my concern?"],
    ["What would help me feel prepared without needing every detail fixed?", "Which risk am I trying to prevent, and how likely is it?", "What part of this plan can I let you decide?"],
    ["What am I worried people might think if your words are different from mine?", "How can I check the details without taking over your message?", "What would it mean to let you use your own words, even if they are not perfect?"],
    ["What might a useful pause help us notice before we continue?", "What am I afraid we will lose if we stop for a moment?", "How can I respect your need to stop, even if the goal is unfinished?"],
    ["What choice could I hand over while we leave room to adjust the plan?", "What would help me tolerate not knowing exactly how this will turn out?", "How can we share control without requiring either of us to give up our needs?"]
  ]
};

function getFollowupQuestion(characterId, stage, choiceIndex) {
  const branch = choiceIndex >= 0 && choiceIndex <= 2 ? choiceIndex : 1;
  return followupQuestions[characterId]?.[stage]?.[branch] || "What would help you decide what feels right for you now?";
}

function acknowledgeChoice(choiceText) {
  const answer = String(choiceText || "").trim();
  if (/^(what|why|how|could you|can you|tell me|would you)\b|\?$/i.test(answer)) {
    return "That's a fair question. Let me answer it directly.";
  }
  if (/^(i|we|please|let's|you can|you don't|your)\b/i.test(answer)) {
    return "I hear what you need or where your limit is. I'll take that seriously.";
  }
  return "I hear the concern in that. Let me think it through with you.";
}

const box = (parent, size, material, pos, cast = true) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(...size), material); m.position.set(...pos); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
};
const mat = (color, roughness = .8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
function surfaceTexture(kind){
  const canvas=document.createElement("canvas");canvas.width=256;canvas.height=256;const ctx=canvas.getContext("2d");
  const image=ctx.createImageData(256,256);const seed=kind==="bark"?79:31;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=(y*256+x)*4;const wave=kind==="bark"?Math.sin(x*.21+Math.sin(y*.04)*2)*18:Math.sin(x*.12)*6+Math.cos(y*.15)*7;const noise=((x*17+y*31+seed*x*y)%29)-14;const grout=kind==="stone"&&((x+64)%128<3||(y+64)%128<3);const base=kind==="bark"?88:kind==="stone"?146:kind==="water"?116:72;const v=Math.max(0,Math.min(255,base+wave+noise-(grout?38:0)));image.data[i]=kind==="water"?v*.77:v;image.data[i+1]=kind==="bark"?v*.83:kind==="water"?v*1.05:kind==="stone"?v*.91:v;image.data[i+2]=kind==="bark"?v*.62:kind==="water"?v*1.1:kind==="stone"?v*.78:v*.72;image.data[i+3]=255;}
  ctx.putImageData(image,0,0);const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(kind==="bark"?1:10,kind==="bark"?2:12);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

function createSunsetSkyTexture(){
  const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=512;
  const ctx=canvas.getContext("2d");
  const sky=ctx.createLinearGradient(0,0,0,512);
  sky.addColorStop(0,"#252b3d");
  sky.addColorStop(.24,"#454052");
  sky.addColorStop(.42,"#874737");
  sky.addColorStop(.56,"#bd512b");
  sky.addColorStop(.68,"#e77b31");
  sky.addColorStop(.76,"#eeb04b");
  sky.addColorStop(1,"#654734");
  ctx.fillStyle=sky;ctx.fillRect(0,0,canvas.width,canvas.height);
  const horizonGlow=ctx.createRadialGradient(512,330,12,512,330,370);
  horizonGlow.addColorStop(0,"rgba(255,230,157,.82)");
  horizonGlow.addColorStop(.2,"rgba(255,164,65,.5)");
  horizonGlow.addColorStop(.56,"rgba(205,69,32,.2)");
  horizonGlow.addColorStop(1,"rgba(205,69,32,0)");
  ctx.fillStyle=horizonGlow;ctx.fillRect(120,0,784,512);
  const leftGlow=ctx.createRadialGradient(230,300,5,230,300,310);
  leftGlow.addColorStop(0,"rgba(193,73,39,.34)");leftGlow.addColorStop(1,"rgba(193,73,39,0)");
  ctx.fillStyle=leftGlow;ctx.fillRect(0,0,540,512);
  const rightGlow=ctx.createRadialGradient(820,320,5,820,320,320);
  rightGlow.addColorStop(0,"rgba(255,183,69,.3)");rightGlow.addColorStop(1,"rgba(255,183,69,0)");
  ctx.fillStyle=rightGlow;ctx.fillRect(480,0,544,512);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

function createGarden(scene, playerSource, companionSource) {
  const root=new THREE.Group();root.name="ancientRoyalGarden";scene.add(root);
  const foliage=[],obstacles=[];
  const stone=mat(0xd0bd99,.92),trim=mat(0xb39468,.78),darkStone=mat(0x665748,.95),bark=mat(0xffffff,.96),leafA=mat(0x354533,.94),leafB=mat(0x596347,.9),water=new THREE.MeshPhysicalMaterial({color:0x72aeb2,roughness:.16,metalness:.08,transparent:true,opacity:.78,clearcoat:1,side:THREE.DoubleSide});
  stone.map=surfaceTexture("stone");stone.map.repeat.set(15,14);stone.color.set(0xffffff);stone.needsUpdate=true;
  bark.map=surfaceTexture("bark");bark.color.set(0xffffff);bark.needsUpdate=true;
  const sky=new THREE.Mesh(new THREE.SphereGeometry(125,48,32),new THREE.MeshBasicMaterial({map:createSunsetSkyTexture(),side:THREE.BackSide,fog:false,toneMapped:false}));root.add(sky);
  const sunGlowCanvas=document.createElement("canvas");sunGlowCanvas.width=sunGlowCanvas.height=256;
  const sunGlowContext=sunGlowCanvas.getContext("2d"),sunGlowGradient=sunGlowContext.createRadialGradient(128,128,4,128,128,128);
  sunGlowGradient.addColorStop(0,"rgba(255,242,196,.9)");sunGlowGradient.addColorStop(.16,"rgba(255,196,102,.56)");sunGlowGradient.addColorStop(.48,"rgba(235,112,42,.2)");sunGlowGradient.addColorStop(1,"rgba(217,91,31,0)");
  sunGlowContext.fillStyle=sunGlowGradient;sunGlowContext.fillRect(0,0,256,256);
  const sunGlowTexture=new THREE.CanvasTexture(sunGlowCanvas);
  sunGlowTexture.colorSpace=THREE.SRGBColorSpace;
  const sunGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:sunGlowTexture,color:0xffbb64,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  sunGlow.position.set(14,17,-77);sunGlow.scale.set(25,25,1);root.add(sunGlow);
  const settingSun=new THREE.Mesh(new THREE.SphereGeometry(2.4,32,24),new THREE.MeshBasicMaterial({color:0xffdd91,fog:false,toneMapped:false}));
  settingSun.position.set(14,17,-75);root.add(settingSun);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(120,110),mat(0x17191b,.98));floor.rotation.x=-Math.PI/2;floor.position.set(0,-.24,-32);floor.receiveShadow=true;root.add(floor);
  const square=new THREE.BoxGeometry(5,.18,5),lightTile=new THREE.InstancedMesh(square,mat(0xc8bea7,.94),24*22),darkTile=new THREE.InstancedMesh(square,mat(0x383a3b,.94),24*22),tileMatrix=new THREE.Object3D();let lightIndex=0,darkIndex=0;
  for(let row=0;row<22;row++)for(let col=0;col<24;col++){tileMatrix.position.set(-57.5+col*5,-.1,20.5-row*5);tileMatrix.updateMatrix();if((row+col)%2===0){lightTile.setMatrixAt(lightIndex++,tileMatrix.matrix);}else{darkTile.setMatrixAt(darkIndex++,tileMatrix.matrix);}}
  lightTile.count=lightIndex;darkTile.count=darkIndex;lightTile.receiveShadow=darkTile.receiveShadow=true;root.add(lightTile,darkTile);
  const pathPoints=[[0,9],[0,2],[0,-7],[2,-14],[5,-21],[5,-29],[2,-37],[0,-45]];
  const pathStone=mat(0x88785f,.94);pathStone.side=THREE.DoubleSide;
  const halfPath=2.4,leftEdge=[],rightEdge=[];
  for(let i=0;i<pathPoints.length;i++){
    const [x,z]=pathPoints[i],before=pathPoints[Math.max(0,i-1)],after=pathPoints[Math.min(pathPoints.length-1,i+1)];
    const normalize=(dx,dz)=>{const length=Math.hypot(dx,dz)||1;return [dx/length,dz/length];};
    const incoming=i===0?normalize(after[0]-x,after[1]-z):normalize(x-before[0],z-before[1]),outgoing=i===pathPoints.length-1?incoming:normalize(after[0]-x,after[1]-z);
    const n1=[-incoming[1],incoming[0]],n2=[-outgoing[1],outgoing[0]],miter=normalize(n1[0]+n2[0],n1[1]+n2[1]);
    const scale=Math.min(halfPath*2,halfPath/Math.max(.45,miter[0]*n2[0]+miter[1]*n2[1]));
    leftEdge.push([x+miter[0]*scale,z+miter[1]*scale]);rightEdge.push([x-miter[0]*scale,z-miter[1]*scale]);
  }
  const pathShape=new THREE.Shape(),outline=[...leftEdge,...rightEdge.reverse()];outline.forEach(([x,z],i)=>i?pathShape.lineTo(x,-z):pathShape.moveTo(x,-z));pathShape.closePath();
  const path=new THREE.Mesh(new THREE.ShapeGeometry(pathShape),pathStone);path.rotation.x=-Math.PI/2;path.position.y=.015;path.receiveShadow=true;root.add(path);
  function column(x,z,height=9){const group=new THREE.Group();group.position.set(x,0,z);root.add(group);const base=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.22,.5,16),trim);base.position.y=.25;base.castShadow=true;group.add(base);const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.62,.8,height,18),stone);shaft.position.y=.5+height/2;shaft.castShadow=true;shaft.receiveShadow=true;group.add(shaft);const capital=new THREE.Mesh(new THREE.CylinderGeometry(1.05,.68,.62,12),trim);capital.position.y=height+.81;capital.castShadow=true;group.add(capital);return group;}
  // Weathered arches and colonnades wrap an open garden courtyard.
  for(const side of [-1,1])for(let i=0;i<7;i++){
    const z=1-i*8,post=column(side*25,z,8.2+(i%2)*.55);box(root,[5.4,.72,1.6],trim,[side*25,9.05,z]);
    const vineMat=i%2?leafA:leafB;const points=[];for(let j=0;j<=16;j++){const u=j/16;points.push(new THREE.Vector3(side*25+Math.sin(u*9+i)*.75,8.4-u*7,z+Math.cos(u*10+i)*.38));}
    const vine=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),28,.075,5,false),vineMat);root.add(vine);foliage.push({mesh:vine,phase:i*.8});
    if(i%2===0){const arch=new THREE.Mesh(new THREE.TorusGeometry(4.8,.34,10,40,Math.PI),trim);arch.position.set(side*25,8.7,z-3.6);arch.rotation.z=Math.PI;root.add(arch);}
  }
  for(const x of [-13,13])column(x,-52,10);
  box(root,[30,1.1,2],trim,[0,10.8,-52]);
  const farArch=new THREE.Mesh(new THREE.TorusGeometry(10,.55,12,56,Math.PI),trim);farArch.position.set(0,8.2,-52);farArch.rotation.z=Math.PI;root.add(farArch);
  // Mature trees, ferns and flowering ground cover soften the old stonework.
  function tree(x,z,h=8){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.58,h*.55,12),bark);trunk.position.set(x,h*.275,z);trunk.castShadow=true;root.add(trunk);const rootFlare=new THREE.Mesh(new THREE.CylinderGeometry(.56,.92,.32,10),bark);rootFlare.position.set(x,.14,z);rootFlare.castShadow=true;root.add(rootFlare);for(let b=0;b<4;b++){const a=b*Math.PI/2+.3,branch=new THREE.Mesh(new THREE.CylinderGeometry(.045,.16,h*.27,8),bark);branch.position.set(x+Math.cos(a)*.72,h*.53,z+Math.sin(a)*.72);branch.rotation.z=Math.cos(a)*-.58;branch.rotation.x=Math.sin(a)*.44;branch.castShadow=true;root.add(branch);}for(let k=0;k<12;k++){const a=k*2.4,canopy=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),k%4===0?leafB:leafA),r=h*(.16+(k%3)*.016);canopy.position.set(x+Math.cos(a)*r*.65,h*(.65+(k%4)*.085),z+Math.sin(a)*r*.65);canopy.scale.set(r*1.35,h*.14,r*1.15);canopy.castShadow=true;root.add(canopy);foliage.push({mesh:canopy,phase:a+x});}obstacles.push({x,z,r:.85});}
  [[-18,4],[-31,-8],[-18,-17],[-31,-28],[-19,-39],[-29,-49],[18,3],[31,-9],[19,-19],[31,-30],[19,-42],[30,-50]].forEach(([x,z],i)=>tree(x,z,7.2+(i%4)*.7));
  for(let i=0;i<48;i++){const a=i*2.4,r=7+(i%6)*2.3,x=Math.cos(a)*r,z=-8-(i%20)*2.2;const shrub=new THREE.Mesh(new THREE.SphereGeometry(.72+(i%3)*.18,10,8),i%2?leafA:leafB);shrub.position.set(x,.46,z);shrub.scale.y=.64;shrub.castShadow=true;root.add(shrub);foliage.push({mesh:shrub,phase:a});}
  for(let i=0;i<42;i++){const x=Math.sin(i*4.8)*22,z=-4-(i%23)*2.15,stem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.028,.42,5),leafB);stem.position.set(x,.21,z);root.add(stem);for(let k=0;k<3;k++){const blade=new THREE.Mesh(new THREE.SphereGeometry(.15,7,5),k%2?leafA:leafB);blade.position.set(x+(k-1)*.12,.36,z+(k%2)*.1);blade.scale.set(.55,1.8,.4);root.add(blade);}}
  // A pair of carved fountains flank the winding stone walk.
  function basinAt(x,z,r=4){
    const g=new THREE.Group();g.position.set(x,0,z);root.add(g);
    const plinth=new THREE.Mesh(new THREE.CylinderGeometry(r+.55,r+.75,.5,48),darkStone);plinth.position.y=.25;plinth.receiveShadow=true;plinth.castShadow=true;g.add(plinth);
    const basin=new THREE.Mesh(new THREE.CylinderGeometry(r+.2,r,.72,48,1,true),trim);basin.position.y=.61;basin.castShadow=true;g.add(basin);
    const disk=new THREE.Mesh(new THREE.CircleGeometry(r,48),water);disk.rotation.x=-Math.PI/2;disk.position.y=.8;g.add(disk);
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(.42,.7,2.2,16),stone);stem.position.y=1.4;stem.castShadow=true;g.add(stem);
    const bowl=new THREE.Mesh(new THREE.CylinderGeometry(1.35,.55,.42,32),trim);bowl.position.y=2.62;bowl.castShadow=true;g.add(bowl);
    const jet=new THREE.Mesh(new THREE.CylinderGeometry(.035,.12,1.15,10),water);jet.position.y=3.35;g.add(jet);
    const streams=[],ripples=[];
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,x=Math.cos(a)*1.02,z=Math.sin(a)*1.02;const stream=new THREE.Mesh(new THREE.CylinderGeometry(.035,.085,1.52,8),water);stream.position.set(x,1.68,z);g.add(stream);streams.push(stream);const ripple=new THREE.Mesh(new THREE.TorusGeometry(.22,.025,6,24),water);ripple.rotation.x=-Math.PI/2;ripple.position.set(x,.83,z);g.add(ripple);ripples.push(ripple);}
    return {group:g,disk,jet,streams,ripples};
  }
  const fountains=[basinAt(-15,-16,3.3),basinAt(15,-16,3.3)];
  const centralFountain=basinAt(0,-29,5.2);
  // Rock ledges, a full width water curtain and a reflecting pool form the far cascade.
  const cliffmat=mat(0x574f45,.98),cliff=new THREE.Group();cliff.position.set(0,0,-57);root.add(cliff);
  for(let i=0;i<15;i++){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(1,1),i%3?cliffmat:darkStone);rock.position.set(-16+(i%8)*4,5+(i%4)*1.65,-(i%3)*1.1);rock.scale.set(3.3,2.6+(i%3)*.6,1.8);rock.castShadow=true;rock.receiveShadow=true;cliff.add(rock);}
  const waterfallTexture=surfaceTexture("water");waterfallTexture.repeat.set(2,2);
  const fallMaterial=new THREE.MeshPhysicalMaterial({color:0x9cc8c7,map:waterfallTexture,transparent:true,opacity:.74,roughness:.14,metalness:.12,side:THREE.DoubleSide,clearcoat:1});
  const waterfall=new THREE.Mesh(new THREE.PlaneGeometry(20,10,2,24),fallMaterial);waterfall.position.set(0,5,-54.4);root.add(waterfall);
  const pool=new THREE.Mesh(new THREE.CircleGeometry(13,64),water);pool.rotation.x=-Math.PI/2;pool.position.set(0,.06,-44);root.add(pool);
  const mist=[];for(let i=0;i<18;i++){const puff=new THREE.Mesh(new THREE.SphereGeometry(.45+(i%4)*.18,10,8),new THREE.MeshBasicMaterial({color:0xd4e1dd,transparent:true,opacity:.12,depthWrite:false}));puff.position.set(Math.sin(i*2.4)*9,.35+(i%4)*.28,-43-Math.cos(i*1.7)*3);root.add(puff);mist.push({mesh:puff,phase:i*1.3,homeX:puff.position.x,homeY:puff.position.y});}
  // Tall bronze braziers and small stone urns add scale without closing the courtyard.
  const bronze=mat(0x69583d,.52,.45);
  for(const x of [-21,21])for(const z of [3,-12,-27]){
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.68,.88,.75,12),darkStone);foot.position.set(x,.38,z);foot.castShadow=true;root.add(foot);
    const urn=new THREE.Mesh(new THREE.CylinderGeometry(.48,.2,.85,12),bronze);urn.position.set(x,1.15,z);urn.castShadow=true;root.add(urn);
  }
  let companion=null,avatar=null;
  function makeFigure(source,position){
    if(!source)return null;
    const figure=source.clone(true);figure.position.set(...position);figure.rotation.set(0,0,0);figure.scale.set(.4,.4,.4);
    figure.getObjectByName("selectionRing")?.removeFromParent();
    const lights=[];
    figure.traverse(node=>{
      if(node.isPointLight){lights.push(node);return;}
      if(!node.isMesh)return;
      node.material=(Array.isArray(node.material)?node.material:[node.material]).map(sourceMaterial=>{
        const copy=sourceMaterial.clone();
        if(copy.emissive&&sourceMaterial.userData.baseEmissive){copy.emissive.copy(sourceMaterial.userData.baseEmissive);copy.emissiveIntensity=sourceMaterial.userData.baseEmissiveIntensity??0;}
        copy.opacity=1;copy.transparent=false;
        return copy;
      });
      if(node.material.length===1)node.material=node.material[0];
    });
    lights.forEach(light=>light.removeFromParent());root.add(figure);return figure;
  }
  function setFigures(mainCharacter,npcCharacter){
    avatar?.removeFromParent();companion?.removeFromParent();
    avatar=makeFigure(mainCharacter,[0,0,7]);
    // Keep the companion beside the central fountain, in view from the path.
    companion=makeFigure(npcCharacter,[6.5,0,-23]);
  }
  setFigures(playerSource,companionSource);
  const sun=new THREE.DirectionalLight(0xffb75f,1.35);sun.position.set(-15,18,-28);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);root.add(sun);root.add(new THREE.HemisphereLight(0xffbd7a,0x574239,.9));
  return {root,obstacles,foliage,pathPoints,fountains,centralFountain,waterfall,waterfallTexture,pool,mist,get companion(){return companion;},get avatar(){return avatar;},setFigures};
}

export function createGardenGame({scene,camera,renderer,source,companionSource,boardRoot,onExit,ui}) {
  const world=createGarden(scene,source,companionSource); world.root.visible=false;
  let sourceVisibleBeforeGarden=source?.visible;
  let companionVisibleBeforeGarden=companionSource?.visible;
  const originalFogColor=scene.fog?.color.clone()||null;
  const state={active:false,transitioning:false,paused:false,phase:"garden",dialogueOpen:false,history:[],memory:[],lastEvent:"",cooldown:0,keys:new Set(),velocity:new THREE.Vector3(),yaw:0,pitch:0,mouseDown:false,hasIntro:false,conversationActive:false,conversationRound:0,reactionPose:0,choiceHistory:[],revealPending:false,meeting:false,lastChoiceIndex:1};
  const characterId=()=>companionSource?.userData?.spec?.id||"forest";
  const profile=()=>profiles[characterId()]||profiles.forest;
  const player=new THREE.Vector3(0,1.65,7), direction=new THREE.Vector3();
  const hud=ui.hud, dialogue=ui.dialogue, speechBubble=ui.speechBubble, title=ui.title, hint=ui.hint, speaker=ui.speaker, text=ui.text, choices=ui.choices, prompt=ui.prompt, launch=ui.launch, transition=ui.transition;
  const mapCtx=ui.map?.getContext("2d");
  const progressBar=ui.conversationProgress;
  let typeTimer=null;
  let ambience=null;
  function startAmbience(){
    const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;
    if(!ambience){
      const context=new AudioContext(),master=context.createGain();master.gain.value=.0001;master.connect(context.destination);
      const toneA=context.createOscillator(),toneB=context.createOscillator(),toneGain=context.createGain();
      toneA.type="sine";toneA.frequency.value=47;toneB.type="sine";toneB.frequency.value=62;toneGain.gain.value=.0022;toneA.connect(toneGain);toneB.connect(toneGain);toneGain.connect(master);toneA.start();toneB.start();
      const buffer=context.createBuffer(1,context.sampleRate*3,context.sampleRate),channel=buffer.getChannelData(0);for(let i=0;i<channel.length;i++)channel[i]=(Math.random()*2-1)*.12;
      const noise=context.createBufferSource(),filter=context.createBiquadFilter(),windGain=context.createGain();noise.buffer=buffer;noise.loop=true;filter.type="lowpass";filter.frequency.value=430;windGain.gain.value=.09;noise.connect(filter);filter.connect(windGain);windGain.connect(master);noise.start();ambience={context,master};
    }
    ambience.context.resume();ambience.master.gain.setTargetAtTime(.7,ambience.context.currentTime,1.4);
  }
  function fadeAmbience(){if(ambience)ambience.master.gain.setTargetAtTime(.0001,ambience.context.currentTime,.7);}
  function drawMap(){
    if(!mapCtx)return;
    const c=mapCtx,w=c.canvas.width,h=c.canvas.height,xMin=-42,xMax=45,zTop=18,zBottom=-72;
    const px=x=>(x-xMin)/(xMax-xMin)*w, py=z=>(zTop-z)/(zTop-zBottom)*h;
    c.clearRect(0,0,w,h);
    const terrain=c.createLinearGradient(0,0,w,h);terrain.addColorStop(0,"#453923");terrain.addColorStop(.42,"#66553a");terrain.addColorStop(1,"#30291e");c.fillStyle=terrain;c.fillRect(0,0,w,h);
    for(const [x,y,r,color] of [[65,70,92,"rgba(208,166,91,.15)"],[294,113,106,"rgba(125,88,49,.16)"],[178,263,100,"rgba(166,139,81,.12)"]]){const glow=c.createRadialGradient(x,y,2,x,y,r);glow.addColorStop(0,color);glow.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=glow;c.fillRect(x-r,y-r,r*2,r*2);}
    // Paper grain and inked contour marks give the map an old, hand-kept atlas feel.
    for(let i=0;i<180;i++){const x=(i*73+19)%w,y=(i*137+31)%h,r=1+(i%3)*.45;c.fillStyle=i%2?"rgba(242,218,164,.11)":"rgba(27,21,15,.13)";c.beginPath();c.ellipse(x,y,r*1.8,r,.4,0,Math.PI*2);c.fill();}
    c.save();c.strokeStyle="rgba(221,190,128,.13)";c.lineWidth=1;
    for(let j=0;j<4;j++){c.beginPath();c.ellipse(35+j*7,52+j*4,31+j*9,17+j*7,-.45,.1,Math.PI*1.6);c.stroke();c.beginPath();c.ellipse(w-39-j*6,h-48-j*4,28+j*9,17+j*7,.35,Math.PI,Math.PI*2.5);c.stroke();}c.restore();
    // Reflecting pools and the far waterfall are marked in cool, luminous water tones.
    for(const [x,z,r] of [[-15,-16,4.2],[15,-16,4.2],[0,-29,6.4],[0,-44,8.5]]){
      const mx=px(x),my=py(z);c.fillStyle="#294c4a";c.strokeStyle="#7ba7a0";c.lineWidth=1.5;c.beginPath();c.arc(mx,my,r,0,Math.PI*2);c.fill();c.stroke();
      c.strokeStyle="rgba(186,217,190,.32)";c.lineWidth=1;c.beginPath();c.arc(mx,my,r*.58,0,Math.PI*2);c.stroke();
    }
    c.strokeStyle="#9db8a2";c.lineWidth=3;c.lineCap="round";c.beginPath();c.moveTo(px(-3),py(-55));c.bezierCurveTo(px(-1),py(-52),px(2),py(-48),px(0),py(-44));c.stroke();
    c.strokeStyle="rgba(48,34,22,.62)";c.lineWidth=13;c.lineCap="round";c.lineJoin="round";c.beginPath();
    world.pathPoints.forEach(([x,z],i)=>i?c.lineTo(px(x),py(z)):c.moveTo(px(x),py(z)));c.stroke();
    c.strokeStyle="#b7965b";c.lineWidth=5;c.beginPath();world.pathPoints.forEach(([x,z],i)=>i?c.lineTo(px(x),py(z)):c.moveTo(px(x),py(z)));c.stroke();
    c.strokeStyle="#e2c98f";c.lineWidth=1.4;c.setLineDash([2,5]);c.beginPath();world.pathPoints.forEach(([x,z],i)=>i?c.lineTo(px(x),py(z)):c.moveTo(px(x),py(z)));c.stroke();c.setLineDash([]);
    for(const o of world.obstacles){const x=px(o.x),y=py(o.z),r=Math.max(3,o.r*2.35);c.fillStyle="#334a32";c.strokeStyle="#8b9f69";c.lineWidth=1.2;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.stroke();c.fillStyle="#a2ad78";c.beginPath();c.arc(x,y,1.3,0,Math.PI*2);c.fill();}
    for(const [x,z] of [[-15,-16],[15,-16],[0,-29]]){c.fillStyle="#d2b474";c.beginPath();c.arc(px(x),py(z),2.1,0,Math.PI*2);c.fill();}
    if(world.companion){c.fillStyle="#f1d591";c.beginPath();c.arc(px(world.companion.position.x),py(world.companion.position.z),4,0,Math.PI*2);c.fill();}
    const a=state.yaw;
    const x=px(player.x),y=py(player.z),playerGlow=c.createRadialGradient(x,y,1,x,y,17);playerGlow.addColorStop(0,"rgba(255,224,145,.5)");playerGlow.addColorStop(1,"rgba(255,224,145,0)");c.fillStyle=playerGlow;c.fillRect(x-17,y-17,34,34);
    c.save();c.translate(x,y);c.rotate(a);c.fillStyle="#f0c878";c.strokeStyle="#fff0c8";c.lineWidth=2;c.beginPath();c.moveTo(0,-10);c.lineTo(7,8);c.lineTo(0,5);c.lineTo(-7,8);c.closePath();c.fill();c.stroke();c.restore();
    c.strokeStyle="rgba(221,185,116,.8)";c.lineWidth=2;c.strokeRect(5,5,w-10,h-10);c.strokeStyle="rgba(221,185,116,.46)";c.lineWidth=1;c.strokeRect(10,10,w-20,h-20);
    // Small engraved corner rosettes serve as embroidery around the map frame.
    for(const [cx,cy] of [[17,17],[w-17,17],[17,h-17],[w-17,h-17]]){c.save();c.translate(cx,cy);c.strokeStyle="rgba(231,199,133,.88)";c.lineWidth=1;for(let k=0;k<8;k++){c.rotate(Math.PI/4);c.beginPath();c.ellipse(0,-4,1.8,4,0,0,Math.PI*2);c.stroke();}c.beginPath();c.arc(0,0,2,0,Math.PI*2);c.stroke();c.restore();}
  }
  function positionSpeechBubble(){
    if(!speechBubble||!world.companion)return;
    camera.updateMatrixWorld(true);
    const anchor=world.companion.position.clone().add(new THREE.Vector3(0,4.1,0)).project(camera);
    const screenX=(anchor.x*.5+.5)*innerWidth,screenY=(-anchor.y*.5+.5)*innerHeight;
    const width=speechBubble.offsetWidth||innerWidth*.34;
    const height=speechBubble.offsetHeight||180;
    const left=THREE.MathUtils.clamp(screenX,12,innerWidth-width-12);
    const top=THREE.MathUtils.clamp(screenY,height+12,innerHeight-12);
    speechBubble.style.left=`${left}px`;speechBubble.style.top=`${top}px`;
  }
  function say(message,options,tag="walk") {
    clearInterval(typeTimer);
    state.dialogueOpen=true;state.answerPending=false;if(tag!=="conversation"){state.velocity.set(0,0,0);state.keys.clear();}state.lastEvent=tag;hud.classList.add("dialogue-open");dialogue.classList.add("show");hud.classList.toggle("conversation-mode",tag==="conversation");speaker.textContent=profile().name.toUpperCase();text.textContent="";choices.replaceChildren();choices.classList.remove("choices-visible");positionSpeechBubble();
    if(progressBar)progressBar.style.width=tag==="conversation"||tag==="situation"?`${((state.conversationRound+1)/6)*100}%`:tag==="final-line"?"100%":"0%";
    const buttons=[];
    options.forEach((option,i)=>{const label=typeof option==="string"?option:option.label;const button=document.createElement("button");button.type="button";button.disabled=true;button.textContent=label;button.addEventListener("click",()=>{if(state.answerPending)return;state.answerPending=true;choices.querySelectorAll("button").forEach(choice=>choice.disabled=true);button.classList.add("selected");setTimeout(()=>answer(i),260);});choices.append(button);buttons.push(button);});
    let cursor=0;const full=String(message);typeTimer=setInterval(()=>{cursor=Math.min(full.length,cursor+2);text.textContent=full.slice(0,cursor);if(cursor>=full.length){clearInterval(typeTimer);buttons.forEach(button=>button.disabled=false);choices.classList.add("choices-visible");}},13);
  }
  function showReveal(p){
    const picked=state.choiceHistory.map(item=>item.text).filter(Boolean);
    const counts=[0,0,0];
    state.choiceHistory.forEach(item=>{if(item.choice>=0&&item.choice<=2)counts[item.choice]++;});
    const styleNames=["A PEACEKEEPER", "A THOUGHTFUL EXPLORER", "A CLEAR BOUNDARY-SETTER"];
    const styleDescriptions=[
      "You often kept the exchange gentle and open. You may give others room before naming what you need.",
      "You often asked for context and looked for another perspective. Curiosity helped you slow the conversation down.",
      "You often named your needs and protected your choice. You made space for care without giving up your voice."
    ];
    const maxCount=Math.max(...counts);
    const leading=counts.flatMap((count,index)=>count===maxCount?[index]:[]);
    const styleIndex=leading.length===1?leading[0]:1;
    ui.resultStyle.textContent=styleNames[styleIndex];
    ui.resultDescription.textContent=styleDescriptions[styleIndex];
    ui.resultCounts.textContent=`YOUR CHOICES · ${counts[0]} OPEN · ${counts[1]} CURIOUS · ${counts[2]} ASSERTIVE`;
    const curious=picked.filter(value=>/\?|why|what|how|tell me|explain/i.test(value));
    const boundaries=picked.filter(value=>/prefer|my own|say no|can't|cannot|won't|limit|room to|i need|i want|not responsible|let me/i.test(value));
    const challenged=picked.filter(value=>/why|what happens|does your past|not everything|not decide|not responsible|own words|crossed a line|still matters|choose for myself/i.test(value));
    ui.revealArchetype.textContent=`THE GAME: ${p.game}`;ui.revealGame.textContent=p.game;ui.revealFinal.textContent=p.final;ui.revealInsight.textContent=`INSIGHT: ${p.insight}`;
    ui.reflectionNoticed.textContent=curious.length?`WHAT YOU NOTICED · You paused to ask for context or reasons in ${curious.length} of your choices.`:"WHAT YOU NOTICED · You responded to what was said in front of you, one moment at a time.";
    ui.reflectionChallenged.textContent=challenged.length?`WHAT YOU QUESTIONED · ${challenged.slice(0,2).map(value=>`“${value}”`).join(" · ")}`:"WHAT YOU QUESTIONED · You chose to stay with the other person's account before challenging it.";
    ui.reflectionBoundary.textContent=boundaries.length?`WHERE YOU SET A BOUNDARY · You made room for your own choice in ${boundaries.length} response${boundaries.length===1?"":"s"}.`:`WHERE YOU SET A BOUNDARY · Your responses leaned toward keeping the conversation open; you can revisit any moment and choose differently.`;
    dialogue.classList.remove("show");hud.classList.remove("dialogue-open","conversation-mode");ui.reveal.classList.add("show");state.dialogueOpen=true;state.revealPending=false;
  }
  function answer(index,custom="") {
    if(!state.answerPending)state.answerPending=true;
    hud.classList.remove("dialogue-open");
    const p=profile(); state.history.push({character:p.name,tag:state.lastEvent,choice:index,custom}); state.memory.push(index);
    if(state.lastEvent==="situation"){
      const selected=p.options[state.conversationRound]?.[index];
      state.choiceHistory.push({round:state.conversationRound,choice:index,text:selected||custom});
      state.lastChoiceIndex=index;
      state.conversationRound=Math.min(5,state.conversationRound+1);
      state.dialogueOpen=false;dialogue.classList.remove("show");state.cooldown=.6;
      hint.textContent="Continue along the garden path.";
      return;
    }
    if(state.conversationActive&&state.lastEvent==="conversation"){
      state.reactionPose=index===0?-.045:index===1?.035:.075;
      const selected=p.options[state.conversationRound]?.[index];
      state.choiceHistory.push({round:state.conversationRound,choice:index,text:selected?.label||selected||custom});
      if(state.conversationRound<5){
        const next=state.conversationRound+1;
        state.dialogueOpen=false; dialogue.classList.remove("show"); state.cooldown=.8;
        const reaction=p.reacts[index]||p.reacts[1];
        state.lastChoiceIndex=index;
        const timer=setTimeout(()=>{if(state.active&&state.conversationActive){state.conversationRound=next;const question=getFollowupQuestion(characterId(),next-1,index);say(`${reaction}\n\n${question}`,p.options[next],"conversation");}},700);
        return;
      }
      state.conversationActive=false;state.revealPending=true;state.cooldown=0;
      say(`${p.reacts[index]}\n\n${p.final}`,[],"final-line");
      setTimeout(()=>{if(state.active&&state.revealPending)showReveal(p);},4500);
      return;
    }
    state.dialogueOpen=false;dialogue.classList.remove("show");state.cooldown=7;hint.textContent=custom||"Let's keep walking.";
  }
  function syncCamera(){camera.position.set(player.x-Math.sin(state.yaw)*5,player.y+2.1,player.z+Math.cos(state.yaw)*5);camera.lookAt(player.x+Math.sin(state.yaw)*4,player.y+.25+Math.sin(state.pitch)*3,player.z-Math.cos(state.yaw)*4);}
  function restart(){clearInterval(typeTimer);state.phase="garden";state.dialogueOpen=false;state.paused=false;state.history.length=0;state.memory.length=0;state.choiceHistory.length=0;state.lastEvent="";state.lastChoiceIndex=1;state.cooldown=0;state.hasIntro=true;state.conversationActive=false;state.conversationRound=0;state.reactionPose=0;state.revealPending=false;state.npcApproached=false;state.meeting=false;state.answerPending=false;state.velocity.set(0,0,0);state.keys.clear();player.set(0,1.65,7);state.yaw=0;state.pitch=0;if(world.avatar){world.avatar.position.set(0,0,7);world.avatar.rotation.set(0,Math.PI,0);}if(world.companion){world.companion.position.set(6.5,0,-23);world.companion.rotation.set(0,0,0);}syncCamera();dialogue.classList.remove("show");hud.classList.remove("paused","conversation-mode");ui.reveal.classList.remove("show");ui.restart.classList.remove("show");ui.exit.classList.add("show");hint.textContent="WASD / ARROWS TO MOVE · DRAG TO LOOK · MAP AT TOP RIGHT · EXIT GAME TO LEAVE";drawMap();}
  function prepare(nextSource,nextCompanion){source=nextSource||source;companionSource=nextCompanion||companionSource;world.setFigures(source,companionSource);sourceVisibleBeforeGarden=source?.visible;companionVisibleBeforeGarden=companionSource?.visible;restart();}
  function start(){
    if(state.active)return;
    sourceVisibleBeforeGarden=source?.visible;
    companionVisibleBeforeGarden=companionSource?.visible;
    if(source)source.visible=false;
    if(companionSource)companionSource.visible=false;
    state.hasIntro=true;state.answerPending=false;
    state.active=true;state.transitioning=true; launch.classList.remove("show");startAmbience();
    document.body.classList.add("garden-active"); title.textContent="THE ANCIENT GARDEN"; hint.textContent=`YOU ARE ${source?.userData?.spec?.name||"THE PLAYER"} · MEET ${companionSource?.userData?.spec?.name||"YOUR COMPANION"} ALONG THE PATH`; hud.classList.add("show");ui.exit.classList.add("show");drawMap();
    transition.querySelector("strong").textContent="ENTER THEIR WORLD.";
    const focus=new THREE.Vector3();source?.getWorldPosition?.(focus);
    const startPos=camera.position.clone(),viewDirection=camera.getWorldDirection(new THREE.Vector3());
    const startLook=startPos.clone().add(viewDirection.multiplyScalar(7));
    const destination=focus.clone().addScaledVector(viewDirection,-3.2);destination.y=Math.max(2.4,focus.y+1.0);
    const begin=performance.now(),duration=850;
    function dolly(now){
      const p=THREE.MathUtils.clamp((now-begin)/duration,0,1),e=p*p*(3-2*p);
      camera.position.lerpVectors(startPos,destination,e);camera.lookAt(startLook.lerp(focus,e));
      if(p<1){requestAnimationFrame(dolly);return;}
      transition.classList.add("show");
      setTimeout(()=>{if(boardRoot)boardRoot.visible=false;world.root.visible=true;if(scene.fog)scene.fog.color.set(0x9b6846);syncCamera();state.transitioning=false;camera.fov=56;camera.updateProjectionMatrix();setTimeout(()=>{transition.classList.remove("show");state.hasIntro=true;hint.textContent="WALK THE GARDEN PATH. THE STORIES WILL UNFOLD AS YOU GO.";},350);},550);
    }
    requestAnimationFrame(dolly);
  }
  ui.restart.addEventListener("click",()=>{restart();ui.restart.classList.remove("show");ui.exit.classList.add("show");});
  ui.exit.addEventListener("click",()=>{state.conversationActive=false;state.revealPending=false;fadeAmbience();transition.querySelector("strong").textContent="RETURN TO THE COURTYARD.";transition.classList.add("show");setTimeout(()=>{state.active=false;world.root.visible=false;if(source)source.visible=sourceVisibleBeforeGarden??true;if(companionSource)companionSource.visible=companionVisibleBeforeGarden??true;if(originalFogColor&&scene.fog)scene.fog.color.copy(originalFogColor);if(boardRoot)boardRoot.visible=true;hud.classList.remove("show","paused","conversation-mode");ui.reveal.classList.remove("show");document.body.classList.remove("garden-active");onExit?.();setTimeout(()=>transition.classList.remove("show"),1250);},450);});
  ui.playAgain.addEventListener("click",()=>{restart();hint.textContent="WALK THE GARDEN PATH. THE STORIES WILL UNFOLD AS YOU GO.";});
  ui.returnCourtyard.addEventListener("click",()=>ui.exit.click());
  function blocked(x,z){
    if(x < -40||x>43||z>16||z < -70) return true;
    for(const o of world.obstacles){if(o.r>0&&Math.hypot(x-o.x,z-o.z)<o.r+.38)return true;}
    return false;
  }
  function onKeyDown(e){if(!state.active)return;if(e.key==="Escape"){e.preventDefault();state.paused=!state.paused;hud.classList.toggle("paused",state.paused);return;}if(state.dialogueOpen){if(["1","2","3"].includes(e.key)){e.preventDefault();choices.children[Number(e.key)-1]?.click();return;}if(!state.conversationActive)return;}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();state.keys.add(e.key.toLowerCase());}
  function onKeyUp(e){state.keys.delete(e.key.toLowerCase());}
  window.addEventListener("keydown",onKeyDown);window.addEventListener("keyup",onKeyUp);
  ui.pad?.querySelectorAll("[data-move]").forEach(button=>{
    const key=button.dataset.move;
    button.addEventListener("pointerdown",e=>{e.preventDefault();button.setPointerCapture?.(e.pointerId);state.keys.add(key);});
    const release=()=>state.keys.delete(key);
    button.addEventListener("pointerup",release);button.addEventListener("pointercancel",release);button.addEventListener("lostpointercapture",release);
  });
  ui.resume?.addEventListener("click",()=>{state.paused=false;hud.classList.remove("paused");});
  function look(dx,dy){state.yaw-=dx*.003;state.pitch=THREE.MathUtils.clamp(state.pitch-dy*.0025,-.55,.55);}
  function update(dt,t){
    if(!state.active||state.transitioning||state.paused)return;
    state.cooldown=Math.max(0,state.cooldown-dt);
    if(state.keys.has("escape")){state.keys.delete("escape");renderer.domElement.blur();}
    const forward=(state.keys.has("w")||state.keys.has("arrowup"))?1:0; const back=(state.keys.has("s")||state.keys.has("arrowdown"))?1:0;
    const left=(state.keys.has("a")||state.keys.has("arrowleft"))?1:0; const right=(state.keys.has("d")||state.keys.has("arrowright"))?1:0;
    const speed=(state.keys.has("shift")?7.4:4.2); const target=new THREE.Vector3();
    if(!state.meeting&&(!state.dialogueOpen||state.conversationActive)){target.x=Math.sin(state.yaw)*(forward-back)+Math.cos(state.yaw)*(right-left);target.z=-Math.cos(state.yaw)*(forward-back)+Math.sin(state.yaw)*(right-left);}
    if(target.lengthSq()>1)target.normalize();target.multiplyScalar(speed);
    state.velocity.x=THREE.MathUtils.damp(state.velocity.x,target.x,5,dt);state.velocity.z=THREE.MathUtils.damp(state.velocity.z,target.z,5,dt);
    let nx=player.x+state.velocity.x*dt,nz=player.z+state.velocity.z*dt;
    if(!blocked(nx,player.z))player.x=nx;else state.velocity.x=0;
    if(!blocked(player.x,nz))player.z=nz;else state.velocity.z=0;
    if(state.meeting&&world.companion){
      const dx=world.companion.position.x-player.x,dz=world.companion.position.z-player.z,distance=Math.hypot(dx,dz);
      state.yaw=Math.atan2(dx,-dz);
      if(distance>1.7){const step=Math.min(distance-1.7,2.5*dt);player.x+=dx/distance*step;player.z+=dz/distance*step;}
      else {const p=profile(),previousChoice=p.options[4]?.[state.lastChoiceIndex];state.meeting=false;state.conversationActive=true;state.conversationRound=5;state.velocity.set(0,0,0);say(`${acknowledgeChoice(previousChoice)}\n\n${getFollowupQuestion(characterId(),4,state.lastChoiceIndex)}`,p.options[5],"conversation");}
    }
    player.y=1.65+Math.min(.035,Math.hypot(state.velocity.x,state.velocity.z)*.006)*Math.sin(t*9);
    direction.set(Math.sin(state.yaw)*Math.cos(state.pitch),Math.sin(state.pitch),-Math.cos(state.yaw)*Math.cos(state.pitch));
    if(world.avatar){world.avatar.position.set(player.x,0,player.z);world.avatar.rotation.y=Math.PI-state.yaw;const robe=world.avatar.getObjectByName("robeMotion");if(robe)robe.rotation.z=Math.sin(t*1.2)*.018+Math.min(.05,Math.hypot(state.velocity.x,state.velocity.z)*.01);}
    syncCamera();
    if(world.companion){world.companion.rotation.y=Math.atan2(player.x-world.companion.position.x,player.z-world.companion.position.z);world.companion.rotation.x=THREE.MathUtils.damp(world.companion.rotation.x,state.reactionPose,3,dt);}
    world.foliage.forEach(({mesh,phase})=>{mesh.rotation.z+=Math.sin(t*.32+phase)*.00008;mesh.rotation.x=Math.cos(t*.28+phase)*.012;});
    world.waterfallTexture.offset.y=(t*.18)%1;world.waterfall.material.opacity=.7+Math.sin(t*1.2)*.035;world.pool.material.opacity=.74+Math.sin(t*1.4)*.035;
    world.fountains.forEach((f,i)=>{f.disk.material.opacity=.75+Math.sin(t*1.2+i)*.04;f.jet.scale.y=.9+Math.sin(t*2.2+i)*.1;f.streams.forEach((stream,k)=>{stream.scale.y=.96+Math.sin(t*2.1+i+k)*.025;});f.ripples.forEach((ripple,k)=>{const pulse=.88+((t*.42+k*.25+i)%1)*.25;ripple.scale.setScalar(pulse);ripple.material.opacity=.48+Math.sin(t*2+k+i)*.12;});});
    world.centralFountain.jet.scale.y=.9+Math.sin(t*2.05)*.1;world.centralFountain.streams.forEach((stream,k)=>{stream.scale.y=.96+Math.sin(t*2.2+k)*.025;});world.centralFountain.ripples.forEach((ripple,k)=>{const pulse=.88+((t*.42+k*.25)%1)*.25;ripple.scale.setScalar(pulse);ripple.material.opacity=.48+Math.sin(t*2+k)*.12;});
    world.mist.forEach(({mesh,phase,homeX,homeY})=>{mesh.position.y=homeY+Math.sin(t*.7+phase)*.16;mesh.position.x=homeX+Math.sin(t*.16+phase)*.35;});
    if(!state.dialogueOpen&&!state.conversationActive&&!state.npcApproached){
      const situationStops=[-2,-8,-14,-20,-26];
      if(state.conversationRound<5&&player.z<=situationStops[state.conversationRound]){
        const p=profile();
        const round=state.conversationRound;
        const previousChoice=round>0?p.options[round-1]?.[state.lastChoiceIndex]:"";
        const response=round===0?"":`${acknowledgeChoice(previousChoice)}\n\n`;
        say(`${response}${round===0?p.scenes[0]:getFollowupQuestion(characterId(),round-1,state.lastChoiceIndex)}`,p.options[round],"situation");
      } else if(state.conversationRound>=5&&world.companion&&player.distanceTo(world.companion.position)<4.2){
        state.npcApproached=true;state.meeting=true;state.velocity.set(0,0,0);state.keys.clear();
        hint.textContent=`MEETING ${profile().name.toUpperCase()}…`;
      }
    }
    prompt.classList.add("show");
    prompt.textContent=state.meeting?`MEETING ${profile().name.toUpperCase()}…`:state.conversationActive?`TALKING WITH ${profile().name.toUpperCase()} · ${state.conversationRound+1} / 6`:state.conversationRound<5?`SITUATION ${state.conversationRound+1} / 6 · WALK THE PATH`:`APPROACH ${profile().name.toUpperCase()} TO TALK`;
    positionSpeechBubble();
    drawMap();
  }
  function activate(){start();}
  return {world,state,start,activate,prepare,update,look,get active(){return state.active;},setLaunchVisible(v){launch.classList.toggle("show",v&&!state.active);}};
}

function darkMat(){return new THREE.MeshStandardMaterial({color:0x31362e,roughness:.85});}
