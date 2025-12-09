import * as THREE from "../js/three.module.js";

export default function santaCartoon({x, y, z}){// 🎅 SANTA CARTOON
//
var santaGrupo = new THREE.Group();

//  MATERIALES
var rojo   = new THREE.MeshStandardMaterial({ color: 0xff2b2b });
var blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });
var negro  = new THREE.MeshStandardMaterial({ color: 0x000000 });
var piel   = new THREE.MeshStandardMaterial({ color: 0xffc4a3 });
var oro    = new THREE.MeshStandardMaterial({ color: 0xffd700 });

//  CUERPO 
var cuerpo = new THREE.Mesh(
  new THREE.SphereGeometry(5, 24, 24),
  rojo
);
cuerpo.position.y = 5;
//santaGrupo.add(cuerpo);

//  CINTURÓN
var cinturon = new THREE.Mesh(
  new THREE.TorusGeometry(3.6, 0.4, 12, 20),
  negro
);
cinturon.rotation.x = 1.57;
cinturon.position.y = 4.6;
//santaGrupo.add(cinturon);

var hebilla = new THREE.Mesh(
  new THREE.BoxGeometry(2, 1.6, 0.4),
  oro
);
hebilla.position.set(0, 4.6, 3.5);
//santaGrupo.add(hebilla);

//  CABEZA 
var cabeza = new THREE.Mesh(
  new THREE.SphereGeometry(4, 24, 24),
  piel
);
cabeza.position.y = 11;
//santaGrupo.add(cabeza);

//  OJOS 
var ojo1 = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 16, 16),
  negro
);
ojo1.position.set(-1.2, 11.8, 3.5);
//santaGrupo.add(ojo1);

var ojo2 = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 16, 16),
  negro
);
ojo2.position.set(1.2, 11.8, 3.5);
//santaGrupo.add(ojo2);

//  NARIZ 
var nariz = new THREE.Mesh(
  new THREE.SphereGeometry(1, 16, 16),
  piel
);
nariz.position.set(0, 11, 4.3);
//santaGrupo.add(nariz);

//  BOCA 
var boca = new THREE.Mesh(
  new THREE.TorusGeometry(1.3, 0.3, 10, 20),
  negro
);
boca.rotation.x = 1.57;
boca.position.set(0, 9.8, 4.2);
//santaGrupo.add(boca);

//  BARBA 
var barba = new THREE.Mesh(
  new THREE.SphereGeometry(3, 20, 20),
  blanco
);
barba.position.set(0, 8.5, 3);
//santaGrupo.add(barba);

///  GORRO 

var gorroBase = new THREE.Mesh(
  new THREE.CylinderGeometry(2, 2.2, 1, 16),
  blanco
);
gorroBase.position.y = 16.1;
//santaGrupo.add(gorroBase);

var gorro = new THREE.Mesh(
  new THREE.ConeGeometry(3.6, 6, 16),
  rojo
);
gorro.position.y = 16.3;
gorro.position.x = 0;
gorro.rotation.x = 0;
//santaGrupo.add(gorro);

var pompon = new THREE.Mesh(
  new THREE.SphereGeometry(1.2, 16, 16),
  blanco
);
pompon.position.set(0, 19.9, 0);
//santaGrupo.add(pompon);

//  BRAZOS 
var brazo1 = new THREE.Mesh(
  new THREE.CylinderGeometry(1, 1, 3.5, 12),
  rojo
);
brazo1.rotation.z = 1.2;
brazo1.position.set(-6, 6, 0);
//santaGrupo.add(brazo1);

var guante1 = new THREE.Mesh(
  new THREE.SphereGeometry(1.3, 16, 16),
  blanco
);
guante1.position.set(-7.5, 4.8, 0);
//santaGrupo.add(guante1);

var brazo2 = new THREE.Mesh(
  new THREE.CylinderGeometry(1, 1, 3.5, 12),
  rojo
);
brazo2.rotation.z = -1.2;
brazo2.position.set(6, 6, 0);
//santaGrupo.add(brazo2);

var guante2 = new THREE.Mesh(
  new THREE.SphereGeometry(1.3, 16, 16),
  blanco
);
guante2.position.set(7.5, 4.8, 0);
//santaGrupo.add(guante2);

//  BOTAS GRANDES
var bota1 = new THREE.Mesh(
  new THREE.BoxGeometry(3.5, 2.2, 4),
  negro
);
bota1.position.set(-2.5, 1, 1);
//santaGrupo.add(bota1);

var bota2 = new THREE.Mesh(
  new THREE.BoxGeometry(3.5, 2.2, 4),
  negro
);
bota2.position.set(2.5, 1, 1);
//santaGrupo.add(bota2);

//  POSICIÓN INTERNA
santaGrupo.position.set(-10, 0, 15);
//scena.add(santaGrupo);

//  GRUPO FINAL
const santaFinal = new THREE.Group();
santaFinal.add(cuerpo, cinturon, hebilla,cabeza, ojo1, ojo2, nariz, boca, barba, gorroBase, gorro, pompon, brazo1, guante1, brazo2, guante2,bota1, bota2, santaGrupo);

santaFinal.position.set(x, y, z);

return santaFinal;
}
