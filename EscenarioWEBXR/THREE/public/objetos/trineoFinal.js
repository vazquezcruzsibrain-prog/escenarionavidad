import * as THREE from "../js/three.module.js";

export default function trineoNavidad({x, y, z}) {

  // GRUPO BASE
  var trineoGrupo = new THREE.Group();

  // MATERIALES
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var cafe = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  var dorado = new THREE.MeshStandardMaterial({ color: 0xffd700 });

  //  BASE PRINCIPAL
  var base = new THREE.Mesh(
    new THREE.BoxGeometry(12, 1, 6),
    rojo
  );
  base.position.y = 3;
  //trineoGrupo.add(base);

  //  ASIENTO
  var asiento = new THREE.Mesh(
    new THREE.BoxGeometry(6, 1, 4),
    cafe
  );
  asiento.position.set(1, 4, 0);
  //trineoGrupo.add(asiento);

  // RESPALDO
  var respaldo = new THREE.Mesh(
    new THREE.BoxGeometry(1, 4, 4),
    cafe
  );
  respaldo.position.set(4, 6, 0);
  //trineoGrupo.add(respaldo);

  //  LATERAL IZQUIERDO
  var lateral1 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 3, 0.5),
    dorado
  );
  lateral1.position.set(0, 4.5, 3.25);
  //trineoGrupo.add(lateral1);

  //  LATERAL DERECHO
  var lateral2 = lateral1.clone();
  lateral2.position.z = -3.25;
  //trineoGrupo.add(lateral2);

  //  PATÍN IZQUIERDO
  var patin1 = new THREE.Mesh(
    new THREE.BoxGeometry(14, 0.4, 0.8),
    cafe
  );
  patin1.position.set(0, 1.2, 2.8);
  //trineoGrupo.add(patin1);

  //  PATÍN DERECHO
  var patin2 = patin1.clone();
  patin2.position.z = -2.8;
  //trineoGrupo.add(patin2);

  //  SOPORTE FRONTAL
  var soporte1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 2.5, 0.5),
    dorado
  );
  soporte1.position.set(-5, 2.5, 2.8);
  //trineoGrupo.add(soporte1);

  //  SOPORTE FRONTAL 2
  var soporte2 = soporte1.clone();
  soporte2.position.z = -2.8;
  //trineoGrupo.add(soporte2);

  //  CAJÓN TRASERO
  var cajon = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 4),
    rojo
  );
  cajon.position.set(-3.5, 5, 0);
  //trineoGrupo.add(cajon);

  // POSICIÓN INTERNA
  trineoGrupo.position.set(0, 0, 0);

  // 
  const trineoFinal = new THREE.Group();
  trineoFinal.add(base,asiento,respaldo,lateral1,lateral2, patin1, patin2,soporte1,soporte2,cajon,trineoGrupo);

  trineoFinal.position.set(x, y, z);

  return trineoFinal;
}
