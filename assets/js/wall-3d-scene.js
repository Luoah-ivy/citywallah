/**
 * 中华门瓮城 · 3D 示意场景
 * 程序化建模（非测绘级复原）：城台、拱券门洞、三道内瓮城、城楼、城墙垛口、藏兵洞、护城河。
 * 拖拽旋转 / 滚轮缩放 / 点击热点查看说明。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

(function () {
  const stage = document.getElementById('wall3d-stage');
  if (!stage || typeof THREE === 'undefined') return;

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // ---------- 基础场景 ----------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 200);
  camera.position.set(14, 10, -18);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);

  // ---------- 灯光 ----------
  scene.add(new THREE.HemisphereLight(0xbfd4e6, 0x6b6258, 0.75));
  scene.add(new THREE.AmbientLight(0xffffff, 0.28));

  const sun = new THREE.DirectionalLight(0xffffff, 1.15);
  sun.position.set(12, 20, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -25;
  sun.shadow.camera.right = 25;
  sun.shadow.camera.top = 25;
  sun.shadow.camera.bottom = -25;
  scene.add(sun);

  // ---------- 材质 ----------
  const matStone = new THREE.MeshStandardMaterial({ color: 0x6f6a60, roughness: 0.95 });
  const matWall  = new THREE.MeshStandardMaterial({ color: 0x8d8678, roughness: 0.9 });
  const matRoof  = new THREE.MeshStandardMaterial({ color: 0x463d35, roughness: 0.85 });
  const matWood  = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.8 });
  const matDark  = new THREE.MeshStandardMaterial({ color: 0x35322e, roughness: 1 });
  const matWater = new THREE.MeshStandardMaterial({ color: 0x4f7f96, roughness: 0.4, metalness: 0.1 });

  const group = new THREE.Group();
  scene.add(group);

  function box(w, h, d, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    (parent || group).add(m);
    return m;
  }

  // ---------- 地面 ----------
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(34, 48),
    new THREE.MeshStandardMaterial({ color: isDark ? 0x2b2f31 : 0xc9cfc4, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- 护城河（城门前水面） ----------
  const water = new THREE.Mesh(new THREE.PlaneGeometry(34, 9), matWater);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.02, -13);
  water.receiveShadow = true;
  group.add(water);

  // ---------- 主城台 ----------
  box(12, 6, 12, matStone, 0, 3, 0);            // 城台主体
  box(11, 0.5, 11, matWall, 0, 6.25, 0);         // 台面

  // 中央拱券门洞（深色门洞 + 半圆拱顶）
  box(2.6, 3.4, 0.4, matDark, 0, 1.7, -6.05);
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.4, 24, 1, false, 0, Math.PI), matDark);
  arch.rotation.z = Math.PI / 2;
  arch.rotation.y = Math.PI;
  arch.position.set(0, 3.4, -6.05);
  group.add(arch);

  // 藏兵洞：城台左右侧壁阵列
  for (let side = -1; side <= 1; side += 2) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        box(0.3, 1.0, 1.1, matDark, side * 6.02, 1.2 + r * 1.6, -3 + c * 3);
      }
    }
  }

  // ---------- 城楼（两层） ----------
  // 一层房身
  box(6, 2.2, 4, matWood, 0, 7.4, 0);
  // 一层廊柱
  [[-2.6, -1.6], [2.6, -1.6], [-2.6, 1.6], [2.6, 1.6]].forEach(function (p) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.2, 12), matWood);
    col.position.set(p[0], 7.4, p[1]);
    col.castShadow = true;
    group.add(col);
  });
  // 一层屋顶（四坡）
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.7, 4), matRoof);
  roof1.rotation.y = Math.PI / 4;
  roof1.position.set(0, 9.0, 0);
  roof1.castShadow = true;
  group.add(roof1);
  // 二层房身
  box(3.6, 1.6, 2.6, matWood, 0, 9.8, 0);
  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.4, 4), matRoof);
  roof2.rotation.y = Math.PI / 4;
  roof2.position.set(0, 11.0, 0);
  roof2.castShadow = true;
  group.add(roof2);

  // ---------- 两侧城墙 + 垛口 ----------
  function wallRun(cx) {
    box(20, 4, 1.5, matWall, cx, 2, -5);
    for (let i = -9; i <= 9; i += 1.2) {
      box(0.6, 0.7, 1.5, matWall, cx + i, 4.35, -5);
    }
  }
  wallRun(-17);
  wallRun(17);

  // ---------- 三道内瓮城（目字形） ----------
  // 两侧纵墙
  box(1, 3, 13, matWall, -5.5, 1.5, 5.5);
  box(1, 3, 13, matWall, 5.5, 1.5, 5.5);
  // 三道横墙
  box(12, 3, 1, matWall, 0, 1.5, 3.5);
  box(12, 3, 1, matWall, 0, 1.5, 7.5);
  box(12, 3, 1, matWall, 0, 1.5, 11.5);

  // ---------- 热点标注 ----------
  const spots = [
    { key: 'tai', pos: [0, 7.4, 0], title: '主城台', desc: '两层结构城台，一层正中为主城门道，两侧设藏兵洞；二层为城楼下部基座，居高临下控制城门通道。' },
    { key: 'weng', pos: [0, 1.4, 6], title: '内瓮城院落', desc: '三道内瓮城围合出的纵深空间，俯视呈“目”字形；敌军一旦深入，闸门落下便被困于瓮城之中。' },
    { key: 'madao', pos: [5.6, 2.4, 3], title: '登城马道', desc: '城砖砌筑的斜坡登城通道，可运送军需物资，也可供守军策马直登城头，是城台与城头之间的快速通道。' }
  ];

  const spotTitle = document.getElementById('w3d-spot-title');
  const spotDesc = document.getElementById('w3d-spot-desc');
  const spotSprites = [];

  spots.forEach(function (s) {
    const mat = new THREE.SpriteMaterial({ color: 0x5e8fae, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.position.set(s.pos[0], s.pos[1], s.pos[2]);
    sp.scale.set(0.7, 0.7, 1);
    sp.userData = s;
    group.add(sp);
    spotSprites.push(sp);
  });

  function selectSpot(sp) {
    spotSprites.forEach(function (x) { x.material.color.set(0x5e8fae); });
    sp.material.color.set(0xe08a3c);
    if (spotTitle) spotTitle.textContent = sp.userData.title;
    if (spotDesc) spotDesc.textContent = sp.userData.desc;
  }

  // ---------- 控制器 ----------
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 3, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 8;
  controls.maxDistance = 45;
  controls.maxPolarAngle = Math.PI * 0.48;

  // ---------- 点击热点 ----------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downXY = null;

  renderer.domElement.addEventListener('pointerdown', function (e) {
    downXY = [e.clientX, e.clientY];
  });
  renderer.domElement.addEventListener('pointerup', function (e) {
    if (!downXY) return;
    const moved = Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]);
    downXY = null;
    if (moved > 6) return; // 拖拽不触发点击
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(spotSprites);
    if (hits.length) selectSpot(hits[0].object);
  });

  // ---------- 自适应 ----------
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  // ---------- 渲染循环 ----------
  function tick() {
    requestAnimationFrame(tick);
    controls.update();
    renderer.render(scene, camera);
  }
  tick();
})();
