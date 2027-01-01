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

  function detectDark() {
    if (document.documentElement.getAttribute('data-theme') === 'dark') return true;
    if (document.body && document.body.classList.contains('dark-mode')) return true;
    try { if (localStorage.getItem('dark-mode') === 'true') return true; } catch (e) {}
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  let isDark = detectDark();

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

  // ---------- 加载 / 进度 / 失败重试遮罩 ----------
  const uiStyle = document.createElement('style');
  uiStyle.textContent = [
    '#wall3d-stage{position:relative;}',
    '.w3d-loading{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(223,233,236,.55);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);transition:opacity .3s ease;}',
    'html[data-theme="dark"] .w3d-loading{background:rgba(18,24,28,.62);}',
    '.w3d-loading.hide{opacity:0;pointer-events:none;}',
    '.w3d-loading-card{min-width:230px;max-width:82%;padding:22px 24px;border-radius:16px;background:rgba(255,255,255,.94);color:#2b3a42;box-shadow:0 14px 44px rgba(20,40,50,.20);text-align:center;font-family:inherit;}',
    'html[data-theme="dark"] .w3d-loading-card{background:rgba(30,38,44,.95);color:#e6edf0;}',
    '.w3d-spinner{width:34px;height:34px;margin:0 auto 12px;border:3px solid rgba(79,127,166,.25);border-top-color:#4f7fa6;border-radius:50%;animation:w3dspin .8s linear infinite;}',
    '@keyframes w3dspin{to{transform:rotate(360deg);}}',
    '.w3d-loading-text{font-size:15px;font-weight:600;margin-bottom:6px;}',
    '.w3d-loading-sub{font-size:12.5px;line-height:1.65;opacity:.72;}',
    '.w3d-retry{margin-top:14px;padding:8px 20px;border:0;border-radius:999px;background:#4f7fa6;color:#fff;font-size:13px;cursor:pointer;}',
    '.w3d-retry:hover{background:#426c8c;}'
  ].join('');
  document.head.appendChild(uiStyle);

  const overlay = document.createElement('div');
  overlay.className = 'w3d-loading';
  overlay.innerHTML =
    '<div class="w3d-loading-card">' +
    '<div class="w3d-spinner"></div>' +
    '<div class="w3d-loading-text"></div>' +
    '<div class="w3d-loading-sub"></div>' +
    '<button type="button" class="w3d-retry" style="display:none">重新加载</button>' +
    '</div>';
  stage.appendChild(overlay);
  const uiSpinner = overlay.querySelector('.w3d-spinner');
  const loadingText = overlay.querySelector('.w3d-loading-text');
  const loadingSub = overlay.querySelector('.w3d-loading-sub');
  const retryBtn = overlay.querySelector('.w3d-retry');
  let currentGate = null;
  retryBtn.addEventListener('click', function () { if (currentGate) loadGate(currentGate); });

  function showLoading(name) {
    overlay.classList.remove('hide');
    uiSpinner.style.display = 'block';
    retryBtn.style.display = 'none';
    loadingText.textContent = '正在载入「' + name + '」';
    loadingSub.textContent = '模型较大，首次加载与解码可能需要一些时间…';
  }
  function setLoadProgress(p) {
    if (typeof p === 'number' && isFinite(p) && p > 0 && p < 1) {
      loadingSub.textContent = '正在下载模型… ' + Math.round(p * 100) + '%';
    }
  }
  function hideLoading() { overlay.classList.add('hide'); }
  function showLoadError(name) {
    overlay.classList.remove('hide');
    uiSpinner.style.display = 'none';
    retryBtn.style.display = 'inline-block';
    loadingText.textContent = '「' + name + '」加载失败';
    loadingSub.textContent = '可能是网络较慢或模型解码超时，请检查网络后重试。';
  }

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
  // 中山门三孔正面朝 -Z，而主光偏 +Z；单独补一盏正面冷光，避免正面砖券过暗（仅该门显示）
  const zsFrontFill = new THREE.DirectionalLight(0xdcecff, 0.95);
  zsFrontFill.position.set(-8, 13, -28);
  zsFrontFill.visible = false;
  scene.add(zsFrontFill);

  // ---------- 地面 ----------
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(36, 56),
    new THREE.MeshStandardMaterial({ color: isDark ? 0x2b2f31 : 0xb9c4ac, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // 主题在页面脚本之后才切换时，实时同步地面与雾色
  function applyTheme() {
    isDark = detectDark();
    if (scene.fog) scene.fog.color.set(isDark ? 0x222b31 : 0xdfe9ec);
    ground.material.color.set(isDark ? 0x2b2f31 : 0xb9c4ac);
  }
  try {
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (document.body) new MutationObserver(applyTheme).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  } catch (e) {}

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
    },
    {
      id: 'shence',
      name: '神策门',
      model: 'shence-ai.glb',
      cam: { pos: [1.5, 6.2, -18], target: [0, 4.3, 0] },
      title: '神策门 · 和平门',
      desc: '神策门建于明洪武九年（1376 年），坐南朝北，位于玄武湖西北角，是南京明城墙中保留外瓮城形制的代表性城门，也保留了旧时镝楼。外瓮城随山势呈瓦刀形，瓮城门屈曲而开，便于防御；民国时期城门更名“和平门”。',
      spots: [
        { key: 'arch', pos: [0, 3.0, -4.15], title: '单孔拱券门洞', desc: '神策门主城门为单孔拱券，门洞深邃；现存门扇为包铁皮的实木大门，钉有铆钉，厚重坚固，是明代城门防御形制的实物见证。' },
        { key: 'lou', pos: [0, 7.7, 0.4], title: '镝楼（城楼）', desc: '镝楼即城门台上的瞭望城楼。神策门镝楼为双层重檐、黑瓦深木，形制朴素，是南京明城墙中保留下来的早期城楼实例。' }
      ]
    },
    {
      id: 'zhongshan',
      name: '中山门',
      model: 'zhongshan-ai.glb',
      cam: { pos: [-10, 8, -40], target: [0, 4.3, 0] },
      title: '中山门 · 朝阳门',
      desc: '中山门旧称朝阳门，是明代南京都城东门，因最先迎日而得名。1928 年为迎孙中山灵柩奉安中山陵，拆除原朝阳门与瓮城，1931 年改筑为三孔多跨连拱券门：中券宽约 10 米、高约 10.5 米，两侧券门略小，城门进深约 15 米。原城楼在近代战火中损毁，今所见三孔券门主要为民国时期改筑的遗存。',
      spots: [
        { key: 'arch', pos: [-1.9, 3.6, -7.8], title: '三孔连拱券门', desc: '现存三门为 1931 年改建的多跨连拱复式券门，中券高大、两侧略小，拱券以城砖与条石砌成，门洞通车，是民国时期南京城门改造的实物见证。' },
        { key: 'wall', pos: [7.0, 8.4, -8.4], title: '砖石城台与登城步道', desc: '高大的砖石城台横向延展，券门内侧原有拱券顶耳室与步道可登城顶；墙面城砖与历代修缮痕迹清晰可辨。' }
      ]
    },
    {
      id: 'qingliang',
      name: '清凉门',
      model: 'qingliang-ai.glb',
      cam: { pos: [0, 7, -24], target: [0, 4, 0] },
      title: '清凉门 · 石头城下',
      desc: '清凉门是明代南京京城十三门之一，位于城西清凉山麓，坐东朝西，是南京现存保留明代城门本体的代表性城门。主城门为单孔拱券，据《南京城墙志》记载，门券高约 8.8 米、宽约 5.87 米、进深约 16 米；台上城楼（镝楼）已不存，城顶曾留有一块凿有两个绞孔的绞关石。史载门外曾有半圆形内瓮城，今已不存，具体形制仍有研究讨论。',
      spots: [
        { key: 'arch', pos: [0, 6.3, -5.8], title: '单孔拱券门洞', desc: '清凉门主城门为单孔拱券结构，门洞深邃，券壁以城砖与条石砌成，门券高约 8.8 米、宽约 5.87 米、进深约 16 米，是明代城门的实物遗存。' },
        { key: 'wall', pos: [-4.0, 5.6, -6.6], title: '明代砖石城墙', desc: '城墙以城砖与块石混砌，顶部设垛口，墙面可见历代修缮与风化痕迹；城顶原有的绞关石上凿有绞孔，用于启闭城门。' }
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

  let loadSeq = 0;
  function loadGate(gate) {
    currentGate = gate;
    const seq = ++loadSeq;
    // 中山门使用专属正面补光，其余城门恢复默认光照
    zsFrontFill.visible = (gate.id === 'zhongshan');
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

    showLoading(gate.name);

    loader.load(
      MODEL_BASE + gate.model,
      function (gltf) {
        // 切换到其他城门后，旧请求迟到则直接丢弃并释放
        if (seq !== loadSeq) { disposeObject(gltf.scene); return; }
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
        hideLoading();
        // 兜底：部分内置浏览器会节流渲染帧，模型异步加载完成后补绘一次
        renderer.render(scene, camera);
      },
      function (xhr) {
        if (seq === loadSeq && xhr && xhr.lengthComputable && xhr.total > 0) {
          setLoadProgress(xhr.loaded / xhr.total);
        }
      },
      function (err) {
        if (seq !== loadSeq) return;
        console.error('模型加载失败', gate.model, err);
        showLoadError(gate.name);
      }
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
  // 直达指定城门时，同步顶部切换按钮的高亮状态
  gateBtns.forEach(function (b) { b.classList.toggle('on', b.dataset.gate === initGate.id); });
  loadGate(initGate);

  // 调试 / 自动化核验钩子（不影响正常交互）
  window.__w3d = {
    camera: camera, controls: controls, scene: scene, renderer: renderer, GATES: GATES, loadGate: loadGate, THREE: THREE,
    pickAt: function (nx, ny) {
      const rect = renderer.domElement.getBoundingClientRect();
      const pointer = new THREE.Vector2(nx * 2 - 1, -(ny * 2 - 1));
      const rc = new THREE.Raycaster();
      rc.setFromCamera(pointer, camera);
      const hits = rc.intersectObjects(modelHolder.children, true);
      return hits.length ? hits[0].point.toArray().map(function (v) { return +v.toFixed(2); }) : null;
    }
  };
})();
