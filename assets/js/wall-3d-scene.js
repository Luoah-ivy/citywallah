/**
 * 中华门瓮城 · 3D 示意场景（打磨版）
 * 程序化建模（非测绘级复原）：分层收分城台、拱券门洞、藏兵洞、柱廊两层城楼、
 * 规整垛口城墙、三道内瓮城、护城河；砖/石/木/瓦纹理由 Canvas 生成。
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
  camera.position.set(15, 12, -30);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene.fog = new THREE.Fog(isDark ? 0x222b31 : 0xdfe9ec, 30, 80);

  // ---------- 程序化纹理 ----------
  function shade(hex, amt) {
    const n = parseInt(hex.toString(16).padStart(6, '0'), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, r + amt * 44));
    g = Math.max(0, Math.min(255, g + amt * 44));
    b = Math.max(0, Math.min(255, b + amt * 44));
    return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
  }

  function brickCanvas(base, mortar, bw, bh, jitter) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = mortar;
    x.fillRect(0, 0, 256, 256);
    const rows = Math.ceil(256 / bh);
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) ? bw / 2 : 0;
      for (let col = -1; col * bw < 256 + bw; col++) {
        const bx = col * bw + off, by = r * bh;
        x.fillStyle = shade(base, (Math.random() - 0.5) * jitter);
        x.fillRect(bx + 1.5, by + 1.5, bw - 3, bh - 3);
      }
    }
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.07) + ')';
      x.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
    }
    return c;
  }

  function woodCanvas() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#8a5c40';
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) {
      const xx = Math.random() * 256;
      x.strokeStyle = 'rgba(' + (Math.random() > 0.5 ? '40,22,14' : '120,80,55') + ',' + (0.25 + Math.random() * 0.3) + ')';
      x.lineWidth = 1 + Math.random() * 2;
      x.beginPath();
      x.moveTo(xx, 0);
      x.bezierCurveTo(xx + 8, 80, xx - 8, 170, xx, 256);
      x.stroke();
    }
    return c;
  }

  function tileCanvas() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#50575e';
    x.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 18) {
      x.fillStyle = 'rgba(20,24,28,0.55)';
      x.fillRect(0, y, 256, 4);
      x.fillStyle = 'rgba(150,160,168,0.18)';
      x.fillRect(0, y + 4, 256, 3);
    }
    for (let i = 0; i < 900; i++) {
      x.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.06) + ')';
      x.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
    }
    return c;
  }

  function toTex(canvas, rx, ry) {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }

  const brickTex = toTex(brickCanvas(0x8a8172, '#595348', 30, 15, 0.6), 3, 3);
  const stoneTex = toTex(brickCanvas(0x9a948a, '#6b655c', 62, 30, 0.45), 2, 2);
  const woodTex = toTex(woodCanvas(), 2, 2);
  const tileTex = toTex(tileCanvas(), 3, 2);
  const paveTex = toTex(brickCanvas(0x837b6c, '#514c42', 26, 26, 0.55), 4, 4);

  // ---------- 材质 ----------
  const matStone = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.95 });
  const matBrick = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.92 });
  const matPave = new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.95 });
  const matWood = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78 });
  const matRoof = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.85 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x24211d, roughness: 1 });
  const matWater = new THREE.MeshStandardMaterial({ color: 0x4d7e97, roughness: 0.32, metalness: 0.12 });
  const matTrim = new THREE.MeshStandardMaterial({ color: 0x5d3a28, roughness: 0.8 });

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

  // ---------- 灯光 ----------
  scene.add(new THREE.HemisphereLight(0xcfe0ee, 0x6b6258, 0.7));
  scene.add(new THREE.AmbientLight(0xffffff, 0.26));

  const sun = new THREE.DirectionalLight(0xfff3e0, 1.35);
  sun.position.set(14, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -26;
  sun.shadow.camera.right = 26;
  sun.shadow.camera.top = 26;
  sun.shadow.camera.bottom = -26;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xbcd4e8, 0.35);
  fill.position.set(-12, 10, -14);
  scene.add(fill);

  // ---------- 地面 ----------
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(32, 56),
    new THREE.MeshStandardMaterial({ color: isDark ? 0x2b2f31 : 0xb9c4ac, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- 护城河 ----------
  const water = new THREE.Mesh(new THREE.PlaneGeometry(34, 9), matWater);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.03, -13.5);
  water.receiveShadow = true;
  group.add(water);
  // 驳岸石条
  box(34, 0.5, 0.8, matStone, 0, 0.25, -9.0);

  // ---------- 主城台（分层收分） ----------
  box(13.2, 1.2, 13.2, matStone, 0, 0.6, 0);          // 下基座
  box(12.6, 1.6, 12.6, matStone, 0, 2.0, 0);          // 上基座
  box(12.0, 3.6, 12.0, matBrick, 0, 4.6, 0);          // 砖身
  box(12.15, 0.32, 12.15, matStone, 0, 3.0, 0);        // 腰线石条
  box(11.6, 0.35, 11.6, matPave, 0, 6.575, 0);        // 台面铺砖
  // 台面压顶石沿
  box(12.0, 0.28, 0.5, matStone, 0, 6.6, -5.75);
  box(12.0, 0.28, 0.5, matStone, 0, 6.6, 5.75);
  box(0.5, 0.28, 12.0, matStone, -5.75, 6.6, 0);
  box(0.5, 0.28, 12.0, matStone, 5.75, 6.6, 0);

  // ---------- 拱券门洞（正面 -z） ----------
  function archShape(w, rectH, r) {
    const s = new THREE.Shape();
    s.moveTo(-w, 0);
    s.lineTo(-w, rectH);
    s.absarc(0, rectH, r, Math.PI, 0, true);
    s.lineTo(w, 0);
    s.lineTo(-w, 0);
    return s;
  }
  // 门洞内凹深腔
  box(2.7, 3.6, 1.4, matDark, 0, 1.8, -5.4);
  // 券脸石框（半环 + 两侧直石）
  const archRing = new THREE.Mesh(new THREE.RingGeometry(1.32, 1.72, 28, 1, 0, Math.PI), matStone);
  archRing.position.set(0, 2.55, -6.02);
  group.add(archRing);
  box(0.4, 2.55, 0.35, matStone, -1.52, 1.275, -6.02);
  box(0.4, 2.55, 0.35, matStone, 1.52, 1.275, -6.02);
  // 门洞深色拱面
  const archDoor = new THREE.Mesh(new THREE.ShapeGeometry(archShape(1.3, 2.55, 1.3)), matDark);
  archDoor.position.set(0, 0, -6.04);
  group.add(archDoor);

  // ---------- 藏兵洞（左右侧壁，上下两层拱龛） ----------
  for (let side = -1; side <= 1; side += 2) {
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const z = -3 + c * 3.2;
        const y = 1.9 + r * 1.9;
        box(0.3, 1.1, 1.2, matDark, side * 6.02, y, z);
        box(0.34, 0.25, 1.3, matStone, side * 6.0, y + 0.62, z);
      }
    }
  }

  // ---------- 城楼（单层重檐砖身城楼，依中华门实景形制） ----------
  // 楼身石台基
  box(7.4, 0.4, 5.0, matStone, 0, 6.95, 0);
  // 砖楼身
  box(6.6, 2.8, 4.2, matBrick, 0, 8.55, 0);
  // 楼身小方窗（上下两排）
  [8.1, 9.2].forEach(wy => {
    [-2.1, 0, 2.1].forEach(wx => box(0.7, 0.8, 0.1, matDark, wx, wy, -2.12));
    [-2.1, 0, 2.1].forEach(wx => box(0.7, 0.8, 0.1, matDark, wx, wy, 2.12));
    [-1.2, 1.2].forEach(wz => {
      box(0.1, 0.8, 0.7, matDark, -3.32, wy, wz);
      box(0.1, 0.8, 0.7, matDark, 3.32, wy, wz);
    });
  });
  // 檐柱一圈
  const eaveColGeo = new THREE.CylinderGeometry(0.15, 0.15, 2.6, 10);
  [-2.6, -0.9, 0.9, 2.6].forEach(cx => {
    [-1.95, 1.95].forEach(cz => {
      const col = new THREE.Mesh(eaveColGeo, matTrim);
      col.position.set(cx, 8.7, cz);
      col.castShadow = true;
      group.add(col);
    });
  });
  // 额枋
  box(7.0, 0.28, 0.3, matTrim, 0, 9.85, -1.95);
  box(7.0, 0.28, 0.3, matTrim, 0, 9.85, 1.95);
  // 挑檐板
  box(8.2, 0.22, 5.6, matTrim, 0, 10.05, 0);
  // 青灰瓦四坡顶
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.1, 4), matRoof);
  roof.rotation.y = Math.PI / 4;
  roof.position.set(0, 11.25, 0);
  roof.castShadow = true;
  group.add(roof);
  // 正脊
  box(3.4, 0.18, 0.26, matRoof, 0, 12.3, 0);

  // ---------- 两侧城墙（加高加厚、多段折线蜿蜒）+ 规整垛口 ----------
  function makeWallRun(x0, z0, x1, z1) {
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const ang = Math.atan2(dz, dx);
    // 墙身（高 5.8、厚 2.5）
    const wall = box(len, 5.8, 2.5, matBrick, cx, 2.9, cz);
    wall.rotation.y = -ang;
    // 墙顶步道
    const walk = box(len, 0.3, 2.0, matPave, cx, 5.95, cz);
    walk.rotation.y = -ang;
    // 女墙（步道两侧薄墙）
    const parap1 = box(len, 0.55, 0.18, matBrick, cx, 6.18, cz - 0.82);
    parap1.rotation.y = -ang;
    const parap2 = box(len, 0.55, 0.18, matBrick, cx, 6.18, cz + 0.82);
    parap2.rotation.y = -ang;
    // 垛口沿段等距排列
    const n = Math.max(1, Math.floor(len / 1.15));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const px = x0 + dx * t, pz = z0 + dz * t;
      const mer = box(0.7, 0.95, 2.5, matBrick, px, 6.45, pz);
      mer.rotation.y = -ang;
    }
  }
  // 右侧：三段折线蜿蜒向东（南侧留给马道坡道）
  makeWallRun(6, -1.5, 14, -1.5);
  makeWallRun(14, -1.5, 21, 1.8);
  makeWallRun(21, 1.8, 27, -0.5);
  // 左侧：对称三段
  makeWallRun(-6, -1.5, -14, -1.5);
  makeWallRun(-14, -1.5, -21, 1.8);
  makeWallRun(-21, 1.8, -27, -0.5);

  // ---------- 三道内瓮城（目字形） ----------
  function makeWallZ(x, z0, z1) {
    const len = z1 - z0, cz = (z0 + z1) / 2;
    box(1.0, 3.6, len, matBrick, x, 1.8, cz);
    box(0.8, 0.25, len, matPave, x, 3.7, cz);
  }
  function makeWallCross(z, x0, x1) {
    const len = x1 - x0, cx = (x0 + x1) / 2;
    box(len, 3.6, 1.0, matBrick, cx, 1.8, z);
    box(len, 0.25, 0.8, matPave, cx, 3.7, z);
  }
  makeWallZ(-5.5, 1, 12);
  makeWallZ(5.5, 1, 12);
  makeWallCross(3.5, -5.5, 5.5);
  makeWallCross(7.5, -5.5, 5.5);
  makeWallCross(11.5, -5.5, 5.5);
  // 瓮城院落铺砖
  box(11.0, 0.12, 11.0, matPave, 0, 0.06, 6.5);

  // ---------- 登城马道（贴城台东侧外壁的斜坡道 + 外侧女墙，不穿入砖身） ----------
  const ramp = new THREE.Group();
  const rampRun = 7.0, rampRise = 6.6, rampLen = Math.hypot(rampRun, rampRise);
  const rampAng = Math.atan2(rampRise, rampRun);
  const rampBoard = box(2.2, 0.3, rampLen, matPave, 0, 0, 0, ramp);
  rampBoard.rotation.x = -rampAng;
  const rampOuter = box(0.18, 0.8, rampLen, matBrick, 1.1, 0.4, 0, ramp);
  rampOuter.rotation.x = -rampAng;
  ramp.position.set(7.1, 3.45, 1.7);
  group.add(ramp);

  // ---------- 热点标注 ----------
  const spots = [
    { key: 'tai', pos: [0, 7.0, 0], title: '主城台', desc: '分层收分的条石基座上承砖身城台，正中为主城门道，两侧壁设上下两层藏兵洞；台面为城楼基座，居高临下控制城门通道。' },
    { key: 'weng', pos: [0, 1.6, 6.5], title: '内瓮城院落', desc: '三道内瓮城围合出的纵深空间，俯视呈“目”字形；敌军一旦深入，闸门落下便被困于瓮城之中，是明代首创的内瓮城形制。' },
    { key: 'madao', pos: [7.1, 3.6, 1.7], title: '登城马道', desc: '城砖砌筑的斜坡登城通道，可运送军需物资，也可供守军策马直登城头，是城台与城头之间的快速通道。' }
  ];

  const spotTitle = document.getElementById('w3d-spot-title');
  const spotDesc = document.getElementById('w3d-spot-desc');
  const spotSprites = [];
  const spotHits = [];
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });

  // 圆形定位标贴图：白边圆点 + 外圈光圈
  function makePinTexture(center) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 12, 64, 64, 58);
    g.addColorStop(0, 'rgba(255,255,255,0.28)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(64, 64, 31, 0, Math.PI * 2);
    x.fillStyle = '#ffffff'; x.fill();
    x.beginPath(); x.arc(64, 64, 22, 0, Math.PI * 2);
    x.fillStyle = center; x.fill();
    x.beginPath(); x.arc(58, 58, 7, 0, Math.PI * 2);
    x.fillStyle = 'rgba(255,255,255,0.85)'; x.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const pinTexBlue = makePinTexture('#4f7fa6');
  const pinTexOrange = makePinTexture('#e08a3c');

  spots.forEach(function (s) {
    const mat = new THREE.SpriteMaterial({ map: pinTexBlue, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.position.set(s.pos[0], s.pos[1], s.pos[2]);
    sp.scale.set(0.68, 0.68, 1);
    sp.userData = s;
    group.add(sp);
    spotSprites.push(sp);

    // 不可见 Mesh 命中盒，射线检测比 Sprite 更稳
    const hit = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), hitMat);
    hit.position.set(s.pos[0], s.pos[1], s.pos[2]);
    hit.userData = s;
    group.add(hit);
    spotHits.push(hit);
  });

  function selectSpot(obj) {
    const key = obj.userData.key;
    spotSprites.forEach(function (x, i) {
      x.material.map = (spotHits[i].userData.key === key) ? pinTexOrange : pinTexBlue;
      x.material.needsUpdate = true;
    });
    if (spotTitle) spotTitle.textContent = obj.userData.title;
    if (spotDesc) spotDesc.textContent = obj.userData.desc;
  }

  // ---------- 控制器 ----------
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 4.5, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 9;
  controls.maxDistance = 48;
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
    if (moved > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(spotHits);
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
