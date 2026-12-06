/**
 * 悬浮黑胶音乐播放器（本地音源版）
 * 曲目在 TRACKS 数组里配置，后续加歌只需往数组里加 { title, artist, file }。
 */
(function () {
  "use strict";

  var TRACKS = [
    { title: "爱爱爱", artist: "方大同", file: "ai-ai-ai.mp3", cover: "cover-ai-ai-ai.jpg" },
    { title: "麦恩莉 (My only)", artist: "方大同", file: "mai-enli.mp3", cover: "cover-mai-enli.jpg" },
    { title: "Love Song", artist: "方大同", file: "love-song.mp3", cover: "cover-love-song.jpg" }
  ];

  function $(id) { return document.getElementById(id); }

  function init() {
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
    var listEl = $("mp-list");

    if (!audio || !fab || !panel) return;

    var audioBase = (window.MP_BASE || "/assets") + "/audio/";
    var coverBase = (window.MP_BASE || "/assets") + "/images/covers/";
    var current = 0;

    function formatTime(sec) {
      if (!isFinite(sec) || isNaN(sec)) return "0:00";
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" + s : s);
    }

    function renderList() {
      if (!listEl) return;
      listEl.innerHTML = "";
      TRACKS.forEach(function (t, i) {
        var li = document.createElement("li");
        li.className = "mp-item" + (i === current ? " active" : "");
        var coverImg = document.createElement("img");
        coverImg.className = "mp-item-cover";
        coverImg.src = coverBase + t.cover;
        coverImg.alt = t.title;
        var titleSpan = document.createElement("span");
        titleSpan.className = "mp-item-title";
        titleSpan.textContent = t.title;
        var artistSpan = document.createElement("span");
        artistSpan.className = "mp-item-artist";
        artistSpan.textContent = t.artist;
        li.appendChild(coverImg);
        li.appendChild(titleSpan);
        li.appendChild(artistSpan);
        li.addEventListener("click", function () {
          loadTrack(i);
          audio.play().catch(function () {});
        });
        listEl.appendChild(li);
      });
    }

    function loadTrack(index) {
      current = (index + TRACKS.length) % TRACKS.length;
      var track = TRACKS[current];
      titleEl.textContent = track.title;
      artistEl.textContent = track.artist;
      audio.src = audioBase + track.file;
      var coverEl = $("mp-cover");
      if (coverEl) coverEl.src = coverBase + track.cover;
      progressFill.style.width = "0%";
      curEl.textContent = "0:00";
      durEl.textContent = "0:00";
      renderList();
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
      if (panel.hasAttribute("hidden")) {
        panel.removeAttribute("hidden");
        fab.setAttribute("aria-expanded", "true");
      } else {
        panel.setAttribute("hidden", "");
        fab.setAttribute("aria-expanded", "false");
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        panel.setAttribute("hidden", "");
        fab.setAttribute("aria-expanded", "false");
      });
    }

    playBtn.addEventListener("click", togglePlay);
    prevBtn.addEventListener("click", prevTrack);
    nextBtn.addEventListener("click", nextTrack);

    volumeEl.addEventListener("input", function () {
      audio.volume = parseFloat(volumeEl.value);
    });

    progress.addEventListener("click", function (e) {
      var rect = progress.getBoundingClientRect();
      var ratio = (e.clientX - rect.left) / rect.width;
      if (isFinite(audio.duration)) {
        audio.currentTime = ratio * audio.duration;
      }
    });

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
      console.warn("音频加载失败:", TRACKS[current].file);
    });

    // 初始化第一首
    loadTrack(0);
    audio.volume = parseFloat(volumeEl.value);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
