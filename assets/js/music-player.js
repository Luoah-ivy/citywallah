/**
 * 悬浮黑胶音乐播放器
 * 曲目在 TRACKS 数组里配置，后续加歌只需往数组里加 { title, artist, url }。
 */
(function () {
  "use strict";

  // ===== 曲目配置（替换为你想要的歌曲外链或音频文件地址）=====
  var TRACKS = [
    {
      title: "示例曲目一",
      artist: "SoundHelix",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      title: "示例曲目二",
      artist: "SoundHelix",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    }
  ];

  function init() {
    function $(id) { return document.getElementById(id); }

    var fab = $("mp-fab");
    var panel = $("mp-panel");
    var closeBtn = $("mp-close");
    var disc = $("mp-disc");
    var titleEl = $("mp-title");
    var artistEl = $("mp-artist");
    var progress = $("mp-progress");
    var progressFill = $("mp-progress-fill");
    var curEl = $("mp-cur");
    var durEl = $("mp-dur");
    var playBtn = $("mp-play");
    var playIcon = $("mp-play-icon");
    var prevBtn = $("mp-prev");
    var nextBtn = $("mp-next");
    var volumeEl = $("mp-volume");
    var audio = $("mp-audio");

    // 页面上没有播放器元素时直接退出（避免报错）
    if (!audio || !fab || !panel) return;

    var current = 0;

    function formatTime(sec) {
      if (!isFinite(sec) || isNaN(sec)) return "0:00";
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" + s : s);
    }

    function loadTrack(index) {
      current = (index + TRACKS.length) % TRACKS.length;
      var track = TRACKS[current];
      titleEl.textContent = track.title;
      artistEl.textContent = track.artist;
      audio.src = track.url;
      progressFill.style.width = "0%";
      curEl.textContent = "0:00";
      durEl.textContent = "0:00";
    }

    function togglePlay() {
      if (audio.paused) {
        audio.play().catch(function (err) { console.warn("播放失败:", err); });
      } else {
        audio.pause();
      }
    }

    function prevTrack() { loadTrack(current - 1); audio.play().catch(function () {}); }
    function nextTrack() { loadTrack(current + 1); audio.play().catch(function () {}); }

    // ===== 事件绑定 =====
    fab.addEventListener("click", function () {
      var open = panel.hasAttribute("hidden");
      if (open) {
        panel.removeAttribute("hidden");
        fab.setAttribute("aria-expanded", "true");
      } else {
        panel.setAttribute("hidden", "");
        fab.setAttribute("aria-expanded", "false");
      }
    });

    closeBtn.addEventListener("click", function () {
      panel.setAttribute("hidden", "");
      fab.setAttribute("aria-expanded", "false");
    });

    playBtn.addEventListener("click", togglePlay);
    prevBtn.addEventListener("click", prevTrack);
    nextBtn.addEventListener("click", nextTrack);

    volumeEl.addEventListener("input", function () {
      audio.volume = parseFloat(volumeEl.value);
    });

    // 进度条点击跳转
    progress.addEventListener("click", function (e) {
      var rect = progress.getBoundingClientRect();
      var ratio = (e.clientX - rect.left) / rect.width;
      if (isFinite(audio.duration)) {
        audio.currentTime = ratio * audio.duration;
      }
    });

    // 音频事件
    audio.addEventListener("play", function () {
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
      disc.classList.add("spinning");
    });

    audio.addEventListener("pause", function () {
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
      disc.classList.remove("spinning");
    });

    audio.addEventListener("timeupdate", function () {
      if (!isFinite(audio.duration) || audio.duration === 0) return;
      var ratio = (audio.currentTime / audio.duration) * 100;
      progressFill.style.width = ratio + "%";
      curEl.textContent = formatTime(audio.currentTime);
      durEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("ended", nextTrack);
    audio.addEventListener("error", function () {
      console.warn("音频加载失败:", TRACKS[current].url);
    });

    // 初始化第一首
    loadTrack(0);
    audio.volume = parseFloat(volumeEl.value);
  }

  // 等待 DOM 就绪后再初始化，避免脚本先于播放器元素执行
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
