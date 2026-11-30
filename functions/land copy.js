import * as THREE from "three";
import { scene, camera } from "../main.js";
// import { floorPowerOfTwo } from "three/src/math/MathUtils.js";

export function createLand() {
  const groundMaterial = new THREE.MeshStandardMaterial({
    // color: 0xffffff,
    color: 0x85834e,
    // map: groundTexture,
    roughness: 1,
  });

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 220),
    groundMaterial,
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  ground.receiveShadow = true;

  // -------------add flower--------------------
  //one flower -> instancedMesh(mesh, five mesh rotate), clone, random position
  //five petals, angle, position each petal according to angle
  //   const petalGeo = new THREE.SphereGeometry(0.08, 8, 8);
  // const petalGeo = new THREE.SphereGeometry(0.18, 8, 8);
  // const petalMaterial = new THREE.MeshBasicMaterial({
  //   // color: 0xffd57b,
  //   color: 0xffd8a1,
  //   toneMapped: false,
  // });
  // //   const flowerCount = 10;
  // const soundArr = [
  //   "src/audio/meow",
  //   "src/audio/notification",
  //   "src/audio/conversion",
  // ];
  // //multiple flower on land
  // // for (let f = 0; f < 100; f++) {
  // //   const flowerGp = new THREE.Group();

  // //   for (let p = 0; p < 5; p++) {
  // //     const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);
  // //     const angle = (p / 5) * Math.PI * 2;
  // //     petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);
  // //     flowerGp.add(petalMesh);
  // //   }
  // //   flowerGp.position.set(
  // //     Math.random() * 100 - 50,
  // //     -0.1,
  // //     Math.random() * 50 - 25,
  // //   );
  // //   scene.add(flowerGp);
  // // }
  // function createFlower() {
  //   const flowerGp = new THREE.Group();

  //   for (let p = 0; p < 5; p++) {
  //     const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);

  //     const angle = (p / 5) * Math.PI * 2;

  //     petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);

  //     flowerGp.add(petalMesh);
  //   }

  //   return flowerGp;
  // }
  //randomly add -> sprite notes, sound to flower, hear sound when soul is on flower
  // const listener = new THREE.AudioListener();
  // camera.add(listener);
  // const audioLoader = new THREE.AudioLoader();

  // //sprite
  // function createNoteSprite() {
  //   const canvas = document.createElement("canvas");
  //   canvas.width = 128;
  //   canvas.height = 128;

  //   const ctx = canvas.getContext("2d");

  //   ctx.font = "90px Arial";
  //   ctx.textAlign = "center";
  //   ctx.textBaseline = "middle";
  //   ctx.fillStyle = "#fff0b8";

  //   ctx.fillText("♪", 64, 64);

  //   const texture = new THREE.CanvasTexture(canvas);

  //   const material = new THREE.SpriteMaterial({
  //     map: texture,
  //     transparent: true,
  //   });

  //   const sprite = new THREE.Sprite(material);

  //   sprite.scale.set(0.5, 0.5, 1);
  //   sprite.position.y = 0.7;

  //   return sprite;
  // }

  // const flowers = [];

  // for (let f = 0; f < 100; f++) {
  //   const flower = createFlower();

  //   flower.position.set(
  //     Math.random() * 100 - 50,
  //     -0.1,
  //     Math.random() * 50 - 25,
  //   );

  //   // Randomly decide whether this flower is musical
  //   if (Math.random() < 0.2) {
  //     // Random sound
  //     const randomSound = soundArr[Math.floor(Math.random() * soundArr.length)];

  //     // Add music note
  //     const sprite = createNoteSprite();
  //     flower.add(sprite);

  //     // Store sound information
  //     flower.userData.soundPath = randomSound;
  //     flower.userData.isPlaying = false;
  //   }

  //   scene.add(flower);
  //   flowers.push(flower);
  // }
  // function loadFlowerSound(flower) {
  //   const sound = new THREE.PositionalAudio(listener);

  //   audioLoader.load(flower.userData.soundPath, (buffer) => {
  //     sound.setBuffer(buffer);
  //     sound.setRefDistance(3);
  //     sound.setVolume(0.5);

  //     flower.add(sound);
  //     flower.userData.sound = sound;
  //   });
  // }

  // flowers.forEach((flower) => {
  //   if (flower.userData.soundPath) {
  //     loadFlowerSound(flower);
  //   }
  // });
  const flowerCount = 100;
  const musicalFlowerCount = 5;
  const TRIGGER_DIST = 1.5; // soul ball must be this close to start the sound
  const STOP_DIST = 2.0; // and this far to stop it (avoids flickering)

  const soundArr = [
    "src/audio/meow.wav",
    "src/audio/notification.wav",
    "src/audio/conversion.wav",
  ];

  const petalGeo = new THREE.SphereGeometry(0.18, 8, 8);
  const petalMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd8a1,
    toneMapped: false,
  });

  // --------------------------------------
  // RESTRICTED AREAS

  const lakeCenter = new THREE.Vector2(13, 5);
  const lakeRadius = 12;

  const waterfallCenter = new THREE.Vector2(10, 4);
  const waterfallWidth = 8;
  const waterfallDepth = 5;

  const tmp2 = new THREE.Vector2();

  function isRestricted(x, z) {
    if (tmp2.set(x, z).distanceTo(lakeCenter) < lakeRadius) return true;

    const insideWaterfall =
      Math.abs(x - waterfallCenter.x) < waterfallWidth / 2 &&
      Math.abs(z - waterfallCenter.y) < waterfallDepth / 2;

    return insideWaterfall;
  }

  function getFlowerPosition() {
    for (let attempts = 0; attempts < 1000; attempts++) {
      const x = Math.random() * 100 - 50;
      const z = Math.random() * 50 - 25;
      if (!isRestricted(x, z)) return { x, z };
    }
    console.warn("Could not find safe flower position");
    return null;
  }

  // --------------------------------------
  // FLOWER

  function createFlower() {
    const flowerGp = new THREE.Group();

    for (let p = 0; p < 5; p++) {
      const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);
      const angle = (p / 5) * Math.PI * 2;
      petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);
      flowerGp.add(petalMesh);
    }

    return flowerGp;
  }

  // --------------------------------------
  // AUDIO

  const listener = new THREE.AudioListener();
  camera.add(listener);

  const audioLoader = new THREE.AudioLoader();

  // Browsers keep the AudioContext suspended until the user interacts.
  function unlockAudio() {
    const ctx = listener.context;
    if (ctx.state === "suspended") ctx.resume();
  }
  ["pointerdown", "keydown", "touchstart"].forEach((evt) =>
    window.addEventListener(evt, unlockAudio, { once: true }),
  );

  function createNoteSprite() {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");
    ctx.font = "90px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff0b8";
    ctx.fillText("♪", 64, 64);

    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(canvas),
        transparent: true,
        depthWrite: false,
      }),
    );
    sprite.scale.set(0.5, 0.5, 1);
    sprite.position.y = 0.7;

    return sprite;
  }

  function loadFlowerSound(flower) {
    const sound = new THREE.PositionalAudio(listener);

    audioLoader.load(
      flower.userData.soundPath,
      (buffer) => {
        sound.setBuffer(buffer);
        sound.setRefDistance(3);
        sound.setVolume(1);
        sound.setLoop(true);
        flower.add(sound);
        flower.userData.sound = sound;
      },
      undefined,
      (error) => {
        console.error(
          "Failed to load flower sound:",
          flower.userData.soundPath,
          error,
        );
      },
    );
  }

  // --------------------------------------
  // CREATE FLOWERS

  const musicalIndexes = new Set();
  while (musicalIndexes.size < musicalFlowerCount) {
    musicalIndexes.add(Math.floor(Math.random() * flowerCount));
  }

  const flowers = [];
  const musicalFlowers = [];

  for (let f = 0; f < flowerCount; f++) {
    const pos = getFlowerPosition();
    if (!pos) continue;

    const flower = createFlower();
    flower.position.set(pos.x, -0.1, pos.z);

    if (musicalIndexes.has(f)) {
      flower.add(createNoteSprite());
      flower.userData.soundPath =
        soundArr[Math.floor(Math.random() * soundArr.length)];
      flower.userData.isMusical = true;

      loadFlowerSound(flower);
      musicalFlowers.push(flower);
    }

    scene.add(flower);
    flowers.push(flower);
  }

  // --------------------------------------
  // PLAY SOUND WHEN SOUL IS ON A MUSICAL FLOWER
  // Call this every frame with the soul ball's world position.

  const flowerPos = new THREE.Vector3();

  function updateFlowerSounds(soulPosition) {
    for (const flower of musicalFlowers) {
      const sound = flower.userData.sound;
      if (!sound || !sound.buffer) continue; // not loaded yet

      flower.getWorldPosition(flowerPos);
      const dist = soulPosition.distanceTo(flowerPos);

      if (dist < TRIGGER_DIST && !sound.isPlaying) {
        sound.play();
      } else if (dist > STOP_DIST && sound.isPlaying) {
        sound.stop();
      }
    }
  }

  // -------------add pebble texture--------------------
  //circle
  const pebbleGeo = new THREE.CircleGeometry(0.08, 12, 12);
  const pebbleMaterial = new THREE.MeshStandardMaterial({
    color: 0xbea970,
    roughness: 1,
    side: THREE.DoubleSide,
  });
  const pebbleCount = 20000;
  const pebble = new THREE.InstancedMesh(
    pebbleGeo,
    pebbleMaterial,
    pebbleCount,
  );
  //  random size, random place
  // for (let p = 0; p < pebbleCount; p++) {

  //   pebble.position.set(Math.random() * 20 - 10, 5, Math.random() * 20 - 10);
  //   pebble.rotation.x = Math.PI / 2;
  //   scene.add(pebble);
  // }
  const dummy = new THREE.Object3D();
  const colors = [
    new THREE.Color(0xbea970),
    new THREE.Color(0xe2cd91),
    new THREE.Color(0x85834e),
  ];

  for (let p = 0; p < pebbleCount; p++) {
    dummy.position.set(
      Math.random() * 100 - 50,
      -0.08,
      Math.random() * 100 - 50,
    );

    dummy.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI * 2);

    dummy.scale.setScalar(0.01 + Math.random());

    dummy.updateMatrix();

    pebble.setMatrixAt(p, dummy.matrix); // Random color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    pebble.setColorAt(p, randomColor);
  }

  pebble.instanceMatrix.needsUpdate = true;
  pebble.instanceColor.needsUpdate = true;
  scene.add(pebble);
  scene.add(ground);
  return { flowers, musicalFlowers, updateFlowerSounds };
}
