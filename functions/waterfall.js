import * as THREE from "three";
import { scene } from "../main.js";
// import { roughness } from "three/src/nodes/core/PropertyNode.js";

export function createWaterfall() {
  const waterFallGroup = new THREE.Group();
  //--------------------------------------circle for lake
  // CIRCLE LAKE SHADER

  const lakeUniforms = {
    uTime: { value: 0 },
  };

  const lakeMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: lakeUniforms,

    vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;

      gl_Position = projectionMatrix *
                    modelViewMatrix *
                    vec4(position, 1.0);
    }
  `,

    fragmentShader: `
    uniform float uTime;
    varying vec2 vUv;

    void main() {

      // Gentle flowing waves (no circular ripples)
      float wave1 = sin(vUv.x * 16.0 + vUv.y * 9.0 + uTime * 0.7);
      float wave2 = sin(vUv.x * 28.0 - vUv.y * 12.0 - uTime * 0.5);

      float waves = wave1 * 0.5 + wave2 * 0.5;

      // Water colors: darker than waterfall
      vec3 deep = vec3(0.08, 0.32, 0.38);
      vec3 bright = vec3(0.16, 0.48, 0.53);

      vec3 color = mix(
        deep,
        bright,
        waves * 0.25 + 0.35
      );

      // Tiny magical sparkles
      vec2 sparkleUV = vUv * vec2(75.0, 65.0);

      vec2 cell = fract(sparkleUV) - 0.5;
      vec2 id = floor(sparkleUV);

      float random = fract(
        sin(dot(id, vec2(127.1, 311.7))) * 43758.5453
      );

      float sparkle = smoothstep(
        0.12,
        0.0,
        length(cell)
      );

      float twinkle = sin(uTime * 3.0 + random * 20.0);

      sparkle *= step(0.92, random);
      sparkle *= smoothstep(0.25, 0.8, twinkle);

      // Soft magical highlights
      vec3 sparkleColor = vec3(0.65, 0.95, 0.90);

      color += sparkleColor * sparkle * 0.8;
// Fade lake edges
float dist = length(vUv - 0.5);

float edgeFade = 1.0 - smoothstep(0.30, 0.50, dist);

gl_FragColor = vec4(color, edgeFade);
      
    }
  `,
  });

  const lakeMesh = new THREE.Mesh(
    new THREE.CircleGeometry(15, 64),
    // new THREE.MeshBasicMaterial({ color: 0xd2fff0, roughness: 0 }),

    // new THREE.MeshStandardMaterial({
    //   color: 0x79aaa0,
    //   roughness: 0.18,
    //   metalness: 0.08,
    // })
    lakeMaterial,
  );
  lakeMesh.position.set(13, 0, 5);
  lakeMesh.rotation.x = -Math.PI / 2;

  //--------------------------------------stone
  //random stone geo & random position
  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0x535e40,
    roughness: 0.5,
  });
  for (let i = 0; i <= 8; i++) {
    //base size 1.5, 0<r<1.4 range
    const stoneMesh = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.5 + Math.random() * 1.4, 0),
      stoneMaterial,
    );
    stoneMesh.position.set(
      (i + 8) * 1,
      3.2 + Math.random() * 3.8,
      -0.4 + Math.random() * 0.7,
    );
    waterFallGroup.add(stoneMesh);
  }
  // const stoneMesh = new THREE.Mesh(
  //   new THREE.DodecahedronGeometry(5, 0),
  //   new THREE.MeshStandardMaterial({ color: 0x535e40, roughness: 0.5 }),
  // );
  // stoneMesh.position.set(5, 2.5, -7);

  //waterfalling
  const waterfallUniforms = { uTime: { value: 0 } };
  const waterfallMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: waterfallUniforms,
    vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
    fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            float flow = fract(vUv.y * 5.0 + uTime * 1.25);
            float streaks = smoothstep(0.12, 0.0, abs(fract(vUv.x * 19.0 + sin(vUv.y * 8.0) * 0.08) - 0.5));
            float shimmer = 0.72 + 0.28 * sin(vUv.x * 34.0 + vUv.y * 20.0 - uTime * 5.0);
            float ribbons = 0.55 + 0.45 * sin(flow * 6.2831 + vUv.x * 8.0);
            vec3 deep = vec3(0.20, 0.57, 0.68);
            vec3 bright = vec3(0.78, 0.94, 1.0);
            vec3 color = mix(deep, bright, clamp(streaks * 0.7 + ribbons * 0.35, 0.0, 1.0));
            float alpha = 0.52 + 0.35 * streaks;
            alpha *= smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
            gl_FragColor = vec4(color * shimmer, alpha);
          }
        `,
  });

  const waterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 10),
    // new THREE.MeshStandardMaterial({ color: 0xbcefff }),
    waterfallMaterial,
  );
  waterMesh.position.set(13, 2.5, 4);

  //water splash
  //random position, size
  for (let i = 0; i < 20; i++) {
    const waterSplashMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.07 + Math.random() * 0.08, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xbcefff }),
    );
    waterSplashMesh.position.set(
      12 + (Math.random() - 0.5) * 6.5,
      // (i + 8) * 1,
      0.15 + Math.random() * 0.35,
      4.5 + Math.random() * 1.2,
    );
    waterFallGroup.add(waterSplashMesh);
  }

  //   waterSplashMesh.position.set(5, 2, 5);



  //detection for sound
 

  waterFallGroup.add(lakeMesh, waterMesh);
  waterFallGroup.position.z = -40;
  scene.add(waterFallGroup);
  return lakeMesh.getWorldPosition(new THREE.Vector3());
   
}
//sound when soul near
