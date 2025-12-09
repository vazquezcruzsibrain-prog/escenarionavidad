import * as THREE from "../js/three.module.js";

export default function muñecoNieve({ x, y, z }) {

  //  MUÑECO DE NIEVE
  var nieveGrupo = new THREE.Group();

  //  MATERIALES
  var blanco  = new THREE.MeshStandardMaterial({ color: 0xffffff });
  var negro   = new THREE.MeshStandardMaterial({ color: 0x000000 });
  var naranja = new THREE.MeshStandardMaterial({ color: 0xff8c00 });
  var rojo    = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var verde   = new THREE.MeshStandardMaterial({ color: 0x0a8f20 });

  //  Cuerpo
  var base = new THREE.Mesh(new THREE.SphereGeometry(4, 20, 20), blanco);
  base.position.y = 4;
  //nieveGrupo.add(base);

  var medio = new THREE.Mesh(new THREE.SphereGeometry(3, 20, 20), blanco);
  medio.position.y = 8;
  //nieveGrupo.add(medio);

  var cabeza = new THREE.Mesh(new THREE.SphereGeometry(2, 20, 20), blanco);
  cabeza.position.y = 11;
  //nieveGrupo.add(cabeza);

  //  Ojos
  var ojo1 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), negro);
  ojo1.position.set(-0.5, 11.5, 1.7);
  //nieveGrupo.add(ojo1);

  var ojo2 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), negro);
  ojo2.position.set(0.5, 11.5, 1.7);
  //nieveGrupo.add(ojo2);

  //  Nariz 
  var nariz = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 10), naranja);
  nariz.rotation.x = 1.57;
  nariz.position.set(0, 11.1, 2);
  //nieveGrupo.add(nariz);

  //  Boca 
  var boca1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), negro);
  boca1.position.set(-0.6, 10.7, 1.7);
  //nieveGrupo.add(boca1);

  var boca2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), negro);
  boca2.position.set(0, 10.5, 1.8);
  //nieveGrupo.add(boca2);

  var boca3 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), negro);
  boca3.position.set(0.6, 10.7, 1.7);
  //nieveGrupo.add(boca3);

  //  Bufanda
  var bufanda = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.8, 7, 30), rojo);
  bufanda.rotation.x = 1.57;
  bufanda.position.y = 9.3;
  //nieveGrupo.add(bufanda);

  var bufandaCaida = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3, 0.3), rojo);
  bufandaCaida.position.set(1.3, 8, 3.3);
  //nieveGrupo.add(bufandaCaida);

  //  Gorro 
  var ala = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.4, 20), negro);
  ala.position.y = 12.2;
  //nieveGrupo.add(ala);

  var copa = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.2, 20), negro);
  copa.position.y = 13.5;
  //nieveGrupo.add(copa);

  var copa2 = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.3, 11), rojo);
  copa2.position.y = 12.7;
  //nieveGrupo.add(copa2);

  

  // Posición interna
  nieveGrupo.position.set(-10, 0, -5);

  //  GRUPO FINAL
  var muñecoFinal = new THREE.Group();
  muñecoFinal.add(base, medio, cabeza,ojo1, ojo2,nariz,boca1, boca2, boca3,bufanda, bufandaCaida,ala, copa,
    copa2,nieveGrupo
  );

  muñecoFinal.position.set(x, y, z);

  return muñecoFinal;
}