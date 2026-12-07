// // // import * as THREE from "three";
// // // import { mesh01, scene } from "../main.js";

// // // export function createFlower(colorInput) {
// // //   //stem
// // //   //petal
// // //   //position
// // //   //transition

// // //   const flowerPlant = new THREE.Group();
// // //   const stem_geo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 10);
// // //   const stem_Material = new THREE.MeshStandardMaterial({ color: 0x8e9162 });
// // //   const stem_Mesh = new THREE.Mesh(stem_geo, stem_Material);
// // //   stem_Mesh.scale.y = 0.1;
// // //   stem_geo.translate(0, 0.4, 0);
// // //   flowerPlant.position.set(mesh01.position.x + 1, 0, mesh01.position.z + 1);

// // //   //clone, rotate
// // //   const petals = new THREE.Group();
// // //   const petalMeshes = [];
// // //   for (let i = 0; i < 5; i++) {
// // //     const petal_Mesh = new THREE.Mesh(
// // //       new THREE.SphereGeometry(0.13, 8, 8),
// // //       new THREE.MeshStandardMaterial({ color: colorInput }),
// // //     );

// // //     // Distribute petals around the center
// // //     const angle = (i / 5) * Math.PI * 2;
// // //     petal_Mesh.position.x = Math.cos(angle) * 0.15;
// // //     petal_Mesh.position.z = Math.sin(angle) * 0.15;
// // //     petal_Mesh.position.y = 0.8;
// // //     petal_Mesh.scale.set(0.01, 0.01, 0.01);

// // //     petals.add(petal_Mesh);
// // //     petalMeshes.push(petal_Mesh);
// // //   }
// // //   // petals.add(petalMeshes);
// // //   flowerPlant.add(stem_Mesh, petals);
// // //   scene.add(flowerPlant);
// // //   console.log(colorInput);
// // //   function animateFlower() {
// // //     if (stem_Mesh.scale.y < 0.8) {
// // //       stem_Mesh.scale.y += 0.2;
// // //       // requestAnimationFrame(animateFlower);
// // //     } else {
// // //       petalMeshes.forEach((petal) => {
// // //         if (petal.scale.x < 1) {
// // //           petal.scale.set(
// // //             petal.scale.x + 0.5,
// // //             petal.scale.y + 0.3,
// // //             petal.scale.z + 0.5,
// // //           );
// // //         }
// // //       });
// // //     }
// // //     if (
// // //       stem_Mesh.scale.y < 0.7 ||
// // //       petalMeshes.some((petal) => petal.scale.x < 1)
// // //     ) {
// // //       requestAnimationFrame(animateFlower);
// // //     }
// // //   }
// // //   animateFlower();
// // // }
// // // //createFlowerfunction to create everytime user click, different position

// // import * as THREE from "three";
// // import { mesh01, scene } from "../main.js";

// // // Store every planted flower
// // const plantedFlowers = [];

// // // Message display
// // const tooltip = document.getElementById("memoryTooltip");

// // // Distance at which the message appears
// // const MESSAGE_DISTANCE = 3.5;

// // export function createFlower(colorInput, message, name = "A little memory") {
// //   const flowerPlant = new THREE.Group();

// //   // ---------------- STEM ----------------

// //   const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 10);
// //   stemGeo.translate(0, 0.4, 0);

// //   const stemMaterial = new THREE.MeshStandardMaterial({
// //     color: 0x8e9162,
// //   });

// //   const stemMesh = new THREE.Mesh(stemGeo, stemMaterial);

// //   // Start small for growing animation
// //   stemMesh.scale.y = 0.001;

// //   // ---------------- PETALS ----------------

// //   const petals = new THREE.Group();
// //   const petalMeshes = [];

// //   for (let i = 0; i < 5; i++) {
// //     const petalMesh = new THREE.Mesh(
// //       new THREE.SphereGeometry(0.13, 8, 8),
// //       new THREE.MeshStandardMaterial({
// //         color: colorInput,
// //       }),
// //     );

// //     const angle = (i / 5) * Math.PI * 2;

// //     petalMesh.position.set(
// //       Math.cos(angle) * 0.15,
// //       0.8,
// //       Math.sin(angle) * 0.15,
// //     );

// //     // Start invisible/small
// //     petalMesh.scale.setScalar(0.001);

// //     petals.add(petalMesh);
// //     petalMeshes.push(petalMesh);
// //   }

// //   // ---------------- FLOWER POSITION ----------------

// //   // Random position around the soul
// //   const angle = Math.random() * Math.PI * 2;
// //   const distance = 2 + Math.random() * 2;

// //   flowerPlant.position.set(
// //     mesh01.position.x + Math.cos(angle) * distance,
// //     0,
// //     mesh01.position.z + Math.sin(angle) * distance,
// //   );

// //   // ---------------- ADD TO SCENE ----------------

// //   flowerPlant.add(stemMesh, petals);
// //   scene.add(flowerPlant);

// //   // Save flower information
// //   flowerPlant.userData = {
// //     message,
// //     name,
// //     stemMesh,
// //     petalMeshes,
// //     growing: true,
// //     growProgress: 0,
// //   };

// //   plantedFlowers.push(flowerPlant);

// //   return flowerPlant;
// // }

// // // ==================================================
// // // UPDATE FLOWER GROWTH + MESSAGE DISTANCE
// // // ==================================================

// // export function updateFlowers(delta) {
// //   let nearestFlower = null;
// //   let nearestDistance = MESSAGE_DISTANCE;

// //   plantedFlowers.forEach((flower) => {
// //     const data = flower.userData;

// //     // ---------------- GROWING ANIMATION ----------------

// //     if (data.growing) {
// //       data.growProgress += delta / 2;

// //       const progress = Math.min(data.growProgress, 1);

// //       // Smooth growth
// //       const eased = progress * progress * (3 - 2 * progress);

// //       // Stem grows first
// //       data.stemMesh.scale.y = Math.min(1, eased * 1.5);

// //       // Petals open after stem grows
// //       const bloomProgress = THREE.MathUtils.clamp(
// //         (progress - 0.35) / 0.65,
// //         0,
// //         1,
// //       );

// //       data.petalMeshes.forEach((petal) => {
// //         petal.scale.setScalar(Math.max(0.001, bloomProgress));
// //       });

// //       if (progress >= 1) {
// //         data.growing = false;
// //       }
// //     }

// //     // ---------------- DISTANCE DETECTION ----------------

// //     // Don't show messages while flowers are growing
// //     if (data.growing) return;

// //     const distance = mesh01.position.distanceTo(
// //       flower.position,
// //     );

// //     if (distance < nearestDistance) {
// //       nearestDistance = distance;
// //       nearestFlower = flower;
// //     }
// //   });

// //   // ---------------- SHOW MESSAGE ----------------

// //   if (nearestFlower && tooltip) {
// //     tooltip.textContent =
// //       nearestFlower.userData.name +
// //       "\n“" +
// //       nearestFlower.userData.message +
// //       "”";

// //     tooltip.style.display = "block";

// //     // Keep message around the center of the screen
// //     tooltip.style.left = "50%";
// //     tooltip.style.top = "40%";
// //   } else if (tooltip) {
// //     tooltip.style.display = "none";
// //   }
// // }

// import * as THREE from "three";
// import { soulGroup, scene } from "../main.js";

// // Store all planted flowers
// const plantedFlowers = [];

// const MESSAGE_DISTANCE = 4;

// export function createFlower(colorInput, message, name = "A little memory") {
//   const flowerPlant = new THREE.Group();

//   // ---------------- STEM ----------------

//   const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 10);
//   stemGeo.translate(0, 0.4, 0);

//   const stemMaterial = new THREE.MeshStandardMaterial({
//     color: 0x8e9162,
//   });

//   const stemMesh = new THREE.Mesh(stemGeo, stemMaterial);
//   stemMesh.scale.y = 0.001;

//   // ---------------- PETALS ----------------

//   const petals = new THREE.Group();
//   const petalMeshes = [];

//   for (let i = 0; i < 5; i++) {
//     const petalMesh = new THREE.Mesh(
//       new THREE.SphereGeometry(0.13, 8, 8),
//       new THREE.MeshStandardMaterial({
//         color: colorInput,
//       }),
//     );

//     const angle = (i / 5) * Math.PI * 2;

//     petalMesh.position.set(Math.cos(angle) * 0.15, 0.8, Math.sin(angle) * 0.15);

//     petalMesh.scale.setScalar(0.001);

//     petals.add(petalMesh);
//     petalMeshes.push(petalMesh);
//   }

//   // ---------------- FLOWER POSITION ----------------

//   // Place the flower close to the soul's CURRENT position
//   const angle = Math.random() * Math.PI * 2;
//   const distance = 1.2 + Math.random() * 0.8;

//   flowerPlant.position.set(
//     soulGroup.position.x + Math.cos(angle) * distance,
//     0,
//     soulGroup.position.z + Math.sin(angle) * distance,
//   );

//   // ---------------- ADD TO SCENE ----------------

//   flowerPlant.add(stemMesh, petals);
//   scene.add(flowerPlant);

//   flowerPlant.userData = {
//     message,
//     name,
//     stemMesh,
//     petalMeshes,
//     growing: true,
//     growProgress: 0,
//   };

//   plantedFlowers.push(flowerPlant);

//   return flowerPlant;
// }

// // ---------------- MESSAGE TOOLTIP ----------------

// function getTooltip() {
//   let tooltip = document.getElementById("memoryTooltip");

//   // Create tooltip automatically if it doesn't exist in HTML
//   if (!tooltip) {
//     tooltip = document.createElement("div");
//     tooltip.id = "memoryTooltip";
//     document.body.appendChild(tooltip);
//   }

//   // Keep tooltip visible above the Three.js canvas
//   Object.assign(tooltip.style, {
//     position: "fixed",
//     left: "50%",
//     top: "40%",
//     transform: "translate(-50%, -50%)",
//     zIndex: "9999",
//     display: "none",
//     pointerEvents: "none",
//     whiteSpace: "pre-line",
//     textAlign: "center",
//   });

//   return tooltip;
// }

// // ---------------- UPDATE FLOWERS ----------------

// export function updateFlowers(delta) {
//   const tooltip = getTooltip();

//   let nearestFlower = null;
//   let nearestDistance = MESSAGE_DISTANCE;

//   plantedFlowers.forEach((flower) => {
//     const data = flower.userData;

//     // ---------------- GROWING ANIMATION ----------------

//     if (data.growing) {
//       data.growProgress += delta / 2;

//       const progress = Math.min(data.growProgress, 1);

//       const eased = progress * progress * (3 - 2 * progress);

//       // Grow stem first
//       data.stemMesh.scale.y = Math.min(1, eased * 1.5);

//       // Open petals afterward
//       const bloomProgress = THREE.MathUtils.clamp(
//         (progress - 0.35) / 0.65,
//         0,
//         1,
//       );

//       data.petalMeshes.forEach((petal) => {
//         petal.scale.setScalar(Math.max(0.001, bloomProgress));
//       });

//       if (progress >= 1) {
//         data.growing = false;
//       }
//     }

//     // Don't show message while flower is growing
//     if (data.growing) return;

//     // ---------------- DISTANCE DETECTION ----------------

//     // Compare WORLD X and Z positions
//     const dx = soulGroup.position.x - flower.position.x;
//     const dz = soulGroup.position.z - flower.position.z;

//     const distance = Math.hypot(dx, dz);

//     if (distance < nearestDistance) {
//       nearestDistance = distance;
//       nearestFlower = flower;
//     }
//   });

//   // ---------------- SHOW / HIDE MESSAGE ----------------

//   if (nearestFlower) {
//     tooltip.textContent =
//       nearestFlower.userData.name +
//       "\n“" +
//       nearestFlower.userData.message +
//       "”";

//     tooltip.style.display = "block";
//   } else {
//     tooltip.style.display = "none";
//   }
// }

// import * as THREE from "three";
// import { soulGroup, scene, camera } from "../main.js";

// const plantedFlowers = [];

// const MESSAGE_DISTANCE = 4;

// // ---------------- CREATE FLOWER ----------------

// export function createFlower(colorInput, message, name = "A little memory") {
//   const flowerPlant = new THREE.Group();

//   // STEM
//   const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 10);
//   stemGeo.translate(0, 0.4, 0);

//   const stemMaterial = new THREE.MeshStandardMaterial({
//     color: 0x8e9162,
//   });

//   const stemMesh = new THREE.Mesh(stemGeo, stemMaterial);
//   stemMesh.scale.y = 0.001;

//   // PETALS
//   const petals = new THREE.Group();
//   const petalMeshes = [];
//   const petalTargets = [];

//   for (let i = 0; i < 5; i++) {
//     const petalMesh = new THREE.Mesh(
//       new THREE.SphereGeometry(0.13, 8, 8),
//       new THREE.MeshStandardMaterial({
//         color: colorInput,
//       }),
//     );

//     const angle = (i / 5) * Math.PI * 2;

//     // Final petal position
//     const targetX = Math.cos(angle) * 0.15;
//     const targetZ = Math.sin(angle) * 0.15;

//     // Start at the center of the flower
//     petalMesh.position.set(0, 0.8, 0);
//     petalMesh.scale.setScalar(0.001);

//     petals.add(petalMesh);

//     petalMeshes.push(petalMesh);
//     petalTargets.push({ x: targetX, z: targetZ });
//   }

//   // FLOWER POSITION
//   const angle = Math.random() * Math.PI * 2;
//   const distance = 1.2 + Math.random() * 0.8;

//   flowerPlant.position.set(
//     soulGroup.position.x + Math.cos(angle) * distance,
//     0,
//     soulGroup.position.z + Math.sin(angle) * distance,
//   );

//   // ADD TO SCENE
//   flowerPlant.add(stemMesh, petals);
//   scene.add(flowerPlant);

//   flowerPlant.userData = {
//     message,
//     name,
//     stemMesh,
//     petalMeshes,
//     petalTargets,
//     growing: true,
//     growProgress: 0,
//   };

//   plantedFlowers.push(flowerPlant);

//   return flowerPlant;
// }

// // ---------------- TOOLTIP ----------------

// function getTooltip() {
//   let tooltip = document.getElementById("memoryTooltip");

//   if (!tooltip) {
//     tooltip = document.createElement("div");
//     tooltip.id = "memoryTooltip";
//     document.body.appendChild(tooltip);
//   }

//   Object.assign(tooltip.style, {
//     position: "fixed",
//     transform: "translate(-50%, -100%)",
//     color: "#ffffff",
//     zIndex: "9999",
//     display: "none",
//     pointerEvents: "none",
//     whiteSpace: "pre-line",
//     textAlign: "center",
//   });

//   return tooltip;
// }

// // ---------------- UPDATE FLOWERS ----------------

// export function updateFlowers(delta) {
//   const tooltip = getTooltip();

//   let nearestFlower = null;
//   let nearestDistance = MESSAGE_DISTANCE;

//   // UPDATE CAMERA MATRIX
//   camera.updateMatrixWorld();

//   plantedFlowers.forEach((flower) => {
//     const data = flower.userData;

//     // ---------------- GROWING ----------------

//     if (data.growing) {
//       data.growProgress += delta / 2;

//       const progress = Math.min(data.growProgress, 1);

//       const eased = progress * progress * (3 - 2 * progress);

//       // Grow stem first
//       data.stemMesh.scale.y = Math.min(1, eased * 1.5);

//       // Petals grow after the stem
//       const bloomProgress = THREE.MathUtils.clamp(
//         (progress - 0.35) / 0.65,
//         0,
//         1,
//       );

//       data.petalMeshes.forEach((petal, index) => {
//         const target = data.petalTargets[index];

//         // Move petals from center outward
//         petal.position.x = target.x * bloomProgress;
//         petal.position.z = target.z * bloomProgress;

//         // Grow petals as they move outward
//         petal.scale.setScalar(Math.max(0.001, bloomProgress));
//       });

//       if (progress >= 1) {
//         data.growing = false;
//       }
//     }

//     if (data.growing) return;

//     // ---------------- DISTANCE DETECTION ----------------

//     const dx = soulGroup.position.x - flower.position.x;
//     const dz = soulGroup.position.z - flower.position.z;

//     const distance = Math.hypot(dx, dz);

//     if (distance < nearestDistance) {
//       nearestDistance = distance;
//       nearestFlower = flower;
//     }
//   });

//   // ---------------- SHOW MESSAGE ABOVE FLOWER ----------------

//   if (nearestFlower) {
//     const flower = nearestFlower;

//     tooltip.textContent =
//       flower.userData.name + "\n“" + flower.userData.message + "”";

//     // Get flower's position in 3D world space
//     const flowerPosition = new THREE.Vector3(
//       flower.position.x,
//       flower.position.y + 1.25,
//       flower.position.z,
//     );

//     // Convert 3D position into screen position
//     flowerPosition.project(camera);

//     const canvas = document.querySelector("#garden canvas");
//     const canvasRect = canvas
//       ? canvas.getBoundingClientRect()
//       : document.querySelector("#garden").getBoundingClientRect();

//     const screenX =
//       canvasRect.left + ((flowerPosition.x + 1) / 2) * canvasRect.width;

//     const screenY =
//       canvasRect.top + ((1 - flowerPosition.y) / 2) * canvasRect.height;

//     // Only show when the flower is visible in the camera
//     const isVisible =
//       flowerPosition.z >= -1 &&
//       flowerPosition.z <= 1 &&
//       flowerPosition.x >= -1 &&
//       flowerPosition.x <= 1 &&
//       flowerPosition.y >= -1 &&
//       flowerPosition.y <= 1;

//     if (isVisible) {
//       tooltip.style.left = `${screenX}px`;
//       tooltip.style.top = `${screenY}px`;
//       tooltip.style.display = "block";
//     } else {
//       tooltip.style.display = "none";
//     }
//   } else {
//     tooltip.style.display = "none";
//   }
// }

// import * as THREE from "three";
// import { soulGroup, scene, camera } from "../main.js";

// const plantedFlowers = [];
// const activeSparkles = [];

// const MESSAGE_DISTANCE = 4;

// // ---------------- CREATE SPARKLES ----------------

// function createPlantSparkles(position) {
//   const sparkleCount = 14;

//   const geometry = new THREE.BufferGeometry();
//   const positions = [];
//   const velocities = [];

//   for (let i = 0; i < sparkleCount; i++) {
//     positions.push(
//       (Math.random() - 0.5) * 1.5,
//       Math.random() * 0.8,
//       (Math.random() - 0.5) * 1.5,
//     );

//     velocities.push(
//       (Math.random() - 0.5) * 0.5,
//       0.5 + Math.random() * 0.8,
//       (Math.random() - 0.5) * 0.5,
//     );
//   }

//   geometry.setAttribute(
//     "position",
//     new THREE.Float32BufferAttribute(positions, 3),
//   );

//   const material = new THREE.PointsMaterial({
//     color: 0xffe6a3,
//     size: 0.09,
//     transparent: true,
//     opacity: 1,
//     depthWrite: false,
//     blending: THREE.AdditiveBlending,
//   });

//   const sparkles = new THREE.Points(geometry, material);

//   sparkles.position.copy(position);
//   scene.add(sparkles);

//   sparkles.userData = {
//     velocities,
//     age: 0,
//     duration: 2.5,
//   };

//   activeSparkles.push(sparkles);
// }

// // ---------------- UPDATE SPARKLES ----------------

// function updateSparkles(delta) {
//   for (let i = activeSparkles.length - 1; i >= 0; i--) {
//     const sparkle = activeSparkles[i];
//     const data = sparkle.userData;

//     data.age += delta;

//     const progress = Math.min(data.age / data.duration, 1);

//     const positions = sparkle.geometry.attributes.position;

//     for (let j = 0; j < positions.count; j++) {
//       positions.array[j * 3] +=
//         data.velocities[j * 3] * delta;

//       positions.array[j * 3 + 1] +=
//         data.velocities[j * 3 + 1] * delta;

//       positions.array[j * 3 + 2] +=
//         data.velocities[j * 3 + 2] * delta;
//     }

//     positions.needsUpdate = true;

//     // Fade out smoothly
//     sparkle.material.opacity = 1 - progress;

//     if (progress >= 1) {
//       scene.remove(sparkle);

//       sparkle.geometry.dispose();
//       sparkle.material.dispose();

//       activeSparkles.splice(i, 1);
//     }
//   }
// }

// // ---------------- CREATE FLOWER ----------------

// export function createFlower(
//   colorInput,
//   message,
//   name = "A little memory",
// ) {
//   const flowerPlant = new THREE.Group();

//   // STEM
//   const stemGeo = new THREE.CylinderGeometry(
//     0.04,
//     0.04,
//     0.8,
//     10,
//   );

//   stemGeo.translate(0, 0.4, 0);

//   const stemMaterial = new THREE.MeshStandardMaterial({
//     color: 0x8e9162,
//   });

//   const stemMesh = new THREE.Mesh(stemGeo, stemMaterial);

//   stemMesh.scale.y = 0.001;

//   // PETALS
//   const petals = new THREE.Group();

//   const petalMeshes = [];
//   const petalTargets = [];

//   for (let i = 0; i < 5; i++) {
//     const petalMesh = new THREE.Mesh(
//       new THREE.SphereGeometry(0.13, 8, 8),
//       new THREE.MeshStandardMaterial({
//         color: colorInput,
//       }),
//     );

//     const angle = (i / 5) * Math.PI * 2;

//     const targetX = Math.cos(angle) * 0.15;
//     const targetZ = Math.sin(angle) * 0.15;

//     // Start at flower center
//     petalMesh.position.set(0, 0.8, 0);

//     petalMesh.scale.setScalar(0.001);

//     petals.add(petalMesh);

//     petalMeshes.push(petalMesh);

//     petalTargets.push({
//       x: targetX,
//       z: targetZ,
//     });
//   }

//   // FLOWER POSITION
//   const angle = Math.random() * Math.PI * 2;

//   const distance = 1.2 + Math.random() * 0.8;

//   flowerPlant.position.set(
//     soulGroup.position.x + Math.cos(angle) * distance,
//     0,
//     soulGroup.position.z + Math.sin(angle) * distance,
//   );

//   // ADD TO SCENE
//   flowerPlant.add(stemMesh, petals);

//   scene.add(flowerPlant);

//   // FLOWER DATA
//   flowerPlant.userData = {
//     message,
//     name,
//     stemMesh,
//     petalMeshes,
//     petalTargets,
//     growing: true,
//     growProgress: 0,
//   };

//   plantedFlowers.push(flowerPlant);

//   // GOLDEN SPARKLES
//   createPlantSparkles(
//     flowerPlant.position.clone().add(
//       new THREE.Vector3(0, 0.2, 0),
//     ),
//   );

//   return flowerPlant;
// }

// // ---------------- TOOLTIP ----------------

// function getTooltip() {
//   let tooltip = document.getElementById("memoryTooltip");

//   if (!tooltip) {
//     tooltip = document.createElement("div");

//     tooltip.id = "memoryTooltip";

//     document.body.appendChild(tooltip);
//   }

//   Object.assign(tooltip.style, {
//     position: "fixed",
//     transform: "translate(-50%, -100%)",
//     color: "#ffffff",
//     zIndex: "9999",
//     display: "none",
//     pointerEvents: "none",
//     whiteSpace: "pre-line",
//     textAlign: "center",
//   });

//   return tooltip;
// }

// // ---------------- UPDATE FLOWERS ----------------

// export function updateFlowers(delta) {
//   // UPDATE SPARKLES
//   updateSparkles(delta);

//   const tooltip = getTooltip();

//   let nearestFlower = null;

//   let nearestDistance = MESSAGE_DISTANCE;

//   camera.updateMatrixWorld();

//   plantedFlowers.forEach((flower) => {
//     const data = flower.userData;

//     // ---------------- GROWING ----------------

//     if (data.growing) {
//       data.growProgress += delta / 2;

//       const progress = Math.min(data.growProgress, 1);

//       const eased =
//         progress * progress * (3 - 2 * progress);

//       // Grow stem first
//       data.stemMesh.scale.y = Math.min(
//         1,
//         eased * 1.5,
//       );

//       // Grow petals after stem
//       const bloomProgress = THREE.MathUtils.clamp(
//         (progress - 0.35) / 0.65,
//         0,
//         1,
//       );

//       data.petalMeshes.forEach((petal, index) => {
//         const target = data.petalTargets[index];

//         // Move petals outward
//         petal.position.x =
//           target.x * bloomProgress;

//         petal.position.z =
//           target.z * bloomProgress;

//         // Scale petals
//         petal.scale.setScalar(
//           Math.max(0.001, bloomProgress),
//         );
//       });

//       if (progress >= 1) {
//         data.growing = false;
//       }
//     }

//     if (data.growing) return;

//     // ---------------- DISTANCE DETECTION ----------------

//     const dx =
//       soulGroup.position.x - flower.position.x;

//     const dz =
//       soulGroup.position.z - flower.position.z;

//     const distance = Math.hypot(dx, dz);

//     if (distance < nearestDistance) {
//       nearestDistance = distance;
//       nearestFlower = flower;
//     }
//   });

//   // ---------------- SHOW MEMORY MESSAGE ----------------

//   if (nearestFlower) {
//     const flower = nearestFlower;

//     tooltip.textContent =
//       flower.userData.name +
//       "\n“" +
//       flower.userData.message +
//       "”";

//     // Flower world position
//     const flowerPosition = new THREE.Vector3(
//       flower.position.x,
//       flower.position.y + 1.25,
//       flower.position.z,
//     );

//     // Convert 3D position to screen position
//     flowerPosition.project(camera);

//     const canvas = document.querySelector(
//       "#garden canvas",
//     );

//     const garden = document.querySelector("#garden");

//     const canvasRect = canvas
//       ? canvas.getBoundingClientRect()
//       : garden.getBoundingClientRect();

//     const screenX =
//       canvasRect.left +
//       ((flowerPosition.x + 1) / 2) *
//         canvasRect.width;

//     const screenY =
//       canvasRect.top +
//       ((1 - flowerPosition.y) / 2) *
//         canvasRect.height;

//     // Check camera visibility
//     const isVisible =
//       flowerPosition.z >= -1 &&
//       flowerPosition.z <= 1 &&
//       flowerPosition.x >= -1 &&
//       flowerPosition.x <= 1 &&
//       flowerPosition.y >= -1 &&
//       flowerPosition.y <= 1;

//     if (isVisible) {
//       tooltip.style.left = `${screenX}px`;
//       tooltip.style.top = `${screenY}px`;
//       tooltip.style.display = "block";
//     } else {
//       tooltip.style.display = "none";
//     }
//   } else {
//     tooltip.style.display = "none";
//   }
// }

import * as THREE from "three";
import { soulGroup, scene, camera } from "../main.js";

const plantedFlowers = [];
const activeSparkles = [];

const MESSAGE_DISTANCE = 4;

// ---------------- CREATE ENVIRONMENT SPARKLES ----------------

function createPlantSparkles() {
  const sparkleCount = 400;

  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const velocities = [];

  for (let i = 0; i < sparkleCount; i++) {
    // Spread particles throughout the environment
    positions.push(
      (Math.random() - 0.5) * 84,
      2 + Math.random() * 9,
      (Math.random() - 0.5) * 84,
    );

    // Gentle floating movement
    velocities.push(
      (Math.random() - 0.5) * 0.5,
      0.3 + Math.random() * 0.6,
      (Math.random() - 0.5) * 0.5,
    );
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );

  const material = new THREE.PointsMaterial({
    color: 0xffd8a1,
    size: 0.13,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });

  const sparkles = new THREE.Points(geometry, material);

  scene.add(sparkles);

  sparkles.userData = {
    velocities,
    age: 0,
    duration: 3.5,
  };

  activeSparkles.push(sparkles);
}

// ---------------- UPDATE ENVIRONMENT SPARKLES ----------------

function updateSparkles(delta) {
  for (let i = activeSparkles.length - 1; i >= 0; i--) {
    const sparkle = activeSparkles[i];
    const data = sparkle.userData;

    data.age += delta;

    const progress = Math.min(data.age / data.duration, 1);

    const positions = sparkle.geometry.attributes.position;

    // Move particles
    for (let j = 0; j < positions.count; j++) {
      positions.array[j * 3] += data.velocities[j * 3] * delta;

      positions.array[j * 3 + 1] += data.velocities[j * 3 + 1] * delta;

      positions.array[j * 3 + 2] += data.velocities[j * 3 + 2] * delta;
    }

    positions.needsUpdate = true;

    // Fade in
    if (progress < 0.15) {
      sparkle.material.opacity = progress / 0.15;
    } else {
      // Fade out
      sparkle.material.opacity = 1 - (progress - 0.15) / 0.85;
    }

    // Remove after 3.5 seconds
    if (progress >= 1) {
      scene.remove(sparkle);

      sparkle.geometry.dispose();
      sparkle.material.dispose();

      activeSparkles.splice(i, 1);
    }
  }
}

// ---------------- CREATE FLOWER ----------------

// export function createFlower(colorInput, message, name = "A little memory") {
export function createFlower({
  flowerColor,
  message,
  messageTo,
  userName,
  soulColor,
  position = null,
  isRestoring = false,
}) {
  const flowerPlant = new THREE.Group();

  // STEM
  const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 10);

  stemGeo.translate(0, 0.4, 0);

  const stemMaterial = new THREE.MeshStandardMaterial({
    color: 0x8e9162,
  });

  const stemMesh = new THREE.Mesh(stemGeo, stemMaterial);

  // stemMesh.scale.y = 0.001;
  stemMesh.scale.y = isRestoring ? 1 : 0.001;

  // PETALS
  const petals = new THREE.Group();

  const petalMeshes = [];
  const petalTargets = [];

  for (let i = 0; i < 5; i++) {
    const petalMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 8, 8),
      new THREE.MeshStandardMaterial({
        // color: colorInput,
        color: flowerColor,
      }),
    );

    const angle = (i / 5) * Math.PI * 2;

    const targetX = Math.cos(angle) * 0.15;
    const targetZ = Math.sin(angle) * 0.15;

    // Start at flower center
    // petalMesh.position.set(0, 0.8, 0);

    // petalMesh.scale.setScalar(0.001);
    // Start at center, or restore its full position
    petalMesh.position.set(
      isRestoring ? targetX : 0,
      0.8,
      isRestoring ? targetZ : 0,
    );

    petalMesh.scale.setScalar(isRestoring ? 1 : 0.001);

    petals.add(petalMesh);

    petalMeshes.push(petalMesh);

    petalTargets.push({
      x: targetX,
      z: targetZ,
    });
  }

  // FLOWER POSITION
  // const angle = Math.random() * Math.PI * 2;

  // const distance = 1.2 + Math.random() * 0.8;

  // flowerPlant.position.set(
  //   soulGroup.position.x + Math.cos(angle) * distance,
  //   0,
  //   soulGroup.position.z + Math.sin(angle) * distance,
  // );
  // FLOWER POSITION
  if (position) {
    // Restore saved position
    flowerPlant.position.set(position.x, position.y, position.z);
  } else {
    // Generate a new position around the soul
    const angle = Math.random() * Math.PI * 2;
    // const distance = 1.2 + Math.random() * 0.8;
    const distance = 3 + Math.random() * 0.8;

    flowerPlant.position.set(
      soulGroup.position.x + Math.cos(angle) * distance,
      0,
      soulGroup.position.z + Math.sin(angle) * distance,
    );
  }

  // ADD TO SCENE
  flowerPlant.add(stemMesh, petals);

  scene.add(flowerPlant);

  // FLOWER DATA
  // flowerPlant.userData = {
  //   message,
  //   name,
  //   stemMesh,
  //   petalMeshes,
  //   petalTargets,
  //   growing: true,
  //   growProgress: 0,
  // };

  // plantedFlowers.push(flowerPlant);
  // FLOWER DATA
  flowerPlant.userData = {
    name: messageTo,
    message,
    messageTo,
    userName,
    soulColor,
    flowerColor,

    stemMesh,
    petalMeshes,
    petalTargets,

    growing: !isRestoring,
    growProgress: isRestoring ? 1 : 0,
  };
  plantedFlowers.push(flowerPlant);

  if (!isRestoring) {
    createPlantSparkles();
  }

  return flowerPlant;

  // SPARKLE THE WHOLE ENVIRONMENT
  createPlantSparkles();

  return flowerPlant;
}

// ---------------- TOOLTIP ----------------

function getTooltip() {
  let tooltip = document.getElementById("memoryTooltip");

  if (!tooltip) {
    tooltip = document.createElement("div");

    tooltip.id = "memoryTooltip";

    document.body.appendChild(tooltip);
  }

  Object.assign(tooltip.style, {
    position: "fixed",
    transform: "translate(-50%, -100%)",
    color: "#ffffff",
    zIndex: "9999",
    display: "none",
    pointerEvents: "none",
    whiteSpace: "pre-line",
    textAlign: "center",
    maxWidth: "clamp(14rem, 22vw, 26rem)",
  overflowWrap: "break-word",

  });

  return tooltip;
}

// ---------------- UPDATE FLOWERS ----------------

export function updateFlowers(delta) {
  // UPDATE SPARKLES
  updateSparkles(delta);

  const tooltip = getTooltip();

  let nearestFlower = null;

  let nearestDistance = MESSAGE_DISTANCE;

  camera.updateMatrixWorld();

  plantedFlowers.forEach((flower) => {
    const data = flower.userData;

    // ---------------- GROWING ----------------

    if (data.growing) {
      data.growProgress += delta / 2;

      const progress = Math.min(data.growProgress, 1);

      const eased = progress * progress * (3 - 2 * progress);

      // Grow stem first
      data.stemMesh.scale.y = Math.min(1, eased * 1.5);

      // Grow petals after stem
      const bloomProgress = THREE.MathUtils.clamp(
        (progress - 0.35) / 0.65,
        0,
        1,
      );

      data.petalMeshes.forEach((petal, index) => {
        const target = data.petalTargets[index];

        // Move petals outward
        petal.position.x = target.x * bloomProgress;

        petal.position.z = target.z * bloomProgress;

        // Grow petals
        petal.scale.setScalar(Math.max(0.001, bloomProgress));
      });

      if (progress >= 1) {
        data.growing = false;
      }
    }

    if (data.growing) return;

    // ---------------- DISTANCE DETECTION ----------------

    const dx = soulGroup.position.x - flower.position.x;

    const dz = soulGroup.position.z - flower.position.z;

    const distance = Math.hypot(dx, dz);

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestFlower = flower;
    }
  });

  // ---------------- SHOW MEMORY MESSAGE ----------------

  if (nearestFlower) {
    const flower = nearestFlower;

    tooltip.textContent =
      flower.userData.name + "\n“" + flower.userData.message + "”";

    // Flower world position
    const flowerPosition = new THREE.Vector3(
      flower.position.x,
      flower.position.y + 1.25,
      flower.position.z,
    );

    // Convert 3D position to screen position
    flowerPosition.project(camera);

    const canvas = document.querySelector("#garden canvas");

    const garden = document.querySelector("#garden");

    const canvasRect = canvas
      ? canvas.getBoundingClientRect()
      : garden.getBoundingClientRect();

    const screenX =
      canvasRect.left + ((flowerPosition.x + 1) / 2) * canvasRect.width;

    const screenY =
      canvasRect.top + ((1 - flowerPosition.y) / 2) * canvasRect.height;

    // Check camera visibility
    const isVisible =
      flowerPosition.z >= -1 &&
      flowerPosition.z <= 1 &&
      flowerPosition.x >= -1 &&
      flowerPosition.x <= 1 &&
      flowerPosition.y >= -1 &&
      flowerPosition.y <= 1;

    if (isVisible) {
      tooltip.style.left = `${screenX}px`;
      tooltip.style.top = `${screenY}px`;
      tooltip.style.display = "block";
    } else {
      tooltip.style.display = "none";
    }
  } else {
    tooltip.style.display = "none";
  }
}
