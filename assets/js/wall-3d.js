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
    phi: 0.6,
    radius: 150,
    target: new THREE.Vector3(0, 5, -10),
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

  // ===== 程序化纹理 =====
  function canvasTexture(draw, repeatX, repeatY) {
    var c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    var ctx = c.getContext("2d");
    draw(ctx, 256, 256);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX || 2, repeatY || 2);
    t.anisotropy = 4;
    return t;
  }

  function drawBrick(ctx, w, h, base) {
    ctx.fillStyle = "#6f6a60";
    ctx.fillRect(0, 0, w, h);
    var bw = 64, bh = 30;
    for (var row = 0; row < Math.ceil(h / bh); row++) {
      var off = (row % 2) * bw / 2;
      for (var col = -1; col < Math.ceil(w / bw) + 1; col++) {
        var v = base + Math.floor(Math.random() * 22) - 11;
        ctx.fillStyle = "rgb(" + v + "," + (v - 5) + "," + (v - 14) + ")";
        ctx.fillRect(col * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
      }
    }
  }

  function drawStone(ctx, w, h) {
    ctx.fillStyle = "#7c766b";
    ctx.fillRect(0, 0, w, h);
    var sw = 64, sh = 42;
    for (var row = 0; row < Math.ceil(h / sh); row++) {
      var off = (row % 2) * sw / 2;
      for (var col = -1; col < Math.ceil(w / sw) + 1; col++) {
        var v = 118 + Math.floor(Math.random() * 18);
        ctx.fillStyle = "rgb(" + v + "," + (v - 4) + "," + (v - 12) + ")";
        ctx.fillRect(col * sw + off + 2, row * sh + 2, sw - 4, sh - 4);
      }
    }
  }

  function drawGround(ctx, w, h) {
    ctx.fillStyle = "#a9b39b";
    ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 900; i++) {
      var v = 150 + Math.floor(Math.random() * 30);
      ctx.fillStyle = "rgba(" + v + "," + (v + 6) + "," + (v - 18) + ",0.5)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }

  function drawWater(ctx, w, h) {
    ctx.fillStyle = "#5e92a8";
    ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 48; i++) {
      var y = Math.random() * h;
      var alpha = 0.10 + Math.random() * 0.16;
      ctx.strokeStyle = "rgba(214,236,242," + alpha + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var x = 0; x <= w; x += 12) {
        var yy = y + Math.sin(x * 0.06 + i * 1.3) * 2.5;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  }

  var brickTex = canvasTexture(function (c, w, h) { drawBrick(c, w, h, 128); }, 4, 3);
  var stoneTex = canvasTexture(function (c, w, h) { drawStone(c, w, h); }, 3, 3);
  var groundTex = canvasTexture(drawGround, 12, 12);
  var waterTex = canvasTexture(drawWater, 10, 2);

  // ===== 材质 =====
  var matBrick = new THREE.MeshStandardMaterial({ map: brickTex, color: 0xc2b8a6, roughness: 0.92 });
  var matStone = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xbcb4a6, roughness: 0.95 });
  var matWood = new THREE.MeshStandardMaterial({ color: 0x82613f, roughness: 0.8 });
  var matWoodDark = new THREE.MeshStandardMaterial({ color: 0x5a3f28, roughness: 0.85 });
  var matRoof = new THREE.MeshStandardMaterial({ color: 0x46484a, roughness: 0.8 });
  var matRoofEdge = new THREE.MeshStandardMaterial({ color: 0x333537, roughness: 0.8 });
  var matGround = new THREE.MeshStandardMaterial({ map: groundTex, color: 0xd3d9c4, roughness: 1 });
  var matMoat = new THREE.MeshStandardMaterial({ map: waterTex, color: 0xc3d9de, roughness: 0.3, metalness: 0.12, transparent: true, opacity: 0.95 });
  var matDoor = new THREE.MeshStandardMaterial({ color: 0x3a2f24, roughness: 1 });
  var matLeaf = new THREE.MeshStandardMaterial({ color: 0x6f8a5a, roughness: 0.95 });
  var matTrunk = new THREE.MeshStandardMaterial({ color: 0x5c4630, roughness: 1 });
  var matPaving = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xa8a296, roughness: 0.95 });

  // 共享几何体
  var geoBox = new THREE.BoxGeometry(1, 1, 1);

  function addMesh(geo, mat, x, y, z, opts) {
    opts = opts || {};
    var m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (opts.rotation) m.rotation.set(opts.rotation[0] || 0, opts.rotation[1] || 0, opts.rotation[2] || 0);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.receive !== false;
    group.add(m);
    return m;
  }

  function box(w, h, d, mat, x, y, z, opts) {
    var m = addMesh(geoBox, mat, x, y, z, opts);
    m.scale.set(w, h, d);
    return m;
  }

  // 沿一条线生成连续雉堞（共享几何体与材质）
  function battlementLine(x1, z1, x2, z2, yTop, mat, count) {
    var dx = x2 - x1, dz = z2 - z1;
    var len = Math.sqrt(dx * dx + dz * dz);
    for (var i = 0; i < count; i++) {
      var t = count === 1 ? 0.5 : i / (count - 1);
      var x = x1 + dx * t, z = z1 + dz * t;
      var b = box(1.5, 1.15, 0.8, mat, x, yTop + 0.58, z, { cast: true });
      var ang = Math.atan2(dz, dx);
      b.rotation.y = -ang;
    }
  }

  function buildGround() {
    var g = new THREE.Mesh(new THREE.PlaneGeometry(360, 360), matGround);
    g.rotation.x = -Math.PI / 2;
    g.position.y = -0.02;
    g.receiveShadow = true;
    group.add(g);

    // 城内铺装院落（主台与瓮城之间）
    var court = new THREE.Mesh(new THREE.PlaneGeometry(34, 44), matPaving);
    court.rotation.x = -Math.PI / 2;
    court.position.set(0, 0.01, -22);
    court.receiveShadow = true;
    group.add(court);

    // 护城河（城南 Z 正方向）
    var moat = new THREE.Mesh(new THREE.PlaneGeometry(170, 24), matMoat);
    moat.rotation.x = -Math.PI / 2;
    moat.position.set(0, 0.0, 35);
    moat.receiveShadow = false;
    group.add(moat);

    // 河道两侧驳岸条石墙
    box(170, 0.7, 2.5, matStone, 0, 0.35, 23, { cast: true, receive: true });
    box(170, 0.7, 2.5, matStone, 0, 0.35, 47, { cast: true, receive: true });

    // 跨河石桥
    box(8, 1.2, 16, matStone, 0, 0.6, 25, { cast: true, receive: true });
    box(0.5, 1.4, 16, matStone, -4.1, 1.6, 25, { cast: true });
    box(0.5, 1.4, 16, matStone, 4.1, 1.6, 25, { cast: true });
  }

  // 两侧延伸城墙（下宽上窄，顶道 + 女墙 + 连续雉堞）
  function buildWallRuns() {
    var wallH = 13, topW = 7, baseW = 11;
    [-1, 1].forEach(function (side) {
      var xIn = side * 22, xOut = side * 64;
      var cx = (xIn + xOut) / 2, len = Math.abs(xOut - xIn);
      // 下宽段
      box(baseW, 8, 24, matBrick, cx, 4, 0, { cast: true, receive: true });
      // 上收段
      box(topW, 5, 24, matBrick, cx, 10.5, 0, { cast: true, receive: true });
      // 顶道压顶石
      box(topW + 0.6, 0.8, 24, matStone, cx, wallH + 0.4, 0, { cast: true, receive: true });
      // 顶沿两侧女墙
      box(0.8, 1.2, 24, matBrick, cx - topW / 2, wallH + 1.2, 0, { cast: true });
      box(0.8, 1.2, 24, matBrick, cx + topW / 2, wallH + 1.2, 0, { cast: true });
      // 雉堞（内外两排）
      battlementLine(xIn, -11, xOut, -11, wallH + 1.8, matStone, 16);
      battlementLine(xIn, 11, xOut, 11, wallH + 1.8, matStone, 16);
    });
  }

  // 藏兵洞拱龛（深色半圆拱，贴在墙面上）
  function cavern(x, y, z, side) {
    box(0.4, 3.0, 2.2, matDoor, x, y, z, { cast: false, receive: false });
    var arch = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.4, 12, 1, false, 0, Math.PI), matDoor);
    arch.position.set(x, y + 1.5, z);
    arch.rotation.z = Math.PI / 2;
    arch.rotation.y = Math.PI / 2;
    group.add(arch);
  }

  // 主城门台
  function buildGateTower() {
    var H = 18, depth = 30, halfW = 22, doorHalf = 3.5, doorH = 10.5;
    // 左右墙段（下宽上窄两段）
    var segW = halfW - doorHalf;
    var segX = (halfW + doorHalf) / 2;
    [-1, 1].forEach(function (s) {
      box(segW, 9, depth, matBrick, s * segX, 4.5, 0, { cast: true, receive: true });
      box(segW - 1.5, H - 9, depth, matBrick, s * segX, 9 + (H - 9) / 2, 0, { cast: true, receive: true });
      // 台顶压石
      box(segW, 0.8, depth, matStone, s * segX, H + 0.4, 0, { cast: true, receive: true });
      // 台顶女墙 + 雉堞
      box(0.8, 1.2, depth, matBrick, s * (halfW - 0.4), H + 1.2, 0, { cast: true });
      battlementLine(s * halfW, -depth / 2, s * halfW, depth / 2, H + 1.8, matStone, 10);
    });
    // 门楣（门洞上方）
    box(doorHalf * 2, H - doorH, depth, matBrick, 0, doorH + (H - doorH) / 2, 0, { cast: true, receive: true });
    // 门洞通道（深色内衬）
    box(doorHalf * 2 - 0.6, doorH, depth - 2, matDoor, 0, doorH / 2, 0, { cast: false, receive: false });
    // 门洞拱券（南立面半圆环）
    var arch = new THREE.Mesh(new THREE.TorusGeometry(doorHalf + 0.4, 0.95, 10, 20, Math.PI), matStone);
    arch.position.set(0, doorH, depth / 2 + 0.1);
    arch.castShadow = true;
    group.add(arch);
    // 门洞两侧门柱
    box(1.0, doorH, 1.0, matStone, -doorHalf - 0.4, doorH / 2, depth / 2 + 0.1, { cast: true });
    box(1.0, doorH, 1.0, matStone, doorHalf + 0.4, doorH / 2, depth / 2 + 0.1, { cast: true });
    // 门枕石
    box(1.4, 0.8, 1.4, matStone, -doorHalf - 0.4, 0.4, depth / 2 + 0.4, { cast: true });
    box(1.4, 0.8, 1.4, matStone, doorHalf + 0.4, 0.4, depth / 2 + 0.4, { cast: true });

    // 藏兵洞：主台左右内墙各一排
    [-1, 1].forEach(function (s) {
      for (var k = 0; k < 3; k++) {
        cavern(s * 9.5, 2.4, -7 + k * 7, s);
      }
    });

    // ===== 城楼（重檐木构） =====
    var ty = H;
    // 石基座
    box(17, 1.6, 13, matStone, 0, ty + 0.8, 0, { cast: true, receive: true });
    // 一层木构
    box(15, 4, 11, matWood, 0, ty + 3.6, 0, { cast: true, receive: true });
    // 一层立柱（前后面）
    [-1, 1].forEach(function (s) {
      for (var i = 0; i < 4; i++) {
        var px = -6 + i * 4;
        box(0.95, 4.2, 0.95, matWoodDark, px, ty + 3.6, s * 5.5, { cast: true });
      }
    });
    // 一层窗龛（深色小方）
    [-1, 1].forEach(function (s) {
      [-4, 0, 4].forEach(function (px) {
        box(1.6, 1.8, 0.3, matDoor, px, ty + 3.8, s * 5.56, { cast: false, receive: false });
      });
    });
    // 下檐板（外挑）
    box(19, 0.8, 15, matRoofEdge, 0, ty + 5.9, 0, { cast: true });
    // 二层木构
    box(11, 3.2, 8, matWood, 0, ty + 8.0, 0, { cast: true, receive: true });
    // 二层回廊栏杆
    [-1, 1].forEach(function (s) {
      box(11.6, 0.35, 0.35, matWoodDark, 0, ty + 10.0, s * 4.4, { cast: true });
      for (var i = 0; i < 5; i++) {
        var px = -5 + i * 2.5;
        box(0.3, 1.0, 0.3, matWoodDark, px, ty + 9.6, s * 4.4, { cast: true });
      }
    });
    // 上屋顶（四坡，坡度更陡）
    var roof = new THREE.Mesh(new THREE.ConeGeometry(8.8, 5.2, 4), matRoof);
    roof.position.set(0, ty + 12.6, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);
    // 宝顶
    box(0.6, 1.4, 0.6, matRoofEdge, 0, ty + 15.6, 0, { cast: true });
  }

  // 三道内瓮城（目字形）+ 马道
  function buildInnerWengcheng() {
    var halfX = 15;
    var zBack = -16, zMid = -36, zFar = -56;
    var wallH = 8;
    // 两道纵墙
    [-1, 1].forEach(function (s) {
      box(2.6, wallH, 42, matBrick, s * halfX, wallH / 2, -36, { cast: true, receive: true });
      box(2.6, 0.7, 42, matStone, s * halfX, wallH + 0.35, -36, { cast: true });
      battlementLine(s * halfX, zBack, s * halfX, zFar, wallH + 0.7, matStone, 13);
    });
    // 三道横墙（中留门洞）
    [zBack, zMid, zFar].forEach(function (z) {
      var segW = halfX - 2.2;
      box(segW, wallH, 2.4, matBrick, -(halfX + 2.2) / 2, wallH / 2, z, { cast: true, receive: true });
      box(segW, wallH, 2.4, matBrick, (halfX + 2.2) / 2, wallH / 2, z, { cast: true, receive: true });
      // 横墙雉堞
      battlementLine(-halfX, z, -2.2, z, wallH + 0.7, matStone, 5);
      battlementLine(2.2, z, halfX, z, wallH + 0.7, matStone, 5);
    });
    // 东西马道（斜坡示意）
    [-1, 1].forEach(function (s) {
      var ramp = box(3, 0.6, 30, matPaving, s * 11, 4, -36, { cast: true, receive: true });
      ramp.rotation.x = 0.16;
    });
  }

  function tree(x, z, s) {
    var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.4 * s, 0.55 * s, 3 * s, 6), matTrunk);
    trunk.position.set(x, 1.5 * s, z);
    trunk.castShadow = true;
    group.add(trunk);
    var crown1 = new THREE.Mesh(new THREE.ConeGeometry(2.7 * s, 4.2 * s, 7), matLeaf);
    crown1.position.set(x, 4.4 * s, z);
    crown1.castShadow = true;
    group.add(crown1);
    var crown2 = new THREE.Mesh(new THREE.ConeGeometry(1.9 * s, 3 * s, 7), matLeaf);
    crown2.position.set(x, 6.6 * s, z);
    crown2.castShadow = true;
    group.add(crown2);
  }

  function buildTrees() {
    var spots = [
      [-78, -22, 1.1], [-90, 8, 1.3], [76, -14, 1.0], [90, 16, 1.2],
      [22, -74, 1.1], [-26, -72, 1.0], [0, -80, 1.2], [-72, 32, 1.0], [72, 34, 1.1]
    ];
    spots.forEach(function (s) { tree(s[0], s[1], s[2]); });
  }

  function buildScene() {
    buildGround();
    buildWallRuns();
    buildGateTower();
    buildInnerWengcheng();
    buildTrees();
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
    addHotspot("gate", 0, 15, 17);
    addHotspot("wengcheng", 0, 8, -36);
    addHotspot("cangbing", -11, 3.5, -7);
    addHotspot("duokou", -43, 15, -11);
    addHotspot("wall", -43, 7, 6);
    addHotspot("moat", 0, 1.5, 35);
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
    var radius = Math.max(40, Math.min(220, state.radius));
    var x = state.target.x + radius * Math.sin(phi) * Math.sin(state.theta);
    var y = state.target.y + radius * Math.cos(phi);
    var z = state.target.z + radius * Math.sin(phi) * Math.cos(state.theta);
    camera.position.set(x, y, z);
    camera.lookAt(state.target);
  }

  var VIEWS = {
    overview: { theta: 0.55, phi: 0.6, radius: 150, target: new THREE.Vector3(0, 5, -10) },
    gate: { theta: 0, phi: 1.1, radius: 78, target: new THREE.Vector3(0, 7, 2) },
    wengcheng: { theta: Math.PI, phi: 1.0, radius: 96, target: new THREE.Vector3(0, 5, -32) }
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
    scene.background = new THREE.Color(0xdfe9ec);
    scene.fog = new THREE.Fog(0xdfe9ec, 130, 280);

    camera = new THREE.PerspectiveCamera(50, 1, 0.1, 600);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    canvasHost.appendChild(renderer.domElement);

    group = new THREE.Group();
    scene.add(group);

    labelsLayer = document.createElement("div");
    labelsLayer.className = "w3d-labels";
    canvasHost.appendChild(labelsLayer);

    // 光照：半球环境 + 暖色主光（投影）+ 冷色补光
    var hemi = new THREE.HemisphereLight(0xe8f1f4, 0x8a8072, 0.65);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xfff1dd, 1.05);
    sun.position.set(55, 85, 35);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -85;
    sun.shadow.camera.right = 85;
    sun.shadow.camera.top = 85;
    sun.shadow.camera.bottom = -85;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 240;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    var fill = new THREE.DirectionalLight(0xcfe0ff, 0.35);
    fill.position.set(-50, 40, -60);
    scene.add(fill);

    buildScene();
    placeHotspots();
    bindControls();
    onResize();
    applyCamera();
    window.__wallGroup = group;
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
