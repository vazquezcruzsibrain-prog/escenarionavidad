import * as THREE from "../js/three.module.js";

export default function casaLujosa({ x, y, z }) { // 🏠 CASA LUJOSA CON CHIMENEA
//
var casaGrupo = new THREE.Group();

//  MATERIALES
var paredes = new THREE.MeshStandardMaterial({ color: 0xf5deb3 });
var techoMat = new THREE.MeshStandardMaterial({ color: 0x8b0000 });
var detalleMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
var cristal = new THREE.MeshStandardMaterial({ color: 0x87ceeb });
var puertaMat = new THREE.MeshStandardMaterial({ color: 0x5a2d0c });
var chimeneaMat = new THREE.MeshStandardMaterial({ color: 0x777777 });

//  CUERPO PRINCIPAL
var cuerpo = new THREE.Mesh(new THREE.BoxGeometry(26, 14, 18), paredes);
cuerpo.position.y = 7;
//casaGrupo.add(cuerpo);

//  SEGUNDO NIVEL
var segundo = new THREE.Mesh(new THREE.BoxGeometry(18, 8, 14), paredes);
segundo.position.y = 18;
//casaGrupo.add(segundo);

//  TECHO PRINCIPAL
var techo = new THREE.Mesh(new THREE.ConeGeometry(16, 7, 4), techoMat);
techo.position.y = 25;
techo.rotation.y = 0.78;
//casaGrupo.add(techo);

//  TECHO SEGUNDO NIVEL
var techo2 = new THREE.Mesh(new THREE.ConeGeometry(11, 5, 4), techoMat);
techo2.position.y = 31;
techo2.rotation.y = 0.78;
//casaGrupo.add(techo2);

//  PUERTA 
var puerta = new THREE.Mesh(new THREE.BoxGeometry(4, 7, 0.6), puertaMat);
puerta.position.set(0, 3.5, 9.3);
//casaGrupo.add(puerta);

//  VENTANAS 
var ventana1 = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 0.5), cristal);
ventana1.position.set(-8, 9, 9.3);
//casaGrupo.add(ventana1);

var ventana2 = ventana1.clone();
ventana2.position.set(8, 9, 9.3);
//casaGrupo.add(ventana2);

//  VENTANAS 
var ventana3 = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.5, 0.5), cristal);
ventana3.position.set(-5, 20, 7.3);
//casaGrupo.add(ventana3);

var ventana4 = ventana3.clone();
ventana4.position.set(5, 20, 7.3);
//casaGrupo.add(ventana4);

//  COLUMNAS 
var columna1 = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 9, 16), detalleMat);
columna1.position.set(-6, 4.5, 9.7);
//casaGrupo.add(columna1);

var columna2 = columna1.clone();
columna2.position.set(6, 4.5, 9.7);
//casaGrupo.add(columna2);

//  CHIMENEA
var baseChimenea = new THREE.Mesh(new THREE.BoxGeometry(4, 7, 4), chimeneaMat);
baseChimenea.position.set(-10, 26, 0);
//casaGrupo.add(baseChimenea);

var bocaChimenea = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.5, 3.5), chimeneaMat);
bocaChimenea.position.set(-10, 30.8, 0);
//casaGrupo.add(bocaChimenea);

//  POSICIÓN BASE
casaGrupo.position.set(-20, 0, 20);
//scene.add(casaGrupo);

//  GRUPO FINAL
const casaFinal = new THREE.Group();
casaFinal.add(cuerpo, segundo,techo, techo2,puerta,ventana1, ventana2, ventana3, ventana4,columna1, columna2,baseChimenea, bocaChimenea,casaGrupo);

casaFinal.position.set(x, y, z);

return casaFinal;
}
