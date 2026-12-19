/**
 * 中华门瓮城 · 3D 示意场景（CC0 建筑模块组装版）
 * 台基 / 门楼 / 宫墙 / 栏杆 / 铺地 / 台阶均使用 3dassets.dev 公有领域(CC0 1.0)模块，
 * 配合程序化地面、护城河、灯光与热点标注。非测绘级文物复原，用于课堂研究展示。
 * 拖拽旋转 / 滚轮缩放 / 点击热点查看说明。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

(function () {
  const stage = document.getElementById('wall3d-stage');
  if (!stage || typeof THREE === 'undefined') return;

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // ---------- 基础场景 ----------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 200);
  camera.position.set(16, 13, -30);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene.fog = new THREE.Fog(isDark ? 0x222b31 : 0xdfe9ec, 32, 85);

  // ---------- 程序化纹理（地面 / 驳岸 / 铺地） ----------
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
  function toTex(canvas, rx, ry) {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  const stoneTex = toTex(brickCanvas(0x9a948a, '#6b655c', 62, 30, 0.45), 2, 2);
  const paveTex = toTex(brickCanvas(0x837b6c, '#514c42', 26, 26, 0.55), 4, 4);
  const matStone = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.95 });
  const matPave = new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.95 });
  const matWater = new THREE.MeshStandardMaterial({ color: 0x4d7e97, roughness: 0.32, metalness: 0.12 });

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
  scene.add(new THREE.HemisphereLight(0xcfe0ee, 0x6b6258, 0.72));
  scene.add(new THREE.AmbientLight(0xffffff, 0.26));
  const sun = new THREE.DirectionalLight(0xfff3e0, 1.35);
  sun.position.set(14, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbcd4e8, 0.35);
  fill.position.set(-12, 10, -14);
  scene.add(fill);

  // ---------- 地面 ----------
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(34, 56),
    new THREE.MeshStandardMaterial({ color: isDark ? 0x2b2f31 : 0xb9c4ac, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- 护城河 ----------
  const water = new THREE.Mesh(new THREE.PlaneGeometry(36, 9), matWater);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.03, -14.5);
  water.receiveShadow = true;
  group.add(water);
  box(36, 0.5, 0.8, matStone, 0, 0.25, -10.0);

  // ---------- 模型加载 ----------
  const MODEL_BASE = '/citywallah/assets/models/';
  const gltfCache = {};
  const loader = new GLTFLoader();

  function prep(obj) {
    obj.traverse(function (o) {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return obj;
  }

  // 复用已加载的 GLTF 场景（无骨骼动画，直接克隆）
  function acquire(name, cb) {
    if (gltfCache[name]) {
      cb(prep(gltfCache[name].clone()));
      return;
    }
    loader.load(MODEL_BASE + name, function (gltf) {
      gltfCache[name] = gltf.scene;
      cb(prep(gltf.scene.clone()));
    }, undefined, function (err) {
      console.error('模型加载失败: ' + name, err);
    });
  }

  // 模块尺寸（米，来自模型包围盒）：
  // terrace   4.14 × 1.15 × 4.14  石台基
  // paving    4.00 × 0.16 × 4.00  石板铺地
  // wallStra  4.10 × 2.78 × 0.66  宫墙直段（沿 X）
  // balustrade4.26 × 1.04 × 0.26  石栏杆（沿 X）
  // steps     4.20 × 1.15 × 2.20  台阶（沿 Z 抬升）
  // gateTower 11.2 × 10.0 × 7.20  门楼

  // ---------- 城台基座：terrace 模块 3×3 两层 ----------
  const T = 4.14;
  const T_H = 1.15;
  [-2, 0, 2].forEach(function (gx) {
    [-2, 0, 2].forEach(function (gz) {
      acquire('terrace.glb', function (m) {
        m.position.set(gx * T, 0, gz * T);
        group.add(m);
      });
      acquire('terrace.glb', function (m) {
        m.position.set(gx * T, T_H, gz * T);
        group.add(m);
      });
    });
  });
  // 台基台面铺砖
  box(12.4, 0.18, 12.4, matPave, 0, T_H * 2 + 0.09, 0);

  // ---------- 门楼：Gate Tower 立于台基中央，正面朝南(-Z) ----------
  acquire('gate-tower.glb', function (gate) {
    gate.position.set(0, T_H * 2, 0);
    group.add(gate);
  });

  // ---------- 两侧外墙：wall-straight 规整直段 ----------
  function addWall(x, z, rotY) {
    acquire('wall-straight.glb', function (w) {
      w.position.set(x, 0, z);
      w.rotation.y = rotY;
      group.add(w);
    });
  }
  // 右侧四段（沿 X 向东）
  for (let i = 0; i < 4; i++) {
    addWall(6.21 + 4.1 * (i + 0.5), 0, 0);
    addWall(-(6.21 + 4.1 * (i + 0.5)), 0, 0);
  }

  // ---------- 后侧内瓮城院落：宫墙围合 + 石板铺地 ----------
  // 左右纵墙（沿 Z）
  for (let i = 0; i < 2; i++) {
    addWall(6.21, 3.1 + 4.1 * (i + 0.5), Math.PI / 2);
    addWall(-6.21, 3.1 + 4.1 * (i + 0.5), Math.PI / 2);
  }
  // 后横墙（沿 X）
  for (let i = 0; i < 3; i++) {
    addWall(-4.1 + 4.1 * i, 11.3, 0);
  }
  // 院落铺地 paving 3×3
  [-2, 0, 2].forEach(function (gx) {
    [-2, 0, 2].forEach(function (gz) {
      acquire('paving.glb', function (p) {
        p.position.set(gx * 4, 0.08, 3.1 + gz * 4);
        group.add(p);
      });
    });
  });

  // ---------- 登城马道：steps 两段 + 外侧栏杆（贴台基东侧外壁） ----------
  acquire('steps.glb', function (s1) {
    s1.position.set(8.0, 0, -1.0);
    group.add(s1);
  });
  acquire('steps.glb', function (s2) {
    s2.position.set(8.0, T_H, -1.0);
    group.add(s2);
  });
  acquire('balustrade.glb', function (b1) {
    b1.position.set(10.2, 0.5, -1.0);
    b1.rotation.y = Math.PI / 2;
    group.add(b1);
  });
  acquire('balustrade.glb', function (b2) {
    b2.position.set(10.2, T_H + 0.5, -1.0);
    b2.rotation.y = Math.PI / 2;
    group.add(b2);
  });

  // ---------- 热点标注 ----------
  const spots = [
    { key: 'tai', pos: [0, 5.6, 0], title: '主城台', desc: '分层收分的石砌基座上承门楼，正中为主城门道，两侧壁设藏兵洞；台面居高临下控制城门通道。' },
    { key: 'weng', pos: [0, 1.6, 7.5], title: '内瓮城院落', desc: '三道内瓮城围合出的纵深空间，俯视呈“目”字形；敌军一旦深入，闸门落下便被困于瓮城之中，是明代首创的内瓮城形制。' },
    { key: 'madao', pos: [8.0, 1.6, -1.0], title: '登城马道', desc: '城砖砌筑的台阶登城通道，可运送军需物资，也可供守军策马直登城头，是城台与城头之间的快速通道。' }
  ];

  const spotTitle = document.getElementById('w3d-spot-title');
  const spotDesc = document.getElementById('w3d-spot-desc');
  const spotSprites = [];
  const spotHits = [];
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });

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
  controls.target.set(0, 4.2, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 9;
  controls.maxDistance = 52;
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
