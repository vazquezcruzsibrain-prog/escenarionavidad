import * as THREE from "../js/three.module.js";

export default function regalon({x, y, z}){// 🎁 REGALO (frontal izquierda)
//
var regaloGrupo = new THREE.Group();
var caja = new THREE.Mesh(
  new THREE.BoxGeometry(4, 3, 4),
  new THREE.MeshStandardMaterial({ color: 0x1e90ff, metalness: 0.1, roughness: 0.6 })
);
caja.position.y = 1.5;
//regaloGrupo.add(caja);

var cintaMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.7 });
var cinta1 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.2, 0.6), cintaMat);
cinta1.position.y = 3;
//regaloGrupo.add(cinta1);
var cinta2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 4.2), cintaMat);
cinta2.position.y = 3;
//regaloGrupo.add(cinta2);

var moño1 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 8, 16), cintaMat);
moño1.rotation.z = Math.PI / 2;
moño1.position.set(0, 3.3, 0);
//regaloGrupo.add(moño1);
var moño2 = moño1.clone();
moño2.rotation.z = 0;
//regaloGrupo.add(moño2);

regaloGrupo.position.set(-20, 0, 20);
//scena.add(regaloGrupo);

const regalin = new THREE.Group();
regalin.add(caja,cinta1,cinta2,moño1,moño2,regaloGrupo);
regalin.position.set(x,y,z);

return regalin;
}