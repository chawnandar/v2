// import * as THREE from "three";
// import { scene } from "../main.js";

// export function createGrassField() {
//   const grassGeo = new THREE.BufferGeometry();
//   const vertices = new Float32Array([
//     -0.05,
//     0,
//     0, // Point 1: bottom left
//     0.05,
//     0,
//     0, // Point 2: bottom right
//     0.0,
//     0.8,
//     0, // Point 3: tip
//   ]);
//   grassGeo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
//   const grassMaterial = new THREE.MeshStandardMaterial({
//     color: 0x9b9c51,
//     side: THREE.DoubleSide,
//   });
//   grassGeo.computeVertexNormals();
//   const grassCount = 30;
//   const grassMesh = new THREE.InstancedMesh(
//     grassGeo,
//     grassMaterial,
//     grassCount,
//   );
//   const dummy = new THREE.Object3D();

//   for (let i = 0; i < grassCount; i++) {
//     dummy.position.set((Math.random() - 0.5) * 5, 0, (Math.random() - 0.5) * 5);

//     dummy.rotation.y = Math.random() * Math.PI * 2;

//     const scale = 0.5 + Math.random() * 0.8;
//     dummy.scale.set(scale, scale, scale);

//     dummy.updateMatrix();

//     grassMesh.setMatrixAt(i, dummy.matrix);
//   }

//   grassMesh.instanceMatrix.needsUpdate = true;

//     grassMesh.position.set(-4, 1.5, 8);
//   //   grassMesh.position.set(4, 1.5, 8);
//   scene.add(grassMesh);
// }

import * as THREE from "three";
import { scene } from "../main.js";

// Magical meadow (cheap):
// - big patches of short tufts; each blade is ONE flat color (no gradient),
//   with tiny natural variation between tufts/blades so it doesn't look dead
// - tiny glowing buds sit on the tips of some blades, swaying with them and twinkling
// - a few small fireflies drift above the grass
// Two instanced draw calls for ~8,000 blades + ~350 buds, plus ~40 particles.
// Returns { update(time) } -- call it every frame.

export function createGrassField() {
  // --------------------------------------
  // SETTINGS

  const GRASS_COLOR = 0x9b9c51;

  // const PATCHES = 14;
  const PATCHES = 30;
  // const PATCH_RADIUS_MIN = 8;
  const PATCH_RADIUS_MIN = 20;
  // const PATCH_RADIUS_MAX = 14;
  const PATCH_RADIUS_MAX = 50;

  // const CLUMPS_PER_PATCH = 26;
  const CLUMPS_PER_PATCH = 30;
  const LONE_CLUMPS = 40;
  const BLADES_PER_CLUMP = 20;
  const CLUMP_RADIUS_MIN = 0.5;
  const CLUMP_RADIUS_MAX = 0.9;
  const HEIGHT_MIN = 0.4; // shorter grass
  const HEIGHT_MAX = 0.8;

  const BUD_CHANCE = 0.09; // share of tall blades that get a glowing bud
  const BUD_RADIUS = 0.055; // world units: small!

  const FIREFLIES = 40;
  const FIREFLY_SIZE = 0.13;

  const GROUND_Y = -0.1;
  // const GROUND_Y = -0.08;
  const WORLD = 44;

  // Same lake circle used in land.js
  const lakeCenter = new THREE.Vector2(13, -35);
  // const lakeCenter = new THREE.Vector2(13, 5);
  const lakeRadius = 12;

  function isRestricted(x, z) {
    return (
      Math.hypot(x - lakeCenter.x, z - lakeCenter.y) < lakeRadius + 1 ||
      Math.abs(x) > WORLD ||
      Math.abs(z) > WORLD
    );
  }

  function randomSpot() {
    let x, z;
    do {
      x = (Math.random() * 2 - 1) * WORLD;
      z = (Math.random() * 2 - 1) * WORLD;
    } while (isRestricted(x, z));
    return { x, z };
  }

  const spread = (r) => (Math.random() + Math.random() - 1) * r;

  // Flat colors close to GRASS_COLOR (one color per tuft, no gradient on a blade)
  const tuftColors = [
    GRASS_COLOR,
    GRASS_COLOR,
    GRASS_COLOR,
    0x8f9a4f,
    0xa5a55a,
    0x889246,
  ].map((c) => new THREE.Color(c));

  // --------------------------------------
  // BLADE GEOMETRY: curved, rounded blunt tip

  const half = 0.11;
  const rows = [
    { y: 0.0, w: 1.0 },
    { y: 0.3, w: 0.95 },
    { y: 0.6, w: 0.82 },
    { y: 0.82, w: 0.6 },
    { y: 0.94, w: 0.34 },
  ];
  const pos = [];
  const idx = [];

  rows.forEach(({ y, w }) => {
    const z = 0.25 * y * y;
    pos.push(-half * w, y, z, half * w, y, z);
  });
  const tipIndex = rows.length * 2;
  pos.push(0, 1, 0.25);

  for (let i = 0; i < rows.length - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const last = (rows.length - 1) * 2;
  idx.push(last, last + 1, tipIndex);

  const bladeGeo = new THREE.BufferGeometry();
  bladeGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  bladeGeo.setIndex(idx);

  // Tiny sphere centered exactly on the blade tip (0, 1, 0.25 in blade space)
  const budGeo = new THREE.SphereGeometry(BUD_RADIUS, 6, 4);
  budGeo.translate(0, 1, 0.25);

  // --------------------------------------
  // MATERIALS (wind in the vertex shader)

  const uTime = { value: 0 };

  const WIND = `
    float sway = sin(uTime * 1.3 + instanceMatrix[3].x * 0.22 + instanceMatrix[3].z * 0.17);
    float gust = sin(uTime * 0.5 + instanceMatrix[3].x * 0.05) * 0.5 + 0.5;
  `;

  const grassMat = new THREE.MeshBasicMaterial({
    color: 0xffffff, // real colors come from per-blade instance colors
    side: THREE.DoubleSide,
  });
  grassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           ${WIND}
           transformed.x += sway * position.y * (0.10 + gust * 0.10);
           transformed.z += sway * position.y * 0.06;
         #endif`,
      );
  };
  grassMat.customProgramCacheKey = () => "flat-grass-v2";

  const budMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    toneMapped: false,
  });
  budMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           ${WIND}
           // keep the bud a round dot (undo the blade's stretch) and make it twinkle
           vec3 budCenter = vec3(0.0, 1.0, 0.25);
           vec3 sc = vec3(
             length(instanceMatrix[0].xyz),
             length(instanceMatrix[1].xyz),
             length(instanceMatrix[2].xyz)
           );
           float pulse = 0.7 + 0.5 * sin(uTime * 2.2 + instanceMatrix[3].x * 3.1 + instanceMatrix[3].z * 2.3);
           transformed = budCenter + (transformed - budCenter) * pulse / sc;
           // same sway as the blade tip
           transformed.x += sway * (0.10 + gust * 0.10);
           transformed.z += sway * 0.06;
         #endif`,
      );
  };
  budMat.customProgramCacheKey = () => "grass-bud-v1";

  // --------------------------------------
  // PATCHES AND TUFTS

  const patches = [];
  for (let i = 0; i < PATCHES; i++) {
    const spot = randomSpot();
    patches.push({
      x: spot.x,
      z: spot.z,
      r:
        PATCH_RADIUS_MIN +
        Math.random() * (PATCH_RADIUS_MAX - PATCH_RADIUS_MIN),
    });
  }

  const clumps = [];
  patches.forEach((p) => {
    for (let i = 0; i < CLUMPS_PER_PATCH; i++) {
      const x = p.x + spread(p.r);
      const z = p.z + spread(p.r);
      if (isRestricted(x, z)) continue;
      clumps.push({
        x,
        z,
        color: tuftColors[(Math.random() * tuftColors.length) | 0],
      });
    }
  });
  for (let i = 0; i < LONE_CLUMPS; i++) {
    const s = randomSpot();
    clumps.push({
      x: s.x,
      z: s.z,
      color: tuftColors[(Math.random() * tuftColors.length) | 0],
    });
  }

  const maxBlades = clumps.length * BLADES_PER_CLUMP;
  const grass = new THREE.InstancedMesh(bladeGeo, grassMat, maxBlades);
  const buds = new THREE.InstancedMesh(budGeo, budMat, maxBlades);

  const budColors = [
    0xffe8a6, 0xffe8a6, 0xffe8a6, 0xcfff9e, 0xb8ffe0, 0xffc9e3,
  ].map((c) => new THREE.Color(c));

  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  let bladeIndex = 0;
  let budIndex = 0;

  clumps.forEach((clump) => {
    const clumpRadius =
      CLUMP_RADIUS_MIN + Math.random() * (CLUMP_RADIUS_MAX - CLUMP_RADIUS_MIN);
    const clumpScale = HEIGHT_MIN + Math.random() * (HEIGHT_MAX - HEIGHT_MIN);

    for (let b = 0; b < BLADES_PER_CLUMP; b++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.8) * clumpRadius;
      const centerness = 1 - r / clumpRadius;
      const h = (0.45 + centerness * 0.75 + Math.random() * 0.25) * clumpScale;

      dummy.position.set(
        clump.x + Math.cos(a) * r,
        GROUND_Y,
        clump.z + Math.sin(a) * r,
      );
      dummy.rotation.set(0, Math.PI / 2 - a + (Math.random() - 0.5) * 0.8, 0);
      dummy.scale.set(0.8 + Math.random() * 0.6, h, h * 0.7);
      dummy.updateMatrix();

      grass.setMatrixAt(bladeIndex, dummy.matrix);
      // one flat color per blade, just slightly lighter/darker than its tuft
      tmpColor.copy(clump.color).multiplyScalar(0.88 + Math.random() * 0.24);
      grass.setColorAt(bladeIndex, tmpColor);
      bladeIndex++;

      // a few tall blades near the tuft center carry a glowing bud on the tip
      if (centerness > 0.4 && Math.random() < BUD_CHANCE * 2) {
        buds.setMatrixAt(budIndex, dummy.matrix); // same matrix: bud sits on the tip
        buds.setColorAt(
          budIndex,
          budColors[(Math.random() * budColors.length) | 0],
        );
        budIndex++;
      }
    }
  });

  grass.count = bladeIndex;
  grass.instanceMatrix.needsUpdate = true;
  if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  grass.computeBoundingSphere();
  grass.castShadow = false;
  grass.receiveShadow = false;
  scene.add(grass);

  buds.count = budIndex;
  buds.instanceMatrix.needsUpdate = true;
  if (buds.instanceColor) buds.instanceColor.needsUpdate = true;
  buds.computeBoundingSphere();
  scene.add(buds);

  // --------------------------------------
  // FIREFLIES (a few small particles hovering above the grass)

  function makeGlowTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.2, "rgba(255,255,255,0.85)");
    g.addColorStop(0.5, "rgba(255,255,255,0.2)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const ffBase = new Float32Array(FIREFLIES * 3);
  const ffPos = new Float32Array(FIREFLIES * 3);
  const ffCol = new Float32Array(FIREFLIES * 3);
  const ffPhase = new Float32Array(FIREFLIES);

  for (let i = 0; i < FIREFLIES; i++) {
    const host = clumps[(Math.random() * clumps.length) | 0];
    ffBase.set(
      [host.x + spread(0.8), 0.9 + Math.random() * 0.9, host.z + spread(0.8)],
      i * 3,
    );
    ffPhase[i] = Math.random() * Math.PI * 2;

    const c = budColors[(Math.random() * budColors.length) | 0];
    ffCol.set([c.r, c.g, c.b], i * 3);
  }
  ffPos.set(ffBase);

  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
  ffGeo.setAttribute("color", new THREE.BufferAttribute(ffCol, 3));

  const ffMat = new THREE.PointsMaterial({
    size: FIREFLY_SIZE,
    map: makeGlowTexture(),
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const fireflies = new THREE.Points(ffGeo, ffMat);
  fireflies.frustumCulled = false;
  scene.add(fireflies);

  // --------------------------------------
  // UPDATE (call every frame)

  return {
    update(time) {
      uTime.value = time;

      for (let i = 0; i < FIREFLIES; i++) {
        const ph = ffPhase[i];
        ffPos[i * 3] = ffBase[i * 3] + Math.sin(time * 0.4 + ph) * 0.4;
        ffPos[i * 3 + 1] =
          ffBase[i * 3 + 1] + Math.sin(time * 0.9 + ph * 1.7) * 0.2;
        ffPos[i * 3 + 2] = ffBase[i * 3 + 2] + Math.cos(time * 0.35 + ph) * 0.4;
      }
      ffGeo.attributes.position.needsUpdate = true;

      ffMat.opacity = 0.85 + Math.sin(time * 1.7) * 0.15;
    },
  };
}
