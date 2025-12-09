import * as THREE from "../js/three.module.js";

export default function vallaLuz({ x, y, z }) { //  VALLA CON TIRA DE LUZ
//
var vallaGrupo = new THREE.Group();

//   MADERA
var madera = new THREE.MeshStandardMaterial({ color: 0x8b4513 });

//  MATERIALES DE LUZ 
var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
var verde = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
var azul = new THREE.MeshStandardMaterial({ color: 0x0066ff });
var amarillo = new THREE.MeshStandardMaterial({ color: 0xffd700 });
var cable = new THREE.MeshStandardMaterial({ color: 0x111111 });

//  POSTES
var poste1 = new THREE.Mesh(new THREE.BoxGeometry(1, 8, 1), madera);
poste1.position.set(0, 4, 0);
//vallaGrupo.add(poste1);

var poste2 = poste1.clone();
poste2.position.set(12, 4, 0);
//vallaGrupo.add(poste2);

var poste3 = poste1.clone();
poste3.position.set(24, 4, 0);
//vallaGrupo.add(poste3);

// 🪵 TABLAS
var tabla1 = new THREE.Mesh(new THREE.BoxGeometry(26, 1, 0.8), madera);
tabla1.position.set(12, 6, 0);
//vallaGrupo.add(tabla1);

var tabla2 = tabla1.clone();
tabla2.position.set(12, 3, 0);
//vallaGrupo.add(tabla2);

// ─────────────
//  TIRA DE LUZ 
var tira = new THREE.Mesh(
  new THREE.BoxGeometry(26, 0.2, 0.2),
  cable
);
tira.position.set(12, 7.4, 0.9);
//vallaGrupo.add(tira);

// 💡 FOCOS DE LA TIRA
var t1 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), rojo);
t1.position.set(2, 7.4, 1);
//vallaGrupo.add(t1);

var t2 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), verde);
t2.position.set(6, 7.4, 1);
//vallaGrupo.add(t2);

var t3 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), azul);
t3.position.set(10, 7.4, 1);
//vallaGrupo.add(t3);

var t4 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), amarillo);
t4.position.set(14, 7.4, 1);
//vallaGrupo.add(t4);

var t5 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), rojo);
t5.position.set(18, 7.4, 1);
//vallaGrupo.add(t5);

var t6 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), verde);
t6.position.set(22, 7.4, 1);
//vallaGrupo.add(t6);

// 📍 POSICIÓN BASE
vallaGrupo.position.set(-20, 0, 20);
//scene.add(vallaGrupo);

// ✅ GRUPO FINAL
const vallaFinal = new THREE.Group();
vallaFinal.add(poste1, poste2, poste3,tabla1, tabla2,tira,t1, t2, t3, t4, t5, t6,vallaGrupo);

vallaFinal.position.set(x, y, z);

return vallaFinal;
}
