import * as THREE from "../js/three.module.js";

export default function elfoNavideno({ x, y, z }) {

  // 🎄 GRUPO PRINCIPAL
  const elfoGrupo = new THREE.Group();

  // 🎨 MATERIALES
  const verde = new THREE.MeshStandardMaterial({ color: 0x00aa44 });
  const rojo = new THREE.MeshStandardMaterial({ color: 0xcc0000 });
  const piel = new THREE.MeshStandardMaterial({ color: 0xffcc99 });
  const blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const negro = new THREE.MeshStandardMaterial({ color: 0x000000 });

  // 🧍 CUERPO
  const cuerpo = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2.5, 6, 16),
    verde
  );
  cuerpo.position.y = 5;

  // 🧑 CABEZA
  const cabeza = new THREE.Mesh(
    new THREE.SphereGeometry(2, 20, 20),
    piel
  );
  cabeza.position.y = 9;

  // 👀 OJOS BLANCOS
  const ojoBlanco1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 12, 12),
    blanco
  );
  ojoBlanco1.position.set(-0.7, 9.3, 1.7);

  const ojoBlanco2 = ojoBlanco1.clone();
  ojoBlanco2.position.x = 0.7;

  // 👁 PUPILAS
  const pupila1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 12),
    negro
  );
  pupila1.position.set(-0.7, 9.3, 2);

  const pupila2 = pupila1.clone();
  pupila2.position.x = 0.7;

  // 👃 NARIZ
  const nariz = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 12, 12),
    rojo
  );
  nariz.position.set(0, 9, 2.2);

  // 😀 BOCA (sonrisa)
  const boca = new THREE.Mesh(
    new THREE.TorusGeometry(0.6, 0.15, 8, 16, Math.PI),
    negro
  );
  boca.rotation.x = Math.PI / 2;
  boca.position.set(0, 8.3, 2.1);

  // 🎩 GORRO
  const gorro = new THREE.Mesh(
    new THREE.ConeGeometry(2.2, 4, 16),
    rojo
  );
  gorro.position.y = 12;

  const pompon = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 12, 12),
    blanco
  );
  pompon.position.set(0, 14, 0);

  // 💪 BRAZOS
  const brazo1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 4, 12),
    rojo
  );
  brazo1.rotation.z = 1;
  brazo1.position.set(-2.5, 6, 0);

  const brazo2 = brazo1.clone();
  brazo2.rotation.z = -1;
  brazo2.position.x = 2.5;

  // 🦵 PIERNAS
  const pierna1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 4, 12),
    verde
  );
  pierna1.position.set(-1, 2, 0);

  const pierna2 = pierna1.clone();
  pierna2.position.x = 1;

  // 👞 ZAPATOS
  const zapato1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.8, 3),
    negro
  );
  zapato1.position.set(-1, 0.2, 1);

  const zapato2 = zapato1.clone();
  zapato2.position.x = 1;

  // ✅ GRUPO FINAL
  const elfoFinal = new THREE.Group();
  elfoFinal.add( cuerpo, cabeza, ojoBlanco1,ojoBlanco2,pupila1,pupila2,nariz,boca,gorro,pompon, brazo1,brazo2,pierna1,pierna2,zapato1, zapato2, elfoGrupo);

  elfoFinal.position.set(x, y, z);
  elfoFinal.scale.set(1, 1, 1);

  return elfoFinal;
}
