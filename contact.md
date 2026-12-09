---
layout: default
title: "联系我们"
description: "项目联系方式：微信、QQ、电话与邮箱。"
permalink: /contact/
---

<div class="contact-page">
  <header class="page-header">
    <h1 class="page-title">联系我们</h1>
    <p class="page-subtitle">如果对明清城墙研究项目有疑问或交流意向，可通过以下方式联系。</p>
  </header>

  <div class="social-grid">
    <div class="social-card">
      <img class="avatar" src="{{ '/assets/images/avatars/wechat.jpg' | relative_url }}" alt="微信头像">
      <div class="social-meta">
        <span class="social-nick">恩莉On E</span>
        <span class="social-platform"><i class="fa-brands fa-weixin"></i>微信</span>
        <span class="social-id">微信号：Luoahzzz</span>
      </div>
    </div>

    <div class="social-card">
      <img class="avatar" src="{{ '/assets/images/avatars/qq.jpg' | relative_url }}" alt="QQ头像">
      <div class="social-meta">
        <span class="social-nick">恩莉</span>
        <span class="social-platform"><i class="fa-brands fa-qq"></i>QQ</span>
        <span class="social-id">QQ号：3385531450</span>
      </div>
    </div>
  </div>

  <div class="contact-list">
    <div class="contact-item">
      <span class="contact-icon"><i class="fa-solid fa-at"></i></span>
      <div class="contact-info">
        <span class="contact-label">ID</span>
        <span class="contact-value">Luoah</span>
      </div>
    </div>

    <div class="contact-item">
      <span class="contact-icon"><i class="fa-solid fa-phone"></i></span>
      <div class="contact-info">
        <span class="contact-label">电话</span>
        <span class="contact-value">15996419387</span>
      </div>
    </div>

    <div class="contact-item">
      <span class="contact-icon"><i class="fa-solid fa-envelope"></i></span>
      <div class="contact-info">
        <span class="contact-label">邮箱</span>
        <span class="contact-value">3385531450@qq.com</span>
      </div>
    </div>
  </div>
</div>

<style>
  .contact-page { max-width: 680px; margin: 0 auto; padding: 24px 16px; }
  .contact-page .page-subtitle { opacity: 0.7; margin: 8px 0 24px; }

  .social-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 22px; }
  .social-card {
    display: flex; align-items: center; gap: 14px;
    padding: 16px; border-radius: 18px;
    background: rgba(120, 155, 180, 0.10);
    border: 1px solid rgba(120, 155, 180, 0.22);
  }
  .social-card .avatar {
    flex: 0 0 auto; width: 64px; height: 64px; border-radius: 50%;
    object-fit: cover; border: 2px solid rgba(120, 155, 180, 0.30);
  }
  .social-meta { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .social-nick { font-size: 16px; font-weight: 700; }
  .social-platform { font-size: 12.5px; opacity: 0.7; }
  .social-id { font-size: 13px; word-break: break-all; opacity: 0.85; }

  .contact-list { display: flex; flex-direction: column; gap: 14px; }
  .contact-item {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 18px; border-radius: 16px;
    background: rgba(120, 155, 180, 0.10);
    border: 1px solid rgba(120, 155, 180, 0.22);
  }
  .contact-icon {
    flex: 0 0 auto; width: 40px; height: 40px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(120, 155, 180, 0.18); color: var(--mp-accent-deep, #5E8FAE);
    font-size: 17px;
  }
  .contact-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .contact-label { font-size: 12px; opacity: 0.6; }
  .contact-value { font-size: 15px; font-weight: 600; word-break: break-all; }

  @media (max-width: 560px) {
    .social-grid { grid-template-columns: 1fr; }
  }
</style>
