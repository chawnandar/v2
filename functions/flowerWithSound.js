// // import * as THREE from "three";
// // import {scene} from "../main.js"
// // export function createFlowerWithSound() {
// //   const soundArr = [
// //     "src/audio/meow",
// //     "src/audio/notification",
// //     "src/audio/conversion",
// //   ];
// //   const petalGeo = new THREE.SphereGeometry(0.08, 8, 8);
// //   const petalMaterial = new THREE.MeshBasicMaterial({
// //     color: 0x000000,
// //     // color: 0xffd8a1,
// //     toneMapped: false,
// //   });
// //   function createFlower() {
// //     const flowerGp = new THREE.Group();

// //     for (let p = 0; p < 5; p++) {
// //       const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);

// //       const angle = (p / 5) * Math.PI * 2;

// //       petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);

// //       flowerGp.add(petalMesh);
// //     }

// //     return flowerGp;
// //   }
// //   for (let f = 0; f < 5; f++) {
// //     const flowerGp = new THREE.Group();

// //     for (let p = 0; p < 5; p++) {
// //       const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);
// //       const angle = (p / 5) * Math.PI * 2;
// //       petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);
// //       flowerGp.add(petalMesh);
// //     }
// //     flowerGp.position.set(
// //       Math.random() * 50 - 25,
// //       -0.1,
// //       Math.random() * 50 - 25,
// //     );
// //     scene.add(flowerGp);
// //   }
// // }

// import * as THREE from "three";
// import { scene} from "../main.js";

// // Sounds assigned randomly to the five flowers.
// // Change the extensions if your audio files use .wav or another format.
// const soundArr = [
//   "src/audio/meow.mp3",
//   "src/audio/notification.mp3",
//   "src/audio/conversion.mp3",
// ];

// const flowers = [];

// const flowerGeometry = new THREE.SphereGeometry(0.08, 8, 8);

// const flowerMaterial = new THREE.MeshBasicMaterial({
//   color: 0xffd777,
//   toneMapped: false,
// });

// const audioLoader = new THREE.AudioLoader();

// // Create one flower
// function createFlower() {
//   const flower = new THREE.Group();

//   for (let p = 0; p < 5; p++) {
//     const petal = new THREE.Mesh(
//       flowerGeometry,
//       flowerMaterial
//     );

//     const angle = (p / 5) * Math.PI * 2;

//     petal.position.set(
//       Math.cos(angle) * 0.13,
//       0,
//       Math.sin(angle) * 0.13
//     );

//     flower.add(petal);
//   }

//   return flower;
// }

// // Create five flowers and assign sounds
// export function createFlowerWithSound(audioListener) {
//   flowers.length = 0;

//   for (let i = 0; i < soundArr.length + 2; i++) {
//     const flower = createFlower();

//     flower.position.set(
//       Math.random() * 50 - 25,
//       -0.1,
//       Math.random() * 50 - 25
//     );

//     // Store sound and proximity state on each flower
//     const sound = new THREE.PositionalAudio(audioListener);

//     flower.add(sound);

//     flower.userData.sound = sound;
//     flower.userData.wasNear = false;

//     // Randomly select a sound
//     const soundPath =
//       soundArr[Math.floor(Math.random() * soundArr.length)];

//     audioLoader.load(
//       soundPath,
//       (buffer) => {
//         sound.setBuffer(buffer);
//         sound.setRefDistance(4);
//         sound.setRolloffFactor(2);
//         sound.setVolume(0.8);
//         sound.setLoop(false);
//       },
//       undefined,
//       (error) => {
//         console.error("Error loading audio:", soundPath, error);
//       }
//     );

//     scene.add(flower);
//     flowers.push(flower);
//   }

//   // Return the function that checks soul proximity
//   return function updateFlowerSounds(soul) {
//     flowers.forEach((flower) => {
//       const dx = soul.position.x - flower.position.x;
//       const dz = soul.position.z - flower.position.z;

//       // Only check horizontal distance (X and Z).
//       // The soul can float above the flowers.
//       const distance = Math.hypot(dx, dz);

//       const triggerDistance = 3.5;
//       const isNear = distance < triggerDistance;

//       const sound = flower.userData.sound;

//       // Play only once when the soul enters the trigger area
//       if (
//         isNear &&
//         !flower.userData.wasNear &&
//         sound.buffer &&
//         !sound.isPlaying
//       ) {
//         sound.play();
//         flower.userData.wasNear = true;
//       }

//       // Allow the sound to trigger again after the soul leaves
//       if (!isNear) {
//         flower.userData.wasNear = false;
//       }
//     });
//   };
// }

// import * as THREE from "three";
// import { scene } from "../main.js";
// export const flowerPosition = [
//     [2, 3],
//     [4,7],
//     [8, 6]
//   ];
// export function createFlowerWithSound() {
//   const flowerGeometry = new THREE.SphereGeometry(0.08, 8, 8);

//   const flowerMaterial = new THREE.MeshBasicMaterial({
//     // color: 0xffd777,
//     color: 0x11ff111,
//     toneMapped: false,
//   });

//   // // Create one flower
//   function createFlower() {
//     const flower = new THREE.Group();

//     for (let p = 0; p < 5; p++) {
//       const petal = new THREE.Mesh(flowerGeometry, flowerMaterial);

//       const angle = (p / 5) * Math.PI * 2;

//       petal.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);

//       flower.add(petal);
//     }
//     return flower;
//   }

//   // for (let f = 0; f < flowerPosition.length; f++) {
//   //   console.log(flowerPosition[f]);
//   // }
//   console.log(`arrLength:` + flowerPosition.length);
//   flowerPosition.forEach(([x, z]) => {
//     const flower = createFlower();
//     flower.position.set(x, 0, z);
//     scene.add(flower);
//   });
// }

import * as THREE from "three";
import { scene } from "../main.js";

export const flowerPosition = [
  [-42, 3],
  [-44, 10],
  [-45, 20],
  [-43, 15],
  [-44, 5],
];

export function createFlowerWithSound(listener) {
  const flowerGeometry = new THREE.SphereGeometry(0.08, 8, 8);

  const flowerMaterial = new THREE.MeshBasicMaterial({
    // color: 0x11ff11,
    color: 0xe2e3ff,
    toneMapped: false,
  });

  const audioLoader = new THREE.AudioLoader();

  const soundFiles = [
    "src/audio/dad.mp3",
    "src/audio/book.mp3",
    "src/audio/cooking.mp3",
    "src/audio/mom.mp3",
    "src/audio/meow.mp3",
  ];
  const messageArr = [
    "I remember the sound of the door opening when Dad came home from work, carrying food in his hands. He would bring something home almost every time. He never said much, and I never really asked why. I guess I grew up understanding that food was his way of saying he loved me.",
    "There was a little wooden book-rental shop in my hometown where I spent so many afternoons. I remember the smell of old pages, the quiet atmosphere, and the gentle breeze coming through the trees. Sometimes, I could hear the owner cutting and sewing fabric covers for new books. Every month, new arrivals gave me another reason to come back. I always looked forward to those little discoveries.",
    "I stood in the kitchen, chopping tomatoes, onions, and garlic, preparing the eggs and rice. One by one, I added everything to the pan, listening to the ingredients sizzle as I fried the rice. When I finally tasted it, it was good. A little different from the way Dad taught me, but good enough to make being away from home feel a little easier.",
    "I could hear Mom scolding me from outside my room. Sometimes, I just wished she would leave me alone. Now, my room is so quiet that I can even hear water dripping from the tap. Funny how I used to wish for silence, only to feel differently when that wish finally came true.",
    "It was during COVID. One day, a strange mother cat appeared outside our house. I didn't know her, so I did what I always did — I meowed at her. To my surprise, she meowed back and came closer. I gave her some food. The next morning, she returned with one kitten. The day after, another. Before I knew it, I had a little family of cats. Who knew a simple meow could bring so much into my life?",
  ];
  const flowers = [];

  function createFlower() {
    const flower = new THREE.Group();

    for (let p = 0; p < 5; p++) {
      const petal = new THREE.Mesh(flowerGeometry, flowerMaterial);

      const angle = (p / 5) * Math.PI * 2;

      petal.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);

      flower.add(petal);
    }
    flower.scale.setScalar(2);

    return flower;
  }

  flowerPosition.forEach(([x, z], index) => {
    const flower = createFlower();

    flower.position.set(x, 0, z);

    // Create positional audio
    const sound = new THREE.PositionalAudio(listener);

    // sound.setRefDistance(2);
    sound.setRefDistance(6);
    sound.setVolume(1);
    sound.setLoop(false);

    flower.add(sound);
    //message

    // Load the corresponding sound
    audioLoader.load(soundFiles[index], (buffer) => {
      sound.setBuffer(buffer);
    });

    scene.add(flower);

    // flowers.push({ flower, sound });
    flowers.push({ flower, sound, storyMessage: messageArr[index] });
  });

  return flowers;
}
