import * as THREE from "../js/three.module.js";

export default function Gorro({x, y, z}) {

//  GORRO DE NAVIDAD (trasera derecha)
//
var gorroGrupo = new THREE.Group();
var cono = new THREE.Mesh(
  new THREE.ConeGeometry(2.5, 4, 32),
  new THREE.MeshStandardMaterial({ color: 0xd00000, metalness: 0.2, roughness: 0.6 })
);
cono.position.y = 2;
//gorroGrupo.add(cono);

var borde = new THREE.Mesh(
  new THREE.TorusGeometry(2.2, 0.3, 16, 32),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);
borde.rotation.x = Math.PI / 2;
borde.position.y = 0.3;
//gorroGrupo.add(borde);

var pompon = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);
pompon.position.set(0.2, 4.2, 0);
//gorroGrupo.add(pompon);

gorroGrupo.position.set(20, 0, -20);
//scena.add(gorroGrupo);

const GorroFin = new THREE.Group();
  GorroFin.add(cono, borde, pompon, gorroGrupo);
  GorroFin.position.set(x, y, z);

  return GorroFin;
}