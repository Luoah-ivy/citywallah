---
layout: default
title: "云端逛城墙"
description: "南京明清城墙在线 3D 浏览：以中华门瓮城为原型的程序化三维场景，可旋转、缩放并查看城门、瓮城、藏兵洞、垛口等防御形制。"
permalink: /wall-3d/
---

<div class="wall3d-page container">
  <header class="page-header">
    <h1 class="page-title">云端逛城墙</h1>
    <p class="page-subtitle">南京明清城墙 · 在线 3D 浏览</p>
  </header>

  <p class="wall3d-intro">
    参照故宫“云上逛故宫”的在线游览形式，我们以南京城墙最具代表性的
    <strong>中华门（明聚宝门）瓮城</strong>为原型，搭建了一个可交互的三维示意场景。
    拖动旋转、滚轮缩放，点击场景中的标注点，即可了解城门、瓮城、藏兵洞、垛口等防御形制。
  </p>

  <div class="wall3d-stage">
    <div id="wall-3d-canvas"></div>

    <div class="w3d-toolbar">
      <button type="button" data-w3d-view="overview">俯瞰全景</button>
      <button type="button" data-w3d-view="gate">城门正面</button>
      <button type="button" data-w3d-view="wengcheng">瓮城纵深</button>
      <button type="button" id="w3d-rotate">自动环绕</button>
    </div>

    <aside id="w3d-info" class="w3d-info">
      <button type="button" id="w3d-info-close" aria-label="关闭说明">×</button>
      <h3 id="w3d-info-title"></h3>
      <p id="w3d-info-desc"></p>
    </aside>
  </div>

  <section class="wall3d-notes">
    <h2>场景看点</h2>
    <ul>
      <li><strong>主城台</strong>：两层结构城台，单孔拱券门洞深约 52.6 米、宽 6.5 米、高 11.05 米。</li>
      <li><strong>三道内瓮城</strong>：俯视呈“目”字形，四道城门贯通，落闸后形成“瓮中捉鳖”的纵深防御。</li>
      <li><strong>藏兵洞</strong>：共 27 个，可藏兵约 3000 人、藏粮万担，伏兵自洞内分路出击。</li>
      <li><strong>垛口（雉堞）</strong>：全城原有垛口约 13616 个，为守城掩蔽与射击工事。</li>
      <li><strong>城墙墙体</strong>：原长约 35.267 公里，现存约 25.091 公里，高 14—21 米，因天地利蜿蜒展开。</li>
      <li><strong>护城河</strong>：墙外河道与墙体、城门、瓮城共同构成多层防御体系。</li>
    </ul>
    <p class="wall3d-disclaimer">
      说明：本场景是依据公开形制数据搭建的<strong>比例示意模型</strong>，用于课堂研究展示，
      并非测绘级的文物复原；建筑细部、比例与真实遗存存在差异。
    </p>
  </section>
</div>

<style>
  .wall3d-page { padding-top: 24px; }
  .wall3d-intro { max-width: 720px; opacity: 0.85; margin: 6px 0 18px; }

  .wall3d-stage {
    position: relative;
    width: 100%;
    height: 68vh;
    min-height: 420px;
    border-radius: 20px;
    overflow: hidden;
    background: linear-gradient(160deg, #e8efec 0%, #d7e4e0 100%);
    border: 1px solid rgba(120, 155, 180, 0.25);
    box-shadow: 0 14px 36px rgba(60, 84, 102, 0.18);
  }
  #wall-3d-canvas { position: absolute; inset: 0; }
  #wall-3d-canvas canvas { display: block; width: 100%; height: 100%; }

  .w3d-labels { position: absolute; inset: 0; pointer-events: none; }
  .w3d-label {
    position: absolute;
    top: 0; left: 0;
    pointer-events: auto;
    background: rgba(255, 255, 255, 0.82);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(120, 155, 180, 0.35);
    color: #2b3540;
    border-radius: 999px;
    padding: 5px 11px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(60, 84, 102, 0.18);
    transition: background 0.15s ease, transform 0.15s ease;
  }
  .w3d-label:hover { background: rgba(255, 255, 255, 0.96); }

  .w3d-toolbar {
    position: absolute;
    left: 50%;
    bottom: 14px;
    transform: translateX(-50%);
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    z-index: 5;
  }
  .w3d-toolbar button {
    background: rgba(255, 255, 255, 0.82);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(120, 155, 180, 0.35);
    color: #2b3540;
    border-radius: 10px;
    padding: 6px 12px;
    font-size: 12px;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .w3d-toolbar button:hover { background: rgba(255, 255, 255, 0.96); }
  .w3d-toolbar button.on { background: var(--primary-color, #5e8fae); color: #fff; border-color: transparent; }

  .w3d-info {
    position: absolute;
    right: 16px;
    top: 16px;
    width: min(300px, calc(100% - 32px));
    background: rgba(255, 255, 255, 0.86);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(120, 155, 180, 0.3);
    border-radius: 16px;
    padding: 16px 18px;
    box-shadow: 0 12px 30px rgba(60, 84, 102, 0.2);
    opacity: 0;
    transform: translateY(-8px);
    pointer-events: none;
    transition: opacity 0.22s ease, transform 0.22s ease;
    z-index: 6;
  }
  .w3d-info.show { opacity: 1; transform: translateY(0); pointer-events: auto; }
  .w3d-info h3 { margin: 0 24px 6px 0; font-size: 15px; }
  .w3d-info p { margin: 0; font-size: 13px; line-height: 1.7; opacity: 0.85; }
  .w3d-info #w3d-info-close {
    position: absolute;
    top: 10px; right: 12px;
    background: none; border: none;
    font-size: 18px; cursor: pointer;
    color: inherit; opacity: 0.6; line-height: 1;
  }
  .w3d-info #w3d-info-close:hover { opacity: 1; }

  .wall3d-notes { margin-top: 26px; max-width: 760px; }
  .wall3d-notes h2 { font-size: 18px; margin-bottom: 10px; }
  .wall3d-notes ul { padding-left: 20px; }
  .wall3d-notes li { margin: 6px 0; line-height: 1.7; }
  .wall3d-disclaimer { margin-top: 14px; font-size: 12px; opacity: 0.6; }
  .w3d-fallback { padding: 40px 20px; text-align: center; opacity: 0.7; }

  body.dark-mode .wall3d-stage { background: linear-gradient(160deg, #26313a 0%, #1d272e 100%); border-color: rgba(255,255,255,0.12); }
  body.dark-mode .w3d-label,
  body.dark-mode .w3d-toolbar button,
  body.dark-mode .w3d-info { background: rgba(26, 33, 42, 0.82); color: #eee; border-color: rgba(255,255,255,0.14); }
  body.dark-mode .w3d-label:hover, body.dark-mode .w3d-toolbar button:hover { background: rgba(40, 50, 60, 0.95); }
  body.dark-mode .w3d-toolbar button.on { background: var(--primary-color, #5e8fae); color: #fff; }

  @media (max-width: 600px) {
    .wall3d-stage { height: 58vh; min-height: 360px; }
    .w3d-info { right: 12px; top: 12px; }
  }
</style>

<script src="https://fastly.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></script>
<script src="{{ '/assets/js/wall-3d.js' | relative_url }}?v=1"></script>
