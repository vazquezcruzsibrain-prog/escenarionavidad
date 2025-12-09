import * as THREE from "../js/three.module.js";

export default function vallaMadera({x, y, z}) {

  //  VALLA DE MADERA
  var vallaGrupo = new THREE.Group();

  var madera = new THREE.MeshStandardMaterial({ color: 0x8b4513 });

  //  Postes verticales
  var poste1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 8, 1),
    madera
  );
  poste1.position.set(0, 4, 0);
  //vallaGrupo.add(poste1);

  var poste2 = poste1.clone();
  poste2.position.set(12, 4, 0);
  //vallaGrupo.add(poste2);

  var poste3 = poste1.clone();
  poste3.position.set(24, 4, 0);
  //vallaGrupo.add(poste3);

  //  Tablas horizontales
  var tabla1 = new THREE.Mesh(
    new THREE.BoxGeometry(26, 1, 0.8),
    madera
  );
  tabla1.position.set(12, 6, 0);
  //vallaGrupo.add(tabla1);

  var tabla2 = tabla1.clone();
  tabla2.position.set(12, 3, 0);
  //vallaGrupo.add(tabla2);

  //  Nieve encima 
  var nieve = new THREE.MeshStandardMaterial({ color: 0xffffff });

  var nieveTabla = new THREE.Mesh(
    new THREE.BoxGeometry(26, 0.6, 1),
    nieve
  );
  nieveTabla.position.set(12, 7, 0);
  //vallaGrupo.add(nieveTabla);

  // Posición interna
  vallaGrupo.position.set(-15, 0, -10);

  //  GRUPO FINAL
  const vallaFinal = new THREE.Group();
  vallaFinal.add(poste1, poste2, poste3,tabla1, tabla2,nieveTabla,vallaGrupo);
  vallaFinal.position.set(x, y, z);

  return vallaFinal;
}
