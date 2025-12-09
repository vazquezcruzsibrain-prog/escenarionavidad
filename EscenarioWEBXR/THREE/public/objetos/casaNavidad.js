import * as THREE from "../js/three.module.js";

export default function casaNavidad({x, y, z}) {

  //  CASA NAVIDEÑA
  var casaGrupo = new THREE.Group();

  // Materiales
  var paredMat = new THREE.MeshStandardMaterial({ color: 0xc0392b });
  var techoMat = new THREE.MeshStandardMaterial({ color: 0x8b0000, metalness: 0.2 });
  var nieveMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
  var ventanaMat = new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffd700, emissiveIntensity: 1 });
  var puertaMat = new THREE.MeshStandardMaterial({ color: 0x3e2723 });
  var verdeMat = new THREE.MeshStandardMaterial({ color: 0x0b6623 });
  var rojoMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var luzAmarilla = new THREE.MeshStandardMaterial({ color: 0xf1c40f });
  var luzRoja = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var luzVerde = new THREE.MeshStandardMaterial({ color: 0x00ff00 });

  // Paredes
  var cuerpo = new THREE.Mesh(new THREE.BoxGeometry(12, 8, 10), paredMat);
  cuerpo.position.set(0, 4, 0);
  //casaGrupo.add(cuerpo);

  // Techo
  var techo = new THREE.Mesh(new THREE.ConeGeometry(9, 5, 4), techoMat);
  techo.rotation.y = 0.78;
  techo.position.set(0, 10, 0);
  //casaGrupo.add(techo);

 
  //casaGrupo.add(nieveTecho);

  // Chimenea
  var chimenea = new THREE.Mesh(new THREE.BoxGeometry(2, 4, 2), paredMat);
  chimenea.position.set(3, 11, -1);
  //casaGrupo.add(chimenea);

  var nieveChimenea = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.7, 2.3), nieveMat);
  nieveChimenea.position.set(3, 13, -1);
  //casaGrupo.add(nieveChimenea);

  // Puerta
  var puerta = new THREE.Mesh(new THREE.BoxGeometry(2.5, 4, 0.3), puertaMat);
  puerta.position.set(0, 2, 5.15);
  //casaGrupo.add(puerta);

  // Ventanas
  var ventana1 = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 0.3), ventanaMat);
  ventana1.position.set(-3.5, 5, 5.2);
  //casaGrupo.add(ventana1);

  var ventana2 = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 0.3), ventanaMat);
  ventana2.position.set(3.5, 5, 5.2);
  //casaGrupo.add(ventana2);

  // Corona de navidad
  var corona = new THREE.Mesh(new THREE.TorusGeometry(1, 0.25, 10, 16), verdeMat);
  corona.position.set(0, 3.2, 5.3);
  //casaGrupo.add(corona);

  // Lazos
  var lazo1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.2), rojoMat);
  lazo1.position.set(0.4, 2.7, 5.3);
  //casaGrupo.add(lazo1);

  var lazo2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.2), rojoMat);
  lazo2.position.set(-0.4, 2.7, 5.3);
  //casaGrupo.add(lazo2);

  // Luces navideñas
  var luz1 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), luzAmarilla);
  luz1.position.set(-4, 8.5, 5.1);

  var luz2 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), luzRoja);
  luz2.position.set(-2, 8.5, 5.1);

  var luz3 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), luzVerde);
  luz3.position.set(0, 8.5, 5.1);

  var luz4 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), luzRoja);
  luz4.position.set(2, 8.5, 5.1);

  var luz5 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), luzAmarilla);
  luz5.position.set(4, 8.5, 5.1);

  // Transformaciones del grupo interno
  casaGrupo.scale.set(1, 1, 1);
  casaGrupo.position.set(-20, 0, 20);
  casaGrupo.rotation.y = 0;

  // Grupo final (igual estilo que tu bastón)
  var casaFinal = new THREE.Group();
  casaFinal.add(cuerpo,techo,chimenea,nieveChimenea,puerta, ventana1, ventana2,corona,lazo1,lazo2,luz1, luz2,luz3,luz4,luz5,casaGrupo );

  casaFinal.position.set(x, y, z);

  return casaFinal;
}