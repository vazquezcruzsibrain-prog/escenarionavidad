import * as THREE from "../js/three.module.js";
export default function esfera({x, y, z}){

var esferaMat1 = new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.6, roughness: 0.3 });
var esferaMat2 = new THREE.MeshStandardMaterial({ color: 0x00c8ff, metalness: 0.6, roughness: 0.3 });

var esfera1 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), esferaMat1);
esfera1.position.set(20, 1.2, 20);
//escena.add(esfera1);

var esfera2 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), esferaMat2);
esfera2.position.set(23, 1.2, 20);
//escena.add(esfera2);

var esfera3 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), esferaMat1);
esfera3.position.set(26, 1.2, 20);
//escena.add(esfera3);

const esfera = new THREE.Group();
esfera.add(esfera1, esfera2, esfera3);
esfera.position.set(x,y,z);

return esfera;
}