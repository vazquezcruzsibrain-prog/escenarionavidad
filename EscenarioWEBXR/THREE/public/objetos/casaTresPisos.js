import * as THREE from "../js/three.module.js";

export default function casaTresPisos({ x, y, z }) {

  //  CASA DE TRES PISOS CON LUCES
  var casaGrupo = new THREE.Group();

  //  MATERIALES
  var blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var cafe = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  var amarillo = new THREE.MeshStandardMaterial({ color: 0xffd700 });

  //  PRIMER PISO
  var piso1 = new THREE.Mesh(
    new THREE.BoxGeometry(20, 10, 14),
    blanco
  );
  piso1.position.y = 5;
  //casaGrupo.add(piso1);

  //  SEGUNDO PISO
  var piso2 = new THREE.Mesh(
    new THREE.BoxGeometry(18, 9, 12),
    blanco
  );
  piso2.position.y = 14;
  //casaGrupo.add(piso2);

  //  TERCER PISO
  var piso3 = new THREE.Mesh(
    new THREE.BoxGeometry(16, 8, 10),
    blanco
  );
  piso3.position.y = 21;
  //casaGrupo.add(piso3);

  //  TECHO
  var techo = new THREE.Mesh(
    new THREE.ConeGeometry(12, 6, 4),
    rojo
  );
  techo.position.y = 28;
  techo.rotation.y = 0.8;
  //casaGrupo.add(techo);

  //  PUERTA
  var puerta = new THREE.Mesh(
    new THREE.BoxGeometry(3, 6, 0.5),
    cafe
  );
  puerta.position.set(0, 3, 7.3);
  //casaGrupo.add(puerta);

  //  VENTANAS
  var ventana1 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 0.3),
    amarillo
  );
  ventana1.position.set(-6, 6, 7.3);
  //casaGrupo.add(ventana1);

  var ventana2 = ventana1.clone();
  ventana2.position.set(6, 6, 7.3);
  //casaGrupo.add(ventana2);

  var ventana3 = ventana1.clone();
  ventana3.position.set(-5, 15, 6.2);
  //casaGrupo.add(ventana3);

  var ventana4 = ventana1.clone();
  ventana4.position.set(5, 15, 6.2);
  //casaGrupo.add(ventana4);

  var ventana5 = ventana1.clone();
  ventana5.position.set(0, 24, 5.2);
  //casaGrupo.add(ventana5);

  // TIRA DE LUCES NIVEL 1
  var luz1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 8, 8),
    amarillo
  );
  luz1.position.set(-9, 10, 7.2);

  var luz2 = luz1.clone();
  luz2.position.set(-5, 10, 7.2);

  var luz3 = luz1.clone();
  luz3.position.set(-1, 10, 7.2);

  var luz4 = luz1.clone();
  luz4.position.set(3, 10, 7.2);

  var luz5 = luz1.clone();
  luz5.position.set(7, 10, 7.2);

  //  TIRA DE LUCES NIVEL 2
  var luz6 = luz1.clone();
  luz6.position.set(-7, 19, 6.2);

  var luz7 = luz1.clone();
  luz7.position.set(-3, 19, 6.2);

  var luz8 = luz1.clone();
  luz8.position.set(1, 19, 6.2);

  var luz9 = luz1.clone();
  luz9.position.set(5, 19, 6.2);

  casaGrupo.position.set(-20, 0, -20);
  //scene.add(casaGrupo);

  // 🏠 GRUPO FINAL
  const casaFinal = new THREE.Group();
  casaFinal.add(piso1, piso2, piso3, techo,puerta, ventana1, ventana2, ventana3, ventana4, ventana5,luz1, luz2, luz3, luz4, luz5,luz6, luz7, luz8, luz9,casaGrupo);
  casaFinal.position.set(x, y, z);

  return casaFinal;
}
