/**
 * 南京明清城墙 · 云端 3D 浏览（示意场景，程序化建模）
 * 数据依据：南京城墙公开形制资料（城台高 21.45m、门洞深 52.6m 宽 6.5m 高 11.05m、
 * 三道内瓮城、27 藏兵洞、垛口约 13616 个等）。场景为比例示意，非测绘级文物复原。
 */
(function () {
  "use strict";

  var canvasHost = document.getElementById("wall-3d-canvas");
  if (!canvasHost) return;
  if (typeof THREE === "undefined") {
    canvasHost.innerHTML = '<p class="w3d-fallback">当前浏览器未能加载 3D 引擎，无法查看 3D 城墙场景。</p>';
    return;
  }

  // ===== 热点说明（依据公开资料整理） =====
  var HOTSPOTS = [
    {
      id: "gate",
      title: "中华门（明聚宝门）主城台",
      desc: "南京十三座城门中唯一的两层结构城台，城台高 21.45 米。主城门为单孔拱券式门洞，深约 52.6 米、宽 6.5 米、高 11.05 米，以条石砌叠三层，弯曲如虹。"
    },
    {
      id: "wengcheng",
      title: "三道内瓮城",
      desc: "中华门在城门内侧设三道瓮城，由四道城门南北贯通，俯视呈“目”字形纵深防御。每道门均设一门一闸，千斤闸可在数秒内落下，把敌军困于瓮城之中，即“瓮中捉鳖”。"
    },
    {
      id: "cangbing",
      title: "藏兵洞",
      desc: "全城共 27 个藏兵洞：一层城门两侧各 3 个、二层 7 个，东西马道下各 7 个。据估算可藏兵约 3000 人、藏粮万担，伏兵可自洞内分路出击。"
    },
    {
      id: "duokou",
      title: "垛口（雉堞）",
      desc: "城墙顶沿整齐排列的垛口，是守城士兵掩蔽与射击的工事。南京城墙原有垛口约 13616 个，另设窝棚（堡垒）约 200 座。"
    },
    {
      id: "wall",
      title: "城墙墙体",
      desc: "京城城墙原长约 35.267 公里，现存约 25.091 公里；城垣高约 14—21 米，顶宽约 4—12 米。城墙“因天时、就地利”，依山形水势蜿蜒展开，未取方正格局。"
    },
    {
      id: "moat",
      title: "护城河",
      desc: "城墙外围环以护城河（中华门外临外秦淮河），与墙体、城门、瓮城共同构成多层次的古代城市防御体系。"
    }
  ];

  var scene, camera, renderer, group, labelsLayer;
  var state = {
    theta: 0.55,
    phi: 0.62,
    radius: 130,
    target: new THREE.Vector3(0, 6, -12),
    autoRotate: false,
    dragging: false,
    lastX: 0,
    lastY: 0
  };

  var hotspotNodes = [];
  var infoCard = document.getElementById("w3d-info");
  var infoTitle = document.getElementById("w3d-info-title");
  var infoDesc = document.getElementById("w3d-info-desc");
  var infoClose = document.getElementById("w3d-info-close");

  // ===== 材质 =====
  var matBrick = new THREE.MeshStandardMaterial({ color: 0x8d877c, roughness: 0.95 });
  var matBrickTop = new THREE.MeshStandardMaterial({ color: 0x9c9589, roughness: 0.95 });
  var matStone = new THREE.MeshStandardMaterial({ color: 0x767064, roughness: 0.95 });
  var matRoof = new THREE.MeshStandardMaterial({ color: 0x5b4a3a, roughness: 0.9 });
  var matWood = new THREE.MeshStandardMaterial({ color: 0x6e5640, roughness: 0.9 });
  var matGround = new THREE.MeshStandardMaterial({ color: 0xb7c0ab, roughness: 1 });
  var matMoat = new THREE.MeshStandardMaterial({ color: 0x7fa6b5, roughness: 0.6 });

  function box(w, h, d, mat, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  }

  function buildGround() {
    var g = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), matGround);
    g.rotation.x = -Math.PI / 2;
    g.position.y = -0.02;
    group.add(g);

    // 护城河（城南，Z 正方向）
    var moat = new THREE.Mesh(new THREE.PlaneGeometry(120, 26), matMoat);
    moat.rotation.x = -Math.PI / 2;
    moat.position.set(0, 0.0, 34);
    group.add(moat);
  }

  // 两侧延伸城墙 + 垛口
  function buildWallRuns() {
    var wallH = 14, wallTop = 8, wallBase = 12;
    [-1, 1].forEach(function (side) {
      var cx = side * 38;
      // 墙身（梯形观感用上下两个箱形近似）
      box(wallBase, wallH, 26, matBrick, cx, wallH / 2, 0);
      box(wallTop, 1.2, 26, matBrickTop, cx, wallH + 0.6, 0);
      // 顶沿垛口（南北两排）
      for (var i = 0; i < 9; i++) {
        var dz = -11 + i * 2.75;
        box(1.4, 1.1, 0.9, matStone, cx - 3.2, wallH + 1.6, dz);
        box(1.4, 1.1, 0.9, matStone, cx + 3.2, wallH + 1.6, dz);
      }
    });
  }

  // 主城门台：左右墙段 + 门楣，留出中央门洞
  function buildGateTower() {
    var H = 20, depth = 30, halfW = 22, doorHalf = 3.25, doorH = 11;
    // 左右墙段
    box(halfW - doorHalf, H, depth, matBrick, -(halfW + doorHalf) / 2, H / 2, 0);
    box(halfW - doorHalf, H, depth, matBrick, (halfW + doorHalf) / 2, H / 2, 0);
    // 门楣（门洞上方）
    box(doorHalf * 2, H - doorH, depth, matBrickTop, 0, doorH + (H - doorH) / 2, 0);
    // 门洞内侧拱券（深色内衬）
    box(doorHalf * 2 - 0.6, doorH, depth - 2, matStone, 0, doorH / 2, 0);

    // 城楼：台顶中央两层 + 屋顶
    box(16, 3.2, 12, matWood, 0, H + 1.6, 0);
    box(12, 2.6, 9, matWood, 0, H + 4.5, 0);
    // 四坡屋顶示意（四棱锥）
    var roof = new THREE.Mesh(new THREE.ConeGeometry(10.5, 4, 4), matRoof);
    roof.position.set(0, H + 7.8, 0);
    roof.rotation.y = Math.PI / 4;
    group.add(roof);

    // 藏兵洞：左右墙段内侧壁拱洞（深色小拱，示意）
    [-1, 1].forEach(function (side) {
      var x = side * 10;
      for (var k = 0; k < 3; k++) {
        var z = -7 + k * 7;
        box(0.5, 3.2, 2.4, matStone, x, 2.2, z);
      }
    });
  }

  // 三道内瓮城（目字形，位于城北 Z 负方向）
  function buildInnerWengcheng() {
    var halfX = 16;
    var zLines = [-4, -31, -58];
    // 两道纵墙
    box(3, 9, 56, matBrick, -halfX, 4.5, -31);
    box(3, 9, 56, matBrick, halfX, 4.5, -31);
    // 三道横墙（中间一道留门洞）
    zLines.forEach(function (z, idx) {
      var segW = halfX - 2.4;
      box(segW, 9, 2.6, matBrick, -(halfX + 2.4) / 2, 4.5, z);
      box(segW, 9, 2.6, matBrick, (halfX + 2.4) / 2, 4.5, z);
    });
  }

  function buildScene() {
    buildGround();
    buildWallRuns();
    buildGateTower();
    buildInnerWengcheng();
  }

  // ===== 热点锚点（3D 坐标） =====
  function addHotspot(id, x, y, z) {
    var data = HOTSPOTS.filter(function (h) { return h.id === id; })[0];
    if (!data) return;
    var anchor = new THREE.Object3D();
    anchor.position.set(x, y, z);
    group.add(anchor);

    var el = document.createElement("button");
    el.className = "w3d-label";
    el.textContent = data.title.split("（")[0];
    el.setAttribute("aria-label", data.title);
    el.addEventListener("click", function () { showInfo(data); flyTo(id); });
    labelsLayer.appendChild(el);

    hotspotNodes.push({ anchor: anchor, el: el, data: data });
  }

  function placeHotspots() {
    addHotspot("gate", 0, 15, 16);
    addHotspot("wengcheng", 0, 8, -31);
    addHotspot("cangbing", -10, 3.5, -7);
    addHotspot("duokou", -38, 16.5, -11);
    addHotspot("wall", -38, 8, 8);
    addHotspot("moat", 0, 1.5, 34);
  }

  function showInfo(data) {
    infoTitle.textContent = data.title;
    infoDesc.textContent = data.desc;
    infoCard.classList.add("show");
  }
  function hideInfo() {
    infoCard.classList.remove("show");
  }
  if (infoClose) infoClose.addEventListener("click", hideInfo);

  // ===== 相机控制 =====
  function applyCamera() {
    var phi = Math.max(0.15, Math.min(1.45, state.phi));
    var radius = Math.max(40, Math.min(190, state.radius));
    var x = state.target.x + radius * Math.sin(phi) * Math.sin(state.theta);
    var y = state.target.y + radius * Math.cos(phi);
    var z = state.target.z + radius * Math.sin(phi) * Math.cos(state.theta);
    camera.position.set(x, y, z);
    camera.lookAt(state.target);
  }

  var VIEWS = {
    overview: { theta: 0.55, phi: 0.62, radius: 130, target: new THREE.Vector3(0, 6, -12) },
    gate: { theta: 0, phi: 1.12, radius: 72, target: new THREE.Vector3(0, 8, 0) },
    wengcheng: { theta: Math.PI, phi: 1.0, radius: 92, target: new THREE.Vector3(0, 6, -30) }
  };

  function flyTo(id) {
    var v = VIEWS[id === "gate" ? "gate" : id === "wengcheng" ? "wengcheng" : "overview"];
    if (!v) return;
    state.theta = v.theta; state.phi = v.phi; state.radius = v.radius;
    state.target.copy(v.target);
    applyCamera();
  }

  function bindControls() {
    var el = renderer.domElement;
    el.addEventListener("pointerdown", function (e) {
      state.dragging = true;
      state.lastX = e.clientX; state.lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", function (e) {
      if (!state.dragging) return;
      var dx = e.clientX - state.lastX;
      var dy = e.clientY - state.lastY;
      state.lastX = e.clientX; state.lastY = e.clientY;
      state.theta -= dx * 0.005;
      state.phi -= dy * 0.005;
      applyCamera();
    });
    el.addEventListener("pointerup", function () { state.dragging = false; });
    el.addEventListener("pointercancel", function () { state.dragging = false; });
    el.addEventListener("wheel", function (e) {
      e.preventDefault();
      state.radius *= (1 + e.deltaY * 0.0011);
      applyCamera();
    }, { passive: false });

    // 视角预设按钮
    document.querySelectorAll("[data-w3d-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-w3d-view");
        state.autoRotate = false;
        var autoBtn = document.getElementById("w3d-rotate");
        if (autoBtn) autoBtn.classList.remove("on");
        flyTo(key);
      });
    });
    var autoBtn = document.getElementById("w3d-rotate");
    if (autoBtn) autoBtn.addEventListener("click", function () {
      state.autoRotate = !state.autoRotate;
      autoBtn.classList.toggle("on", state.autoRotate);
    });
  }

  function updateLabels() {
    hotspotNodes.forEach(function (node) {
      var p = node.anchor.position.clone();
      p.project(camera);
      var x = (p.x * 0.5 + 0.5) * renderer.domElement.clientWidth;
      var y = (-p.y * 0.5 + 0.5) * renderer.domElement.clientHeight;
      node.el.style.transform = "translate(-50%, -100%) translate(" + x + "px," + y + "px)";
      var behind = p.z > 1;
      node.el.style.opacity = behind ? "0.35" : "1";
    });
  }

  function onResize() {
    var w = canvasHost.clientWidth, h = canvasHost.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (state.autoRotate && !state.dragging) state.theta += 0.0035;
    applyCamera();
    updateLabels();
    renderer.render(scene, camera);
  }

  function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdfe7e2);
    scene.fog = new THREE.Fog(0xdfe7e2, 120, 260);

    camera = new THREE.PerspectiveCamera(50, 1, 0.1, 600);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    canvasHost.appendChild(renderer.domElement);

    group = new THREE.Group();
    scene.add(group);

    labelsLayer = document.createElement("div");
    labelsLayer.className = "w3d-labels";
    canvasHost.appendChild(labelsLayer);

    // 灯光
    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    var sun = new THREE.DirectionalLight(0xfff4e0, 0.95);
    sun.position.set(60, 90, 40);
    scene.add(sun);
    var fill = new THREE.DirectionalLight(0xcfe0ff, 0.35);
    fill.position.set(-50, 40, -60);
    scene.add(fill);

    buildScene();
    placeHotspots();
    bindControls();
    onResize();
    applyCamera();
    animate();

    window.addEventListener("resize", onResize);
  }

  try {
    init();
  } catch (err) {
    canvasHost.innerHTML = '<p class="w3d-fallback">当前浏览器不支持 WebGL，无法查看 3D 城墙场景。</p>';
    console.warn("Wall 3D init failed:", err);
  }
})();
