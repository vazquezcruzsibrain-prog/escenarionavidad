import * as THREE from "../js/three.module.js";

export default function regaloNavidad({x, y, z}) {

  //  GRUPO BASE
  var regaloGrupo = new THREE.Group();

  //  MATERIALES
  var azul = new THREE.MeshStandardMaterial({ color: 0x1e90ff });
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var dorado = new THREE.MeshStandardMaterial({ color: 0xffd700 });

  // CAJA
  var caja = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 4),
    azul
  );
  caja.position.y = 1.5;
  //regaloGrupo.add(caja);

  // CINTA 1
  var cinta1 = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.3, 0.6),
    dorado
  );
  cinta1.position.y = 3;
  //regaloGrupo.add(cinta1);

  //  CINTA 2
  var cinta2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.3, 4.2),
    dorado
  );
  cinta2.position.y = 3;
  //regaloGrupo.add(cinta2);

  //  MOÑO 1
  var mono1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.18, 10, 20),
    rojo
  );
  mono1.rotation.z = 1.57;
  mono1.position.set(0, 3.4, 0);
  //regaloGrupo.add(mono1);

  //  MOÑO 2
  var mono2 = mono1.clone();
  mono2.rotation.z = 0;
  //regaloGrupo.add(mono2);

  //  POSICIÓN INTERNA
  regaloGrupo.position.set(0, 0, 0);

  //  GRUPO FINAL EXPORTABLE
  const regaloFinal = new THREE.Group();
  regaloFinal.add( caja,cinta1,cinta2,mono1,mono2,regaloGrupo);

  regaloFinal.position.set(x, y, z);

  return regaloFinal;
}
