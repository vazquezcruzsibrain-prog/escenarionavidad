import * as THREE from "../js/three.module.js";

export default function arbolNavidad({x, y, z}) {

  //  ÁRBOL DE NAVIDAD
  var arbolGrupo = new THREE.Group();

  //  MATERIALES
  var verde = new THREE.MeshStandardMaterial({ color: 0x0a8f20 });
  var cafe = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  var oro = new THREE.MeshStandardMaterial({ color: 0xffd700 });
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });

  //  Niveles del árbol
  var nivel1 = new THREE.Mesh(new THREE.ConeGeometry(8, 8, 15), verde);
  nivel1.position.y = 8;
  //arbolGrupo.add(nivel1);

  var nivel2 = new THREE.Mesh(new THREE.ConeGeometry(6, 7, 16), verde);
  nivel2.position.y = 13;
  //arbolGrupo.add(nivel2);

  var nivel3 = new THREE.Mesh(new THREE.ConeGeometry(4, 6, 16), verde);
  nivel3.position.y = 17;
  //arbolGrupo.add(nivel3);

  //  Tronco
  var tronco = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 4, 12), cafe);
  tronco.position.y = 2;
  //arbolGrupo.add(tronco);

  //  Estrella
  var estrella = new THREE.Mesh(new THREE.OctahedronGeometry(1.8), oro);
  estrella.position.y = 21;
  //arbolGrupo.add(estrella);

  //  Esferas
  var esfera1 = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), rojo);
  esfera1.position.set(-4, 11, 3);
  //arbolGrupo.add(esfera1);

  var esfera2 = esfera1.clone();
  esfera2.material = new THREE.MeshStandardMaterial({ color: 0x0066ff });
  esfera2.position.set(-3, 14, 2.5);
  //arbolGrupo.add(esfera2);

  var esfera3 = esfera1.clone();
  esfera3.material = new THREE.MeshStandardMaterial({ color: 0xffd700 });
  esfera3.position.set(-3, 7.5, 3.4);
  //arbolGrupo.add(esfera3);

   var esfera4 = esfera1.clone();
  esfera4.material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  esfera4.position.set(3, 7.5, 3.4);
  //arbolGrupo.add(esfera4);

  var esfera5 = esfera1.clone();
  esfera5.material = new THREE.MeshStandardMaterial({ color: 0xffd700 });
  esfera5.position.set(2.5, 15, 2.4);
  //arbolGrupo.add(esfera5);

  var esfera6 = esfera1.clone();
  esfera6.material = new THREE.MeshStandardMaterial({ color: 0x4191e1 });
  esfera6.position.set(4, 11, 2.4);
  //arbolGrupo.add(esfera6);

  // Posición interna del árbol
  arbolGrupo.position.set(-12, 0, -10);

  //  GRUPO FINAL
  const arbolFinal = new THREE.Group();
  arbolFinal.add(nivel1, nivel2, nivel3,tronco, estrella,esfera1, esfera2, esfera3,esfera4,esfera5,esfera6,arbolGrupo);
  arbolFinal.position.set(x, y, z);

  return arbolFinal;
}