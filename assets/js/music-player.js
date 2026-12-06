/**
 * 悬浮音乐面板开关（混合方案：面板内为网易云外链卡片）
 */
(function () {
  "use strict";

  function init() {
    var fab = document.getElementById("mp-fab");
    var panel = document.getElementById("mp-panel");
    var closeBtn = document.getElementById("mp-close");
    if (!fab || !panel) return;

    function openPanel() {
      panel.removeAttribute("hidden");
      fab.setAttribute("aria-expanded", "true");
    }

    function closePanel() {
      panel.setAttribute("hidden", "");
      fab.setAttribute("aria-expanded", "false");
    }

    fab.addEventListener("click", function () {
      if (panel.hasAttribute("hidden")) {
        openPanel();
      } else {
        closePanel();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closePanel);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
