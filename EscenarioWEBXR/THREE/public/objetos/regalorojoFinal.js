import * as THREE from "../js/three.module.js";

export default function regaloRojo({ x, y, z }) {

  //  REGALO ROJO
  var regaloGrupo = new THREE.Group();

  // Materiales
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.1, roughness: 0.6 });
  var dorado = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.7 });

  //  Caja
  var caja = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 4),
    rojo
  );
  caja.position.y = 1.5;
  //regaloGrupo.add(caja);

  //  Cintas
  var cinta1 = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.2, 0.6),
    dorado
  );
  cinta1.position.y = 3;
  //regaloGrupo.add(cinta1);

  var cinta2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.2, 4.2),
    dorado
  );
  cinta2.position.y = 3;
  //regaloGrupo.add(cinta2);

  //  Moño
  var mono1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.6, 0.15, 8, 16),
    dorado
  );
  mono1.rotation.z = Math.PI / 2;
  mono1.position.set(0, 3.3, 0);
  //regaloGrupo.add(mono1);

  var mono2 = mono1.clone();
  mono2.rotation.z = 0;
  //regaloGrupo.add(mono2);

  // Posición interna
  regaloGrupo.position.set(0, 0, 0);

  //  GRUPO FINAL
  const regalorojoFinal = new THREE.Group();
  regalorojoFinal.add(caja,cinta1,cinta2,mono1,mono2, regaloGrupo);

  regalorojoFinal.position.set(x, y, z);

  return regalorojoFinal;
}
