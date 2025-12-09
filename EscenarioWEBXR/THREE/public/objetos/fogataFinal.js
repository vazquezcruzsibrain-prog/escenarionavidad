import * as THREE from "../js/three.module.js";

export default function fogata({ x, y, z }) {

  //  FOGATA
  var fogataGrupo = new THREE.Group();

  //  Materiales
  var cafe = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff3300 });
  var naranja = new THREE.MeshStandardMaterial({ color: 0xff9900 });
  var gris = new THREE.MeshStandardMaterial({ color: 0x555555 });

  //  Leños
  var leno1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 8, 12),
    cafe
  );
  leno1.rotation.z = 1.57;
  leno1.position.y = 0.6;
  //fogataGrupo.add(leno1);

  var leno2 = leno1.clone();
  leno2.rotation.z = -1.57;
  //fogataGrupo.add(leno2);

  var leno3 = leno1.clone();
  leno3.rotation.x = 1.57;
  //fogataGrupo.add(leno3);

  //  Llamas
  var flama1 = new THREE.Mesh(
    new THREE.ConeGeometry(1.2, 3, 12),
    rojo
  );
  flama1.position.y = 2.5;
  //fogataGrupo.add(flama1);

  var flama2 = new THREE.Mesh(
    new THREE.ConeGeometry(0.9, 2.2, 12),
    naranja
  );
  flama2.position.y = 3.2;
  //fogataGrupo.add(flama2);

  // 🪨 Piedras
  var piedra1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 12, 12),
    gris
  );
  piedra1.position.set(3.5, 0.5, 0);
  //fogataGrupo.add(piedra1);

  var piedra2 = piedra1.clone();
  piedra2.position.set(-3.5, 0.5, 0);
  //fogataGrupo.add(piedra2);

  var piedra3 = piedra1.clone();
  piedra3.position.set(0, 0.5, 3.5);
  //fogataGrupo.add(piedra3);

  var piedra4 = piedra1.clone();
  piedra4.position.set(0, 0.5, -3.5);
  //fogataGrupo.add(piedra4);

  //  Posición interna
  fogataGrupo.position.set(0, 0, 0);

  //  GRUPO FINAL
  const fogataFinal = new THREE.Group();
  fogataFinal.add( leno1, leno2, leno3,flama1, flama2,piedra1, piedra2, piedra3, piedra4,fogataGrupo);

  fogataFinal.position.set(x, y, z);

  return fogataFinal;
}
