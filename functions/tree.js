import * as THREE from "three";
import { scene } from "../main.js";

// export function createTree(x = 0, z = 0, scale = 1) {
//   const tree = new THREE.Group();

//   // TRUNK
//   const trunkGeometry = new THREE.CylinderGeometry(0.55, 0.8, 7, 9);

//   const trunkMaterial = new THREE.MeshStandardMaterial({
//     color: 0x806044,
//     roughness: 0.95,
//     metalness: 0,
//   });

//   const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
//   trunk.position.set(0, 3.5, 0);

//   // BRANCH 1
//   const start = new THREE.Vector3(0, 3.5, 0);
//   const end = new THREE.Vector3(-2.2, 6.5, 0);

//   const direction = new THREE.Vector3().subVectors(end, start);
//   const length = direction.length();

//   const branchGeometry = new THREE.CylinderGeometry(0.08, 0.32, length, 8);

//   const branch = new THREE.Mesh(branchGeometry, trunkMaterial);

//   branch.position.copy(start).add(end).multiplyScalar(0.5);

//   branch.quaternion.setFromUnitVectors(
//     new THREE.Vector3(0, 1, 0),
//     direction.clone().normalize(),
//   );

//   // BRANCH 2
//   const start1 = new THREE.Vector3(0, 4, 0);
//   const end1 = new THREE.Vector3(3, 7, 0);

//   const direction1 = new THREE.Vector3().subVectors(end1, start1);
//   const length1 = direction1.length();

//   const branch1Geometry = new THREE.CylinderGeometry(0.08, 0.32, length1, 8);

//   const branch1 = new THREE.Mesh(branch1Geometry, trunkMaterial);

//   branch1.position.copy(start1).add(end1).multiplyScalar(0.5);

//   branch1.quaternion.setFromUnitVectors(
//     new THREE.Vector3(0, 1, 0),
//     direction1.clone().normalize(),
//   );

//   // LEAVES
//   // const leafMaterial = new THREE.MeshBasicMaterial({
//   //   color: 0xffd8a1,
//   //   // emissive: 0xffb95e,
//   //   // emissiveIntensity: 0.5,
//   //   color: 0xffd8a1,
//   //   toneMapped: false,
//   //   // roughness: 0.8,
//   // });
//   const leafMaterial = new THREE.MeshBasicMaterial({
//     color: 0xffd8a1,
//     toneMapped: false,
//   });
//   // leafMaterial.color.multiplyScalar(1.6);

//   const leafGeometry = new THREE.SphereGeometry(0.32, 9, 8);

//   // for (let i = 0; i < 5; i++) {
//   for (
//     let i = 0;
//     i < 60;
//     i++ //leaves count test
//   ) {
//     const leaf = new THREE.Mesh(leafGeometry, leafMaterial);

//     const angle = Math.random() * Math.PI * 2;
//     const radius = Math.random() * 4;

//     leaf.position.set(
//       Math.cos(angle) * radius,
//       6 + Math.random() * 3,
//       Math.sin(angle) * radius,
//     );

//     leaf.scale.set(1 + Math.random() * 0.7, 0.6, 0.8);

//     tree.add(leaf);
//   }

//   tree.add(trunk);

//   // TREE POSITION AND SCALE
//   tree.position.set(x, 0, z);
//   tree.scale.setScalar(scale);

//   // GLOWING LIGHT
//   // const canopyLight = new THREE.PointLight(0xffd7a0, 0.75, 10);

//   // canopyLight.position.set(0, 6.8, 0);

//   // Attach light to tree
//   // tree.add(canopyLight);

//   scene.add(tree);

//   return tree;
// }

// import * as THREE from "three";

// //exact tree positions: [x, z, scale]
const forestPositions = [
  [-37, 24, 1.0],
  [-38, -17, 1.05],
  [-30, -5, 0.9],
  [-29, 10, 1.12],
  [-27, -28, 1.0],
  [-24, -18, 1.15],
  [-22, 2, 0.85],
  [-21, 22, 0.95],
  [-18, -11, 0.72],
  [-17, -24, 0.88],
  [-12, 15, 0.82],
  [-8, 26, 1.1],
  [-7, -23, 1.0],
  [-3, -13, 0.82],

  [0, 0, 1.08],
  [11, -2, 0.92],
  [4, 17, 0.78],
  [4, -14, 0.76],
  [5, 28, 0.92],
  [2, -43, 1.12],
  [17, 25, 1.12],
  [25, -21, 1.0],
  [27, 19, 0.95],
  [31, -10, 0.9],
  [30, 4, 1.08],

  // [4, 0, 0.76],
  [24, -12, 0.82],
  [23, 14, 0.78],

  [29, -32, 1.0],
  [37, 22, 0.92],

  // [0, -34, 1.08],

  ,
];

export function createTree() {
  const treeCount = forestPositions.length;
  const leavesPerTree = 60;

  // Shared materials
  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x806044,
    roughness: 1,
    emissiveIntensity: 0,
  });

  // const leafMaterial = new THREE.MeshStandardMaterial({
  //   color: 0xffd8a1,
  //   toneMapped: false,
  //   roughness: 1,
  //   emissive: 0x241509,
  //   emissiveIntensity: 0.15,
  // });
  const leafMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd8a1,
    toneMapped: false,
  });

  // Shared geometries
  const trunkGeometry = new THREE.CylinderGeometry(0.55, 0.8, 7, 19);

  const branchGeometry = new THREE.CylinderGeometry(0.08, 0.32, 1, 5);

  const leafGeometry = new THREE.SphereGeometry(0.32, 9, 8);

  // Instanced meshes
  const trunks = new THREE.InstancedMesh(
    trunkGeometry,
    trunkMaterial,
    treeCount,
  );

  const branches = new THREE.InstancedMesh(
    branchGeometry,
    trunkMaterial,
    treeCount * 2,
  );

  const leaves = new THREE.InstancedMesh(
    leafGeometry,
    leafMaterial,
    treeCount * leavesPerTree,
  );

  const dummy = new THREE.Object3D();
  // const direction = new THREE.Vector3();
  // const start = new THREE.Vector3();
  // const end = new THREE.Vector3();
  // const midpoint = new THREE.Vector3();
  // const up = new THREE.Vector3(0, 1, 0);

  let branchIndex = 0;
  let leafIndex = 0;

  // Create each tree
  forestPositions.forEach(([x, z, scale], treeIndex) => {
    const rotation = (treeIndex % 4) * Math.PI * 0.5;

    // TRUNK
    dummy.position.set(x, 3.5 * scale, z);
    dummy.rotation.set(0, rotation, 0);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();

    trunks.setMatrixAt(treeIndex, dummy.matrix);

    // BRANCHES
    // const branchData = [
    //   {
    //     start: [0, 3.5, 0],
    //     end: [-2.2, 6.5, 0],
    //   },
    //   {
    //     start: [0, 4, 0],
    //     end: [3, 7, 0],
    //   },
    // ];

    // branchData.forEach((branch) => {
    //   start.set(...branch.start);
    //   end.set(...branch.end);

    //   // Rotate branch direction with the tree
    //   start.applyAxisAngle(up, rotation);
    //   end.applyAxisAngle(up, rotation);

    //   // Apply tree position and scale
    //   start.multiplyScalar(scale);
    //   end.multiplyScalar(scale);

    //   start.x += x;
    //   start.z += z;
    //   end.x += x;
    //   end.z += z;

    //   direction.subVectors(end, start);
    //   const length = direction.length();

    //   midpoint.addVectors(start, end).multiplyScalar(0.5);

    //   dummy.position.copy(midpoint);
    //   dummy.quaternion.setFromUnitVectors(up, direction.normalize());
    //   dummy.scale.set(scale, length, scale);
    //   dummy.updateMatrix();

    //   branches.setMatrixAt(branchIndex, dummy.matrix);
    //   branchIndex++;
    // });

    // LEAVES
    for (let j = 0; j < leavesPerTree; j++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 3.5;

      const localX = Math.cos(angle) * radius;
      const localZ = Math.sin(angle) * radius;

      // Rotate leaf position with the tree
      const rotatedX =
        localX * Math.cos(rotation) - localZ * Math.sin(rotation);

      const rotatedZ =
        localX * Math.sin(rotation) + localZ * Math.cos(rotation);

      dummy.position.set(
        x + rotatedX * scale,
        (6 + Math.random() * 3) * scale,
        z + rotatedZ * scale,
      );

      dummy.rotation.set(
        Math.random() * 0.5,
        Math.random() * Math.PI * 2,
        Math.random() * 0.5,
      );

      const leafScale = (0.8 + Math.random() * 0.7) * scale;

      dummy.scale.set(leafScale, leafScale * 0.8, leafScale);

      dummy.updateMatrix();

      leaves.setMatrixAt(leafIndex, dummy.matrix);
      leafIndex++;
    }

    // GLOWING LIGHT
    // CANOPY LIGHT
    // const canopyLight = new THREE.PointLight(0xffd7a0, 1.5, 12, 2);

    // canopyLight.position.set(x, 7.5 * scale, z);

    // scene.add(canopyLight);
  });

  // Tell Three.js that instance matrices have changed
  trunks.instanceMatrix.needsUpdate = true;
  branches.instanceMatrix.needsUpdate = true;
  leaves.instanceMatrix.needsUpdate = true;

  // Add everything to the scene
  scene.add(trunks, leaves);

  return { trunks, leaves };
}
