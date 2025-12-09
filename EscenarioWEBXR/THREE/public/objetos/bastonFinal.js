import * as THREE from "../js/three.module.js";

export default function baston({x, y, z}) {

  //  BASTÓN 
  var bastonGrupo = new THREE.Group();

  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });

  // 
  var seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), rojo);
  seg1.position.y = 1;
  //bastonGrupo.add(seg1);

  var seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), blanco);
  seg2.position.y = 3;
  //bastonGrupo.add(seg2);

  var seg3 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), rojo);
  seg3.position.y = 5;
  //bastonGrupo.add(seg3);

  var seg4 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), blanco);
  seg4.position.y = 7;
  //bastonGrupo.add(seg4);

  var seg5 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), rojo);
  seg5.position.y = 9;
  //bastonGrupo.add(seg5);

  var seg6 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2, 16), blanco);
  seg6.position.y = 11;
  //bastonGrupo.add(seg6);

  // 
  bastonGrupo.scale.set(0.8, 0.8, 0.8);
  bastonGrupo.position.set(0, 0, 0);

  const bastonFinal = new THREE.Group();
  bastonFinal.add(seg1, seg2, seg3, seg4, seg5, seg6,bastonGrupo);

  bastonFinal.position.set(x, y, z);

  return bastonFinal;
}
