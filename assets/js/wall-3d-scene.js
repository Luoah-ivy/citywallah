/**
 * 南京明城墙 · 多城门 3D 示意场景（AI 生成版）
 * 各城门城台 / 城楼 / 院落由混元 3D 依据实景照片生成，经减面压缩后加载；
 * 配合程序化地面、灯光与热点标注，可在视口上方切换城门。
 * 非测绘级文物复原，用于课堂研究展示。
 * 拖拽旋转 / 滚轮缩放 / 点击热点查看说明 / 顶部按钮切换城门。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

(function () {
  const stage = document.getElementById('wall3d-stage');
  if (!stage || typeof THREE === 'undefined') return;

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // ---------- 基础场景 ----------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 200);
  camera.position.set(20, 15, -34);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene.fog = new THREE.Fog(isDark ? 0x222b31 : 0xdfe9ec, 34, 90);

  // ---------- 灯光 ----------
  scene.add(new THREE.HemisphereLight(0xcfe0ee, 0x6b6258, 0.72));
  scene.add(new THREE.AmbientLight(0xffffff, 0.26));
  const sun = new THREE.DirectionalLight(0xfff3e0, 1.35);
  sun.position.set(14, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30;
  sun.shadow.camera.bottom = -30;
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbcd4e8, 0.35);
  fill.position.set(-12, 10, -14);
  scene.add(fill);

  // ---------- 地面 ----------
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(36, 56),
    new THREE.MeshStandardMaterial({ color: isDark ? 0x2b2f31 : 0xb9c4ac, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const group = new THREE.Group();
  scene.add(group);
  const modelHolder = new THREE.Group();
  group.add(modelHolder);

  // ---------- 城门配置 ----------
  // spots: 热点世界坐标（模型统一缩放到高度约 10，居中落地）
  const GATES = [
    {
      id: 'zhonghua',
      name: '中华门',
      model: 'zhonghua-ai.glb',
      title: '中华门 · 天下第一瓮城',
      desc: '明代称聚宝门，是南京现存规模最大、结构最复杂的内瓮城；三道瓮城呈“目”字形，城台设藏兵洞，台上为城楼。',
      spots: [
        { key: 'tai', pos: [0, 6.5, 0], title: '主城台', desc: '高大砖石城台上承城楼，正中为主城门道；两侧壁设藏兵洞，台面居高临下控制城门通道。' },
        { key: 'weng', pos: [0, 2.5, 7], title: '内瓮城院落', desc: '三道内瓮城围合出的纵深空间，俯视呈“目”字形；敌军一旦深入，闸门落下便被困于瓮城之中，是明代首创的内瓮城形制。' },
        { key: 'madao', pos: [11, 2.5, 2], title: '登城马道', desc: '城砖砌筑的斜坡登城通道，可运送军需物资，也可供守军策马直登城头，是城台与城头之间的快速通道。' }
      ]
    },
    {
      id: 'xuanwu',
      name: '玄武门',
      model: 'xuanwu-ai.glb',
      cam: { pos: [2, 8.5, -33], target: [0, 4.2, 0] },
      title: '玄武门',
      desc: '1931 年为连通玄武湖而在城墙上辟开三孔券门，1984 年于台上重建门楼；门楼临湖而立，是城北登城观景的重要出入口。',
      spots: [
        { key: 'tai', pos: [0, 7.4, 3.2], title: '城台门楼', desc: '灰砖城台之上为绿瓦双亭式门楼，三孔券洞贯通南北，台上围栏临湖。' },
        { key: 'arch', pos: [0, 2.8, -9.6], title: '三孔券门', desc: '并排三孔拱券门洞，中间一孔略宽，旧时为入城通道，今为滨湖游览出入口。' }
      ]
    }
  ];

  // ---------- 模型加载 ----------
  const MODEL_BASE = '/citywallah/assets/models/';
  const draco = new DRACOLoader().setDecoderPath(
    'https://fastly.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/'
  );
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);

  const spotTitle = document.getElementById('w3d-spot-title');
  const spotDesc = document.getElementById('w3d-spot-desc');
  let spotSprites = [];
  let spotHits = [];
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

  function disposeObject(obj) {
    obj.traverse(function (o) {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach(function (m) { if (m) m.dispose(); });
      }
    });
  }

  function clearSpots() {
    spotSprites.forEach(function (sp) { group.remove(sp); sp.material.map = null; sp.material.dispose(); });
    spotHits.forEach(function (ht) { group.remove(ht); });
    spotSprites = [];
    spotHits = [];
  }

  function buildSpots(spots) {
    clearSpots();
    spots.forEach(function (s) {
      const mat = new THREE.SpriteMaterial({ map: pinTexBlue, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.position.set(s.pos[0], s.pos[1], s.pos[2]);
      sp.scale.set(0.92, 0.92, 1);
      sp.userData = s;
      group.add(sp);
      spotSprites.push(sp);

      const hit = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), hitMat);
      hit.position.set(s.pos[0], s.pos[1], s.pos[2]);
      hit.userData = s;
      group.add(hit);
      spotHits.push(hit);
    });
  }

  function loadGate(gate) {
    // 清掉上一座城门的模型与热点
    modelHolder.children.slice().forEach(function (o) { disposeObject(o); modelHolder.remove(o); });
    // 各城门可使用独立取景机位
    if (gate.cam) {
      camera.position.set(gate.cam.pos[0], gate.cam.pos[1], gate.cam.pos[2]);
      controls.target.set(gate.cam.target[0], gate.cam.target[1], gate.cam.target[2]);
      controls.update();
    }
    buildSpots(gate.spots);

    if (spotTitle) spotTitle.textContent = gate.title;
    if (spotDesc) spotDesc.textContent = gate.desc;

    loader.load(
      MODEL_BASE + gate.model,
      function (gltf) {
        const obj = gltf.scene;
        obj.traverse(function (o) {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach(function (m) { m.side = THREE.DoubleSide; });
          }
        });
        // 自动居中并落地，缩放到高度约 10
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = 10 / Math.max(size.y, 1e-6);
        obj.scale.setScalar(scale);
        obj.position.x = -center.x * scale;
        obj.position.z = -center.z * scale;
        obj.position.y = -box.min.y * scale;
        modelHolder.add(obj);
        // 兜底：部分内置浏览器会节流渲染帧，模型异步加载完成后补绘一次
        renderer.render(scene, camera);
      },
      undefined,
      function (err) { console.error('模型加载失败', gate.model, err); }
    );
  }

  function selectSpot(obj) {
    const key = obj.userData.key;
    spotSprites.forEach(function (x, i) {
      x.material.map = (spotHits[i].userData.key === key) ? pinTexOrange : pinTexBlue;
      x.material.needsUpdate = true;
    });
    if (spotTitle) spotTitle.textContent = obj.userData.title;
    if (spotDesc) spotDesc.textContent = obj.userData.desc;
  }

  // ---------- 城门切换控件 ----------
  const gateBtns = document.querySelectorAll('[data-gate]');
  gateBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const gate = GATES.find(function (g) { return g.id === btn.dataset.gate; });
      if (!gate) return;
      gateBtns.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      loadGate(gate);
    });
  });

  // ---------- 控制器 ----------
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 4.5, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 9;
  controls.maxDistance = 56;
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

  // 默认加载第一座城门（可用 ?gate=xuanwu 指定初始城门，便于调试）
  const initId = new URLSearchParams(location.search).get('gate');
  const initGate = GATES.find(function (g) { return g.id === initId; }) || GATES[0];
  loadGate(initGate);
})();
