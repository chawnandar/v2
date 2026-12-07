// import * as THREE from "three";
// import { scene, delta } from "../main.js";

// export function createOtherSouls() {
//   const otherSouls = [];

//   const soulColors = [
//     0xffd5a1, 0xf6c6d9, 0xb8d8cf, 0xd8c7ff, 0xffe8a6, 0xc6d5ff,
//   ];

//   function randomPosition() {
//     let x, z;

//     do {
//       x = (Math.random() - 0.5) * 65;
//       z = (Math.random() - 0.5) * 65;
//     } while (isInsideLake(x, z, 1.5));

//     return new THREE.Vector3(x, 0.8, z);
//   }

//   function createOtherSouls() {
//     for (let i = 0; i < 12; i++) {
//       const soul = createSoul(
//         soulColors[i % soulColors.length],
//         0.28 + Math.random() * 0.1,
//       );

//       soul.group.position.copy(randomPosition());

//       let behavior = "wander";
//       if (i < 3) behavior = "sleep";
//       else if (i < 6) behavior = "chase";

//       if (behavior === "sleep") {
//         const shelter = shelters[i % shelters.length];

//         soul.group.position.set(
//           shelter.position.x + (Math.random() - 0.5) * 0.8,
//           0.35,
//           shelter.position.z + (Math.random() - 0.5) * 0.4,
//         );

//         soul.group.scale.set(1.15, 0.55, 0.8);

//         const zzz = createZzzSprite();
//         zzz.position.set(0, 1.15, 0);
//         soul.group.add(zzz);
//         soul.zzz = zzz;
//       }

//       scene.add(soul.group);

//       otherSouls.push({
//         ...soul,
//         behavior,
//         target: randomPosition(),
//         speed: 1 + Math.random() * 1.2,
//         timer: Math.random() * 3,
//         phase: Math.random() * Math.PI * 2,
//       });
//     }
//   }

//   //  ------------------------  OTHER SOUL BEHAVIOR

//   function updateOtherSouls(delta, time) {
//     otherSouls.forEach((soul) => {
//       soul.timer -= delta;
//       const position = soul.group.position;

//       if (soul.behavior === "sleep") {
//         soul.glow.scale.setScalar(1 + Math.sin(time * 1.5 + soul.phase) * 0.06);

//         position.y = 0.35 + Math.sin(time * 1.2 + soul.phase) * 0.035;

//         if (soul.zzz) {
//           soul.zzz.position.y = 1.15 + Math.sin(time * 1.5 + soul.phase) * 0.12;

//           soul.zzz.material.rotation = Math.sin(time + soul.phase) * 0.08;
//         }

//         return;
//       }

//       if (soul.behavior === "chase") {
//         if (soul.timer <= 0) {
//           soul.timer = 2 + Math.random() * 3;
//           soul.behavior = Math.random() > 0.3 ? "chase" : "wander";
//         }

//         if (soul.behavior === "chase") {
//           soul.target.copy(playerOrb.position);
//         }
//       }

//       if (soul.behavior === "wander" && soul.timer <= 0) {
//         soul.target = randomPosition();
//         soul.timer = 3 + Math.random() * 5;
//       }

//       const dx = soul.target.x - position.x;
//       const dz = soul.target.z - position.z;
//       const distance = Math.hypot(dx, dz);

//       if (distance > 0.3) {
//         const speed = soul.behavior === "chase" ? soul.speed * 1.5 : soul.speed;

//         const step = Math.min(speed * delta, distance);
//         const nextX = position.x + (dx / distance) * step;
//         const nextZ = position.z + (dz / distance) * step;

//         if (!isInsideLake(nextX, nextZ, 0.6)) {
//           position.x = nextX;
//           position.z = nextZ;
//         } else {
//           soul.target = randomPosition();
//         }
//       }

//       position.y = 0.8 + Math.sin(time * 2 + soul.phase) * 0.1;

//       soul.glow.scale.setScalar(1 + Math.sin(time * 2 + soul.phase) * 0.08);
//     });
//   }
//   // Other souls
//   updateOtherSouls(delta, time);
// }

import * as THREE from "three";
import { scene } from "../main.js";

export function createOtherSouls() {
  const otherSoulColor = [
    0xffd5a1, 0xf6c6d9, 0xb8d8cf, 0xd8c7ff, 0xffe8a6, 0xc6d5ff,
  ];
  const otherSoulGroup = [];
  //limited distance on land
  //wander around
  for (let s = 0; s < 6; s++) {
    const othersoulGp = new THREE.Group();
    const othersoulGeo = new THREE.SphereGeometry(0.35, 24, 24);
    const othersoulMaterial = new THREE.MeshStandardMaterial({
      color: otherSoulColor[s],
    });
    const othersoul = new THREE.Mesh(othersoulGeo, othersoulMaterial);
    const glowOthersoulGeo = new THREE.SphereGeometry(0.35* 1.7, 20, 20);
    const glowOthersoulMat = new THREE.MeshBasicMaterial({
      color: otherSoulColor[s],
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glowOthersoul = new THREE.Mesh(glowOthersoulGeo, glowOthersoulMat);
    othersoulGp.add(othersoul, glowOthersoul);
    // Random starting position
    othersoulGp.position.set(Math.random() * 6- 3, 1, Math.random() * 6 - 3);
    scene.add(othersoulGp);
    otherSoulGroup.push(othersoulGp);
    
  }
  return otherSoulGroup;
  
  //near player -> text
}
