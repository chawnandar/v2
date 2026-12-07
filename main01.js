// console.log("worked");

// //    ------------ Enter------------

// const btn_enter = document.querySelector("#btnEnter");

// const sections = document.querySelectorAll(".page");
// function showSection(sectionId) {
//   sections.forEach((section) => {
//     section.classList.remove("active");
//   });
//   document.getElementById(sectionId).classList.add("active");
// }

// btn_enter.addEventListener("click", () => {
//   showSection("profile");
// });

// //    ------------  WANDER GARDEN ------------

// const btn_wander = document.querySelector("#btnWander");
// const btnName = document.querySelector("#btnName");
// const btnColor = document.querySelector("#btnColor");
// const txt_warnColor = document.querySelector("#txt_warnColor");
// const txt_warnName = document.querySelector("#txt_warnName");
// btn_wander.addEventListener("click", () => {
//   if (btnName.value === "") {
//     // if(input name fill & color choosen){
//     // showSection("garden");
//     txt_warnName.textContent = "Enter Your Name";
//   } else {
//     showSection("garden");

//     // unlock Web Audio (must happen inside a user gesture)
//     if (listener.context.state === "suspended") {
//       listener.context.resume();
//     }
//     //ambient
//     const bgAmbient = document.querySelector("#bgAmbient");
//     bgAmbient.volume = 0.1;
//     bgAmbient.play().catch((error) => {
//       console.log("Audio playback could not start:", error);
//     });
//   }
//   console.log(btnColor.value, btnName.value);
// });

// //    ------------ GARDEN SECTION------------

// const garden = document.querySelector("#garden");

// import * as THREE from "three";
// import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
// import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
// import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
// // import { createFlower } from "./functions/plantFlower.js";
// import { createFlower, updateFlowers } from "./functions/plantFlower.js";
// import { createTree } from "./functions/tree.js";
// import { createWaterfall } from "./functions/waterfall.js";
// import { createGrassField } from "./functions/grass.js";
// import { createLand } from "./functions/land.js";
// // import { createOtherSouls } from "./functions/otherSouls.js";
// // import { OrbitControls } from "three/addons/controls/OrbitControls.js";
// import {
//   createFlowerWithSound,
//   flowerPosition,
// } from "./functions/flowerWithSound.js";

// //------------------------ database ------------------------
// // import { testDatabase } from "./src/database/flowerDatabase.js";
// // testDatabase();
// import { saveFlower, getFlowers } from "./src/database/flowerDatabase.js";
// // import { createOtherSouls } from "./functions/otherSouls.js";
// // import { createElement } from "react";

// //    ------------------------01 SCENE & 02 CAMERA & RENDERER------------------------

// const w = window.innerWidth;
// const h = window.innerHeight;
// export const scene = new THREE.Scene();
// // scene.background = new THREE.Color(0x777b4b);
// // scene.background = new THREE.Color(0x85834e);
// scene.background = new THREE.Color(0xab9c55);
// scene.fog = new THREE.Fog(0x777b4b, 65, 155);
// // const fov = 75;
// const aspect = w / h;
// // const near = 0.001;
// // const far = 100;
// const fov = 48;
// const near = 0.1;
// const far = 200;
// export const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
// // camera.position.z = 5;
// // camera.position.y = 2;
// camera.position.set(0, 15, 20);
// // camera.position.set(0, 10, 10);
// const cameraOffset = new THREE.Vector3(0, 14, 18);
// // const cameraOffset = new THREE.Vector3(0, 140, 18);
// const cameraTarget = new THREE.Vector3();
// const listener = new THREE.AudioListener();

// camera.add(listener);

// //LIGHTING

// scene.add(new THREE.AmbientLight(0xffe8c2, 1.5));

// const sunlight = new THREE.DirectionalLight(0xffe5b3, 2.5);
// sunlight.castShadow = true;
// sunlight.shadow.mapSize.set(2048, 2048);
// sunlight.shadow.camera.left = -45;
// sunlight.shadow.camera.right = 45;
// sunlight.shadow.camera.top = 45;
// sunlight.shadow.camera.bottom = -45;
// sunlight.position.set(-15, 25, 10);
// scene.add(sunlight);
// export const renderer = new THREE.WebGLRenderer({ antialias: true });

// //    ------------------------04 USER SOUL  ------------------------

// const colorInput = btnColor.value;
// // const colorInput = 0xffffff;
// console.log(colorInput);
// export const soulGroup = new THREE.Group();
// const soulSize = 0.35;
// const geo01 = new THREE.SphereGeometry(soulSize, 24, 24);
// const mat01 = new THREE.MeshBasicMaterial({
//   color: colorInput,
// });

// export const mesh01 = new THREE.Mesh(geo01, mat01);
// const glowGeo = new THREE.SphereGeometry(soulSize * 1.7, 20, 20);
// const glowmat = new THREE.MeshBasicMaterial({
//   color: colorInput,
//   transparent: true,
//   opacity: 0.18,
//   depthWrite: false,
//   blending: THREE.AdditiveBlending,
// });

// const glowMesh = new THREE.Mesh(glowGeo, glowmat);
// soulGroup.add(mesh01, glowMesh);
// soulGroup.position.y = 1;
// soulGroup.position.z = 1;
// soulGroup.position.x = -10;
// // const light = new THREE.PointLight(colorInput, 2, 5);

// scene.add(soulGroup);

// btnColor.addEventListener("input", () => {
//   //   console.log(btnColor.value);
//   mat01.color.set(btnColor.value);
//   glowmat.color.set(btnColor.value);
// });
// // let cameraAngle = 0;
// // let cameraDistance = 5;
// // let cameraHeight = 2;
// // window.addEventListener("keydown", (event) => {
// //   // ---------------move the ball
// //   if (event.code === "KeyD") {
// //     // mesh01.position.x += 0.1;
// //     soulGroup.position.x += 1;
// //   }
// //   if (event.code === "KeyA") {
// //     soulGroup.position.x -= 1;
// //   }
// //   if (event.code === "KeyW") {
// //     soulGroup.position.z -= 1;
// //   }
// //   if (event.code === "KeyS") {
// //     soulGroup.position.z += 1;
// //   }
// //   console.log(event.code);
// // });
// const keys = {};
// window.addEventListener("keydown", (e) => {
//   if (e.target.matches("input, textarea")) return;
//   keys[e.code] = true;
// });
// window.addEventListener("keyup", (e) => (keys[e.code] = false));
// window.addEventListener("blur", () => {
//   for (const k in keys) keys[k] = false;
// });

// const playerSpeed = 7;
// const worldLimit = 60;
// const gardenLimit = 44;
// const messageDiv = document.createElement("div");
// garden.appendChild(messageDiv);
// function messageToPlayer() {
//   messageDiv.textContent =
//     "The farther I wander from yesterday, the softer its echoes become.";
//   messageDiv.classList.add("messageToPlayer");
// }

// // const worldLimit = 44;

// function movePlayer(delta) {
//   let mx = 0,
//     mz = 0;
//   if (keys.ArrowUp || keys.KeyW) mz -= 1;
//   if (keys.ArrowDown || keys.KeyS) mz += 1;
//   if (keys.ArrowLeft || keys.KeyA) mx -= 1;
//   if (keys.ArrowRight || keys.KeyD) mx += 1;

//   const len = Math.hypot(mx, mz);
//   if (len > 0) {
//     mx /= len;
//     mz /= len;
//   }

//   const nx = soulGroup.position.x + mx * playerSpeed * delta;
//   const nz = soulGroup.position.z + mz * playerSpeed * delta;
//   if (Math.abs(nx) < worldLimit) soulGroup.position.x = nx;
//   if (Math.abs(nz) < worldLimit) soulGroup.position.z = nz;
// }
// //    ------------------------05 TREE  ------------------------

// createTree();

// // ------------------------05 LAKE  ------------------------
// const lakePosition = createWaterfall();

// // ------------------------06 GRASS ------------------------
// createGrassField();
// // ------------------------08 LANDS ------------------------
// createLand();
// // ------------------------08 OTHER SOULS------------------------
// // createOtherSouls();
// // ------------------------09 FLOWER WITH SOUND------------------------

// // createFlowerWithSound();
// // createFlowerWithSound(listener);
// const flowerSounds = createFlowerWithSound(listener);
// const flowerMessageDistance = 4; // how close before the message appears
// let flowerMessage = "";
// function checkFlowerSounds() {
//   flowerMessage = "";
//   let nearest = flowerMessageDistance;
//   flowerSounds.forEach((item) => {
//     const { flower, sound, storyMessage } = item;
//     const distance = soulGroup.position.distanceTo(flower.position);
//     if (distance < nearest) {
//       nearest = distance;
//       flowerMessage = storyMessage;
//     }

//     if (
//       distance < 2 &&
//       sound.buffer &&
//       !sound.isPlaying &&
//       !item.played &&
//       listener.context.state === "running"
//     ) {
//       sound.play();
//       item.played = true;
//     }
//     // player walked away, so allow the sound to play again next time
//     if (distance > 3) {
//       item.played = false;
//     }
//   });
// }
// console.log(flowerPosition);

// async function loadSavedFlowers() {
//   const savedFlowers = await getFlowers();

//   savedFlowers.forEach((row) => {
//     createFlower({
//       flowerColor: row.flower_color,
//       message: row.message,
//       messageTo: row.message_to,
//       userName: row.user_name,
//       soulColor: row.soul_color,

//       position: {
//         x: row.position_x,
//         y: row.position_y,
//         z: row.position_z,
//       },

//       isRestoring: true,
//     });
//   });

//   console.log("Loaded flowers:", savedFlowers.length);
// }

// loadSavedFlowers();

// // ------------------------10 AMBIENT SOUND------------------------
// //audio, audioloader, audiolistener
// // const listener = new THREE.AudioListener();
// // camera.add(listener);
// // const ambientSound = new THREE.Audio(listener);
// // const audioLoader = new THREE.AudioLoader();

// // audioLoader.load("src/audio/bgMusic.wav", (buffer) => {
// //   ambientSound.setBuffer(buffer);
// //   ambientSound.setLoop(true);
// //   ambientSound.setVolume(0.3)
// // })

// //    ------------------------11 PLANT MEMORY FLOWER  ------------------------
// const btn_plantMain = document.querySelector(".btn_plantMain");
// const message = document.querySelector(".message");
// const userMemoryName = document.querySelector(".btn_userMemoryName");
// const messageFromUser = document.querySelector("#messageFromUser");
// const txt_warnPlant = document.querySelector(".txt_warnPlant");
// const flowerColor = document.querySelector(".flowerColor");
// const btn_plant = document.querySelector(".btn_plant");

// //flower function

// btn_plantMain.addEventListener("click", () => {
//   message.classList.toggle("active");
// });
// // btn_plant.addEventListener("click", () => {
// //   if (userMemoryName.value === "" || messageFromUser.value === "") {
// //     txt_warnPlant.textContent = "Fill in the input";
// //   } else {
// //     console.log(userMemoryName.value, messageFromUser.value, flowerColor.value);
// //     userMemoryName.value = "";
// //     messageFromUser.value = "";
// //     createFlower(flowerColor.value);
// //     message.classList.toggle("active");
// //   }
// // });

// // btn_plant.addEventListener("click", () => {
// //   if (userMemoryName.value === "" || messageFromUser.value === "") {
// //     txt_warnPlant.textContent = "Fill in the input";
// //   } else {
// //     createFlower(
// //       flowerColor.value,
// //       messageFromUser.value,
// //       userMemoryName.value,
// //     );

// //     userMemoryName.value = "";
// //     messageFromUser.value = "";

// //     txt_warnPlant.textContent = "";
// //     message.classList.toggle("active");
// //   }
// // });

// btn_plant.addEventListener("click", async () => {
//   if (
//     userMemoryName.value.trim() === "" ||
//     messageFromUser.value.trim() === ""
//   ) {
//     txt_warnPlant.textContent = "Fill in the input";
//     return;
//   }

//   // 1. Create the 3D flower
//   const flower = createFlower({
//     flowerColor: flowerColor.value,
//     message: messageFromUser.value,
//     messageTo: userMemoryName.value,
//     userName: btnName.value,
//     soulColor: btnColor.value,
//   });

//   // 2. Save the flower to Supabase
//   const savedFlower = await saveFlower({
//     userName: btnName.value,
//     soulColor: btnColor.value,
//     messageTo: userMemoryName.value,
//     message: messageFromUser.value,
//     flowerColor: flowerColor.value,

//     // Get the flower's actual 3D position
//     position: {
//       x: flower.position.x,
//       y: flower.position.y,
//       z: flower.position.z,
//     },
//   });

//   if (!savedFlower) {
//     txt_warnPlant.textContent = "Could not save memory";
//     return;
//   }

//   // 3. Clear the inputs
//   userMemoryName.value = "";
//   messageFromUser.value = "";

//   txt_warnPlant.textContent = "";
//   message.classList.toggle("active");
// });

// //    ------------------------12 OTHER SOULS ------------------------
// // const otherSouls = createOtherSouls();

// //    ------------------------03 RENDER ------------------------
// renderer.setSize(w, h);
// renderer.shadowMap.enabled = true;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// renderer.toneMapping = THREE.ACESFilmicToneMapping;
// // renderer.toneMapping = THREE.CineonToneMapping;

// // renderer.toneMappingExposure = 1.15;
// renderer.toneMappingExposure = 1.15;
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// // document.body.appendChild(renderer.domElement);
// garden.appendChild(renderer.domElement);

// const composer = new EffectComposer(renderer);
// composer.addPass(new RenderPass(scene, camera));

// const bloom = new UnrealBloomPass(
//   new THREE.Vector2(w, h),
//   // 1.15, // strength
//   // 0.5,
//   0.3,
//   0.65, // radius
//   0.72, // threshold
// );
// composer.addPass(bloom);
// const clock = new THREE.Clock();

// //waterfall sound detect
// const detectionDistance = 18;

// const waterSound = new THREE.Audio(listener);

// const audioLoader = new THREE.AudioLoader();

// audioLoader.load("src/audio/water_stream.wav", (buffer) => {
//   waterSound.setBuffer(buffer);
//   waterSound.setLoop(true);
//   waterSound.setVolume(0.5);
// });
// //----------------zoo,

// function animate() {
//   requestAnimationFrame(animate);
//   const delta = Math.min(clock.getDelta(), 0.04);

//   const time = clock.elapsedTime;
//   movePlayer(delta);

//   // camera.position.x =
//   //   soulGroup.position.x + Math.sin(cameraAngle) * cameraDistance;
//   // camera.position.z =
//   // mesh01.position.z + Math.cos(cameraAngle) * cameraDistance + 10;
//   // soulGroup.position.z + Math.cos(cameraAngle) * cameraDistance + 13;

//   // camera.position.y = 15;
//   // camera.position.y = 12;
//   // camera.lookAt(soulGroup.position);
//   //soul animation
//   // soulGroup.position.y = 1 + Math.sin(time * 2.2) * 0.12;
//   soulGroup.position.y = 1 + Math.sin(time * 2.2) * 0.05;

//   // updateFlowers(delta);
//   // movePlayer(delta);
//   updateFlowers(delta);

//   cameraTarget.copy(soulGroup.position).add(cameraOffset);
//   camera.position.lerp(cameraTarget, 1 - Math.pow(0.001, delta));
//   camera.lookAt(soulGroup.position.x, 0, soulGroup.position.z);

//   glowMesh.scale.setScalar(1 + Math.sin(time * 2.5) * 0.08);

//   // createOtherSouls();

//   //waterfall sound

//   const distance = soulGroup.position.distanceTo(lakePosition);
//   if (distance < detectionDistance) {
//     if (
//       waterSound.buffer &&
//       !waterSound.isPlaying &&
//       listener.context.state === "running"
//     ) {
//       waterSound.play();
//     }
//   } else {
//     if (waterSound.isPlaying) {
//       waterSound.stop();
//     }
//   }
//   //flower sound
//   checkFlowerSounds();

//   //message to player
//   if (flowerMessage) {
//     messageDiv.textContent = flowerMessage;
//     messageDiv.classList.add("messageToPlayer");
//   } else if (
//     Math.abs(soulGroup.position.x) > gardenLimit ||
//     Math.abs(soulGroup.position.z) > gardenLimit
//   ) {
//     messageToPlayer();
//   } else {
//     messageDiv.textContent = "";
//   }
//   //other souls
//   // otherSouls.forEach((s) => {
//     // s.position.y = 1 + Math.sin(time * 2.2) * 0.12;
//     // console.log(s);
//   // });
//   // othersoulGp.position.y = 1 + Math.sin(time * 2.2) * 0.12;
//   // renderer.render(scene, camera);
//   composer.render();
// }

// animate();

// window.addEventListener("resize", () => {
//   const width = window.innerWidth;
//   const height = window.innerHeight;

//   camera.aspect = width / height;
//   camera.updateProjectionMatrix();

//   renderer.setSize(width, height);
//   composer.setSize(width, height);
// });

console.log("worked");

//    ------------ Enter------------

const btn_enter = document.querySelector("#btnEnter");

const sections = document.querySelectorAll(".page");
function showSection(sectionId) {
  sections.forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById(sectionId).classList.add("active");
}

btn_enter.addEventListener("click", () => {
  showSection("profile");
});

//    ------------  WANDER GARDEN ------------

const btn_wander = document.querySelector("#btnWander");
const btnName = document.querySelector("#btnName");
const btnColor = document.querySelector("#btnColor");
const txt_warnColor = document.querySelector("#txt_warnColor");
const txt_warnName = document.querySelector("#txt_warnName");
btn_wander.addEventListener("click", () => {
  if (btnName.value === "") {
    // if(input name fill & color choosen){
    // showSection("garden");
    txt_warnName.textContent = "Enter Your Name";
  } else {
    showSection("garden");

    // unlock Web Audio (must happen inside a user gesture)
    if (listener.context.state === "suspended") {
      listener.context.resume();
    }
    //ambient
    const bgAmbient = document.querySelector("#bgAmbient");
    bgAmbient.volume = 0.1;
    bgAmbient.play().catch((error) => {
      console.log("Audio playback could not start:", error);
    });
  }
  console.log(btnColor.value, btnName.value);
});

//    ------------ GARDEN SECTION------------

const garden = document.querySelector("#garden");

import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

import { createFlower, updateFlowers } from "./functions/plantFlower.js";
import { createTree } from "./functions/tree.js";
import { createWaterfall } from "./functions/waterfall.js";
import { createGrassField } from "./functions/grass.js";
import { createLand } from "./functions/land.js";

import {
  createFlowerWithSound,
  flowerPosition,
} from "./functions/flowerWithSound.js";

//------------------------ database ------------------------

import { saveFlower, getFlowers } from "./src/database/flowerDatabase.js";


//    ------------------------01 SCENE & 02 CAMERA & RENDERER------------------------

const w = window.innerWidth;
const h = window.innerHeight;
export const scene = new THREE.Scene();

scene.background = new THREE.Color(0xab9c55);
scene.fog = new THREE.Fog(0x777b4b, 65, 155);

const aspect = w / h;

const fov = 48;
const near = 0.1;
const far = 200;
export const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

camera.position.set(0, 15, 20);
// camera.position.set(0, 10, 10);
const cameraOffset = new THREE.Vector3(0, 14, 18); // latest
// const cameraOffset = new THREE.Vector3(0, 140, 18);
const cameraTarget = new THREE.Vector3();
const listener = new THREE.AudioListener();

camera.add(listener);

//LIGHTING

scene.add(new THREE.AmbientLight(0xffe8c2, 1.5));

const sunlight = new THREE.DirectionalLight(0xffe5b3, 2.5);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
sunlight.shadow.camera.left = -45;
sunlight.shadow.camera.right = 45;
sunlight.shadow.camera.top = 45;
sunlight.shadow.camera.bottom = -45;
sunlight.position.set(-15, 25, 10);
scene.add(sunlight);
export const renderer = new THREE.WebGLRenderer({ antialias: true });

//    ------------------------04 USER SOUL  ------------------------

const colorInput = btnColor.value;
// const colorInput = 0xffffff;
console.log(colorInput);
export const soulGroup = new THREE.Group();
const soulSize = 0.35;
const geo01 = new THREE.SphereGeometry(soulSize, 24, 24);
const mat01 = new THREE.MeshBasicMaterial({
  color: colorInput,
});

export const mesh01 = new THREE.Mesh(geo01, mat01);
const glowGeo = new THREE.SphereGeometry(soulSize * 1.7, 20, 20);
const glowmat = new THREE.MeshBasicMaterial({
  color: colorInput,
  transparent: true,
  opacity: 0.18,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const glowMesh = new THREE.Mesh(glowGeo, glowmat);
soulGroup.add(mesh01, glowMesh);
soulGroup.position.y = 1;
soulGroup.position.z = 1;
soulGroup.position.x = -10;
// const light = new THREE.PointLight(colorInput, 2, 5);

scene.add(soulGroup);

btnColor.addEventListener("input", () => {
  //   console.log(btnColor.value);
  mat01.color.set(btnColor.value);
  glowmat.color.set(btnColor.value);
});
// let cameraAngle = 0;
// let cameraDistance = 5;
// let cameraHeight = 2;
// window.addEventListener("keydown", (event) => {
//   // ---------------move the ball
//   if (event.code === "KeyD") {
//     // mesh01.position.x += 0.1;
//     soulGroup.position.x += 1;
//   }
//   if (event.code === "KeyA") {
//     soulGroup.position.x -= 1;
//   }
//   if (event.code === "KeyW") {
//     soulGroup.position.z -= 1;
//   }
//   if (event.code === "KeyS") {
//     soulGroup.position.z += 1;
//   }
//   console.log(event.code);
// });
const keys = {};
window.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea")) return;
  keys[e.code] = true;
});
window.addEventListener("keyup", (e) => (keys[e.code] = false));
window.addEventListener("blur", () => {
  for (const k in keys) keys[k] = false;
});

const playerSpeed = 7;
const worldLimit = 60;
const gardenLimit = 44;
const messageDiv = document.createElement("div");
garden.appendChild(messageDiv);
function messageToPlayer() {
  messageDiv.textContent =
    "The farther I wander from yesterday, the softer its echoes become.";
  messageDiv.classList.add("messageToPlayer");
}

// const worldLimit = 44;

function movePlayer(delta) {
  let mx = 0,
    mz = 0;
  if (keys.ArrowUp || keys.KeyW) mz -= 1;
  if (keys.ArrowDown || keys.KeyS) mz += 1;
  if (keys.ArrowLeft || keys.KeyA) mx -= 1;
  if (keys.ArrowRight || keys.KeyD) mx += 1;

  const len = Math.hypot(mx, mz);
  if (len > 0) {
    mx /= len;
    mz /= len;
  }

  const nx = soulGroup.position.x + mx * playerSpeed * delta;
  const nz = soulGroup.position.z + mz * playerSpeed * delta;
  if (Math.abs(nx) < worldLimit) soulGroup.position.x = nx;
  if (Math.abs(nz) < worldLimit) soulGroup.position.z = nz;
}
//    ------------------------05 TREE  ------------------------

createTree();

// ------------------------05 LAKE  ------------------------
const lakePosition = createWaterfall();

// ------------------------06 GRASS ------------------------
createGrassField();
// ------------------------08 LANDS ------------------------
createLand();
// ------------------------08 OTHER SOULS------------------------
// createOtherSouls();
// ------------------------09 FLOWER WITH SOUND------------------------

// createFlowerWithSound();
// createFlowerWithSound(listener);
const flowerSounds = createFlowerWithSound(listener);
function checkFlowerSounds() {
  flowerSounds.forEach(({ flower, sound }) => {
    const distance = soulGroup.position.distanceTo(flower.position);

    if (
      distance < 2 &&
      sound.buffer &&
      !sound.isPlaying &&
      listener.context.state === "running"
    ) {
      sound.play();
    }
  });
}
console.log(flowerPosition);

async function loadSavedFlowers() {
  const savedFlowers = await getFlowers();

  savedFlowers.forEach((row) => {
    createFlower({
      flowerColor: row.flower_color,
      message: row.message,
      messageTo: row.message_to,
      userName: row.user_name,
      soulColor: row.soul_color,

      position: {
        x: row.position_x,
        y: row.position_y,
        z: row.position_z,
      },

      isRestoring: true,
    });
  });

  console.log("Loaded flowers:", savedFlowers.length);
}

loadSavedFlowers();

// ------------------------10 AMBIENT SOUND------------------------
//audio, audioloader, audiolistener
// const listener = new THREE.AudioListener();
// camera.add(listener);
// const ambientSound = new THREE.Audio(listener);
// const audioLoader = new THREE.AudioLoader();

// audioLoader.load("src/audio/bgMusic.wav", (buffer) => {
//   ambientSound.setBuffer(buffer);
//   ambientSound.setLoop(true);
//   ambientSound.setVolume(0.3)
// })

//    ------------------------0? PLANT MEMORY FLOWER  ------------------------
const btn_plantMain = document.querySelector(".btn_plantMain");
const message = document.querySelector(".message");
const userMemoryName = document.querySelector(".btn_userMemoryName");
const messageFromUser = document.querySelector("#messageFromUser");
const txt_warnPlant = document.querySelector(".txt_warnPlant");
const flowerColor = document.querySelector(".flowerColor");
const btn_plant = document.querySelector(".btn_plant");

//flower function

btn_plantMain.addEventListener("click", () => {
  message.classList.toggle("active");
});
// btn_plant.addEventListener("click", () => {
//   if (userMemoryName.value === "" || messageFromUser.value === "") {
//     txt_warnPlant.textContent = "Fill in the input";
//   } else {
//     console.log(userMemoryName.value, messageFromUser.value, flowerColor.value);
//     userMemoryName.value = "";
//     messageFromUser.value = "";
//     createFlower(flowerColor.value);
//     message.classList.toggle("active");
//   }
// });

// btn_plant.addEventListener("click", () => {
//   if (userMemoryName.value === "" || messageFromUser.value === "") {
//     txt_warnPlant.textContent = "Fill in the input";
//   } else {
//     createFlower(
//       flowerColor.value,
//       messageFromUser.value,
//       userMemoryName.value,
//     );

//     userMemoryName.value = "";
//     messageFromUser.value = "";

//     txt_warnPlant.textContent = "";
//     message.classList.toggle("active");
//   }
// });

btn_plant.addEventListener("click", async () => {
  if (
    userMemoryName.value.trim() === "" ||
    messageFromUser.value.trim() === ""
  ) {
    txt_warnPlant.textContent = "Fill in the input";
    return;
  }

  // 1. Create the 3D flower
  const flower = createFlower({
    flowerColor: flowerColor.value,
    message: messageFromUser.value,
    messageTo: userMemoryName.value,
    userName: btnName.value,
    soulColor: btnColor.value,
  });

  // 2. Save the flower to Supabase
  const savedFlower = await saveFlower({
    userName: btnName.value,
    soulColor: btnColor.value,
    messageTo: userMemoryName.value,
    message: messageFromUser.value,
    flowerColor: flowerColor.value,

    // Get the flower's actual 3D position
    position: {
      x: flower.position.x,
      y: flower.position.y,
      z: flower.position.z,
    },
  });

  // if (!savedFlower) {
  //   txt_warnPlant.textContent = "Could not save memory";
  //   return;
  // }

  // 3. Clear the inputs
  userMemoryName.value = "";
  messageFromUser.value = "";

  // txt_warnPlant.textContent = "";
  message.classList.toggle("active");
});

//    ------------------------03 RENDER ------------------------
renderer.setSize(w, h);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
// renderer.toneMapping = THREE.CineonToneMapping;

// renderer.toneMappingExposure = 1.15;
renderer.toneMappingExposure = 1.15;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// document.body.appendChild(renderer.domElement);
garden.appendChild(renderer.domElement);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloom = new UnrealBloomPass(
  new THREE.Vector2(w, h),
  // 1.15, // strength
  // 0.5,
  0.3,
  0.65, // radius
  0.72, // threshold
);
composer.addPass(bloom);
const clock = new THREE.Clock();

//waterfall sound detect
const detectionDistance = 18;

const waterSound = new THREE.Audio(listener);

const audioLoader = new THREE.AudioLoader();

audioLoader.load("src/audio/water_stream.wav", (buffer) => {
  waterSound.setBuffer(buffer);
  waterSound.setLoop(true);
  waterSound.setVolume(0.5);
});

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.04);

  const time = clock.elapsedTime;
  movePlayer(delta);

  // camera.position.x =
  //   soulGroup.position.x + Math.sin(cameraAngle) * cameraDistance;
  // camera.position.z =
  // mesh01.position.z + Math.cos(cameraAngle) * cameraDistance + 10;
  // soulGroup.position.z + Math.cos(cameraAngle) * cameraDistance + 13;

  // camera.position.y = 15;
  // camera.position.y = 12;
  // camera.lookAt(soulGroup.position);
  //soul animation
  // soulGroup.position.y = 1 + Math.sin(time * 2.2) * 0.12;
  soulGroup.position.y = 1 + Math.sin(time * 2.2) * 0.05;

  // updateFlowers(delta);
  // movePlayer(delta);
  updateFlowers(delta);

  cameraTarget.copy(soulGroup.position).add(cameraOffset);
  camera.position.lerp(cameraTarget, 1 - Math.pow(0.001, delta));
  camera.lookAt(soulGroup.position.x, 0, soulGroup.position.z);

  glowMesh.scale.setScalar(1 + Math.sin(time * 2.5) * 0.08);

  // createOtherSouls();

  //waterfall sound

  const distance = soulGroup.position.distanceTo(lakePosition);
  if (distance < detectionDistance) {
    if (
      waterSound.buffer &&
      !waterSound.isPlaying &&
      listener.context.state === "running"
    ) {
      waterSound.play();
    }
  } else {
    if (waterSound.isPlaying) {
      waterSound.stop();
    }
  }
  //flower sound
  checkFlowerSounds();

  //message to player
  if (
    Math.abs(soulGroup.position.x) > gardenLimit ||
    Math.abs(soulGroup.position.z) > gardenLimit
  ) {
    messageToPlayer();
  } else {
    messageDiv.textContent = "";
  }

  // renderer.render(scene, camera);
  composer.render();
}

animate();

window.addEventListener("resize", () => {
  const width = window.innerWidth;
  const height = window.innerHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
  composer.setSize(width, height);
});
