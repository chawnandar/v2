import * as THREE from "three";
import { scene, camera, renderer } from "../main.js";

export function createLand() {
  // --------------------------------------
  // GROUND
  // // // Procedural earth texture: soft soil variation, tiny stones and moss flecks.
  // function makeGroundTexture() {
  //   const canvas = document.createElement("canvas");
  //   canvas.width = canvas.height = 512;
  //   const ctx = canvas.getContext("2d");
  //   ctx.fillStyle = "#85834e";
  //   // ctx.fillStyle = "#855c4e";
  //   // ctx.fillRect(0, 0, 512, 512);
  //   ctx.fillRect(0, 0, 512, 512);

  //   // Broad, low-contrast patches keep the ground from looking flat.
  //   for (let i = 0; i < 180; i++) {
  //     const x = Math.random() * 512;
  //     const y = Math.random() * 512;
  //     const r = 12 + Math.random() * 58;
  //     const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  //     gradient.addColorStop(
  //       0,
  //       Math.random() > 0.5 ? "rgba(185,160,91,0.16)" : "rgba(49,67,39,0.14)",
  //     );
  //     gradient.addColorStop(1, "rgba(70,65,35,0)");
  //     ctx.fillStyle = gradient;
  //     ctx.beginPath();
  //     ctx.arc(x, y, r, 0, Math.PI * 2);
  //     ctx.fill();
  //   }

  //   // Fine grain and scattered tiny pebbles.
  //   for (let i = 0; i < 15000; i++) {
  //     const x = Math.random() * 512;
  //     const y = Math.random() * 512;
  //     const size = Math.random() * 1.8 + 0.35;
  //     const light = Math.random() > 0.52;
  //     ctx.fillStyle = light ? "rgba(226,205,145,0.20)" : "rgba(36,48,28,0.16)";
  //     ctx.fillRect(x, y, size, size);
  //   }
  //   for (let i = 0; i < 500; i++) {
  //     const x = Math.random() * 512;
  //     const y = Math.random() * 512;
  //     ctx.fillStyle =
  //       Math.random() > 0.5 ? "rgba(190,169,112,0.32)" : "rgba(45,57,35,0.24)";
  //     ctx.beginPath();
  //     ctx.ellipse(
  //       x,
  //       y,
  //       1 + Math.random() * 2.5,
  //       0.7 + Math.random() * 1.5,
  //       Math.random(),
  //       0,
  //       Math.PI * 2,
  //     );
  //     ctx.fill();
  //   }

  //   const texture = new THREE.CanvasTexture(canvas);
  //   texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  //   texture.repeat.set(22, 22);
  //   texture.colorSpace = THREE.SRGBColorSpace;
  //   texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  //   return texture;
  // }

  // const groundTexture = makeGroundTexture();
  // const groundMaterial = new THREE.MeshStandardMaterial({
  //   color: 0xffffff,
  //   // color: 0x85834e,
  //   map: groundTexture,
  //   roughness: 1,
  // });
  // const ground = new THREE.Mesh(
  //   new THREE.PlaneGeometry(220, 220),
  //   groundMaterial,
  // );
  // // const ground = new THREE.Mesh(
  // //   new THREE.PlaneGeometry(220, 220),
  // //   new THREE.MeshStandardMaterial({ color: 0x85834e, roughness: 1 }),
  // // );
  // ground.rotation.x = -Math.PI / 2;
  // ground.position.y = -0.1;
  // ground.receiveShadow = true;

  // --------------------------------------
  // GROUND - Seamless procedural ground with natural grain

  const groundMaterial = new THREE.ShaderMaterial({
    uniforms: {
      // baseColor: { value: new THREE.Color("#78763b") },
      // baseColor: { value: new THREE.Color("#716e14") },
      baseColor: { value: new THREE.Color("#797630") },
      lightColor: { value: new THREE.Color("#b9a05b") },
      // lightColor: { value: new THREE.Color("#9a823f") },
      darkColor: { value: new THREE.Color("#45512e") },
    },

    vertexShader: `
      varying vec2 vUv;

      void main() {
        vUv = uv;

        gl_Position =
          projectionMatrix *
          modelViewMatrix *
          vec4(position, 1.0);
      }
    `,

    fragmentShader: `
      varying vec2 vUv;

      uniform vec3 baseColor;
      uniform vec3 lightColor;
      uniform vec3 darkColor;

      // Random noise
      float random(vec2 st) {
        return fract(
          sin(dot(st, vec2(12.9898, 78.233)))
          * 43758.5453
        );
      }

      // Smooth organic noise
      float noise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);

        f = f * f * (3.0 - 2.0 * f);

        float a = random(i);
        float b = random(i + vec2(1.0, 0.0));
        float c = random(i + vec2(0.0, 1.0));
        float d = random(i + vec2(1.0, 1.0));

        return mix(
          mix(a, b, f.x),
          mix(c, d, f.x),
          f.y
        );
      }

      void main() {

        // --------------------------------
        // ORGANIC GROUND VARIATION

        vec2 uv = vUv * 35.0;

        float n1 = noise(uv);
        float n2 = noise(uv * 2.5) * 0.25;
        float n = n1 + n2;

        vec3 color = mix(
          darkColor,
          lightColor,
          smoothstep(0.25, 0.85, n)
        );

        color = mix(baseColor, color, 0.35);

        // --------------------------------
        // FINE NATURAL GRAIN

        float grain = random(gl_FragCoord.xy);

        color += (grain - 0.5) * 0.055;

        // --------------------------------
        // TINY PEBBLE-LIKE SPECKLES

        vec2 pebbleUV = vUv * 1800.0;
        vec2 cell = floor(pebbleUV);
        vec2 local = fract(pebbleUV);

        float pebbleRandom = random(cell);

        vec2 pebblePosition = vec2(
          random(cell + 1.7),
          random(cell + 3.4)
        );

        float distanceToPebble = length(
          (local - pebblePosition) * vec2(1.0, 0.7)
        );

        float pebbleSize = mix(0.04, 0.16, pebbleRandom);

        float pebbleShape = 1.0 - smoothstep(
          pebbleSize * 0.7,
          pebbleSize,
          distanceToPebble
        );

        float pebbleMask = step(0.82, pebbleRandom);

        vec3 pebbleColor = mix(
          vec3(0.72, 0.64, 0.42),
          vec3(0.24, 0.29, 0.18),
          random(cell + 5.2)
        );

        color = mix(
          color,
          pebbleColor,
          pebbleShape * pebbleMask * 0.35
        );

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const ground = new THREE.Mesh(
    // new THREE.PlaneGeometry(220, 220),
    new THREE.PlaneGeometry(300, 300),
    groundMaterial,
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  ground.receiveShadow = true;

  scene.add(ground);

  // --------------------------------------
  // PEBBLES

  // const pebbleCount = 20000;
  // const pebble = new THREE.InstancedMesh(
  //   new THREE.CircleGeometry(0.08, 12),
  //   new THREE.MeshStandardMaterial({
  //     color: 0xbea970,
  //     roughness: 1,
  //     side: THREE.DoubleSide,
  //   }),
  //   pebbleCount,
  // );

  // const dummy = new THREE.Object3D();
  // const colors = [
  //   new THREE.Color(0xbea970),
  //   new THREE.Color(0xe2cd91),
  //   new THREE.Color(0x85834e),
  // ];

  // for (let p = 0; p < pebbleCount; p++) {
  //   dummy.position.set(
  //     Math.random() * 100 - 50,
  //     -0.08,
  //     Math.random() * 100 - 50,
  //   );
  //   dummy.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI * 2);
  //   dummy.scale.setScalar(0.01 + Math.random());
  //   dummy.updateMatrix();

  //   pebble.setMatrixAt(p, dummy.matrix);
  //   pebble.setColorAt(p, colors[Math.floor(Math.random() * colors.length)]);
  // }

  // pebble.instanceMatrix.needsUpdate = true;
  // pebble.instanceColor.needsUpdate = true;

  // scene.add(pebble);

  // / -------------add flower--------------------
  // one flower -> instancedMesh(mesh, five mesh rotate), clone, random position
  // five petals, angle, position each petal according to angle
  const petalGeo = new THREE.SphereGeometry(0.08, 8, 8);
  // const petalGeo = new THREE.SphereGeometry(0.18, 8, 8);
  const petalMaterial = new THREE.MeshBasicMaterial({
    // color: 0xffd57b,
    color: 0xffd8a1,
    toneMapped: false,
  });
  //   const flowerCount = 10;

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
  //multiple flower on land
  for (let f = 0; f < 300; f++) {
    const flowerGp = new THREE.Group();

    for (let p = 0; p < 5; p++) {
      const petalMesh = new THREE.Mesh(petalGeo, petalMaterial);
      const angle = (p / 5) * Math.PI * 2;
      petalMesh.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);
      flowerGp.add(petalMesh);
    }
    flowerGp.position.set(
      Math.random() * 100 - 50,
      -0.1,
      Math.random() * 50 - 25,
    );
    scene.add(flowerGp);
  }
  scene.add(ground);
}
