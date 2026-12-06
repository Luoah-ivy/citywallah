/**
 * 悬浮黑胶音乐播放器（本地音源版）
 * 曲目在 TRACKS 数组里配置，后续加歌只需加 { title, artist, file, cover, lyric }。
 */
(function () {
  "use strict";

  var TRACKS = [
    { title: "爱爱爱", artist: "方大同", file: "ai-ai-ai.mp3", cover: "cover-ai-ai-ai.jpg", lyric: "" },
    { title: "麦恩莉 (My only)", artist: "方大同", file: "mai-enli.mp3", cover: "cover-mai-enli.jpg", lyric: "" },
    { title: "Love Song", artist: "方大同", file: "love-song.mp3", cover: "cover-love-song.jpg", lyric: "" }
  ];

  function $(id) { return document.getElementById(id); }

  function init() {
    var player = $("mp-player");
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
    var lyricsEl = $("mp-lyrics");
    var modeBtn = $("mp-mode-btn");
    var pinChk = $("mp-pin");

    if (!audio || !fab || !panel) return;

    var audioBase = (window.MP_BASE || "/assets") + "/audio/";
    var coverBase = (window.MP_BASE || "/assets") + "/images/covers/";
    var current = 0;
    var compact = false;

    function formatTime(sec) {
      if (!isFinite(sec) || isNaN(sec)) return "0:00";
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" + s : s);
    }

    function parseLrc(text) {
      if (!text) return [];
      var lines = [];
      text.split(/\r?\n/).forEach(function (line) {
        var tags = line.match(/\[\d+:\d+(?:\.\d+)?\]/g) || [];
        var plain = line.replace(/\[\d+:\d+(?:\.\d+)?\]/g, "").trim();
        tags.forEach(function (tag) {
          var mm = tag.match(/\[(\d+):(\d+(?:\.\d+)?)\]/);
          if (mm) lines.push({ t: parseInt(mm[1], 10) * 60 + parseFloat(mm[2]), text: plain });
        });
      });
      lines.sort(function (a, b) { return a.t - b.t; });
      return lines;
    }

    function renderLyrics() {
      if (!lyricsEl) return;
      var lines = parseLrc(TRACKS[current].lyric);
      if (!lines.length) {
        lyricsEl.innerHTML = '<div class="mp-lyric-empty">暂无歌词</div>';
        return;
      }
      lyricsEl.innerHTML = "";
      lines.forEach(function (ln) {
        var div = document.createElement("div");
        div.className = "mp-lyric-line";
        div.textContent = ln.text;
        lyricsEl.appendChild(div);
      });
    }

    function syncLyrics(time) {
      if (!lyricsEl) return;
      var lines = parseLrc(TRACKS[current].lyric);
      if (!lines.length) return;
      var idx = 0;
      for (var i = 0; i < lines.length; i++) {
        if (time >= lines[i].t) idx = i; else break;
      }
      var nodes = lyricsEl.querySelectorAll(".mp-lyric-line");
      nodes.forEach(function (n, i) { n.classList.toggle("active", i === idx); });
      var activeNode = nodes[idx];
      if (activeNode) {
        activeNode.scrollIntoView({ block: "center", behavior: "smooth" });
      }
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
        coverImg.loading = "lazy";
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
      renderLyrics();
    }

    function openPanel() {
      panel.removeAttribute("hidden");
      fab.setAttribute("aria-expanded", "true");
    }

    function closePanel() {
      panel.setAttribute("hidden", "");
      fab.setAttribute("aria-expanded", "false");
    }

    function togglePanel() {
      if (panel.hasAttribute("hidden")) openPanel(); else closePanel();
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
    fab.addEventListener("click", togglePanel);
    if (closeBtn) closeBtn.addEventListener("click", closePanel);

    // 鼠标悬停自动展开，移出时若未固定则收起
    if (player) {
      player.addEventListener("mouseenter", openPanel);
      player.addEventListener("mouseleave", function () {
        if (!(pinChk && pinChk.checked)) closePanel();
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

    // 简略 / 完整视图切换
    if (modeBtn) {
      modeBtn.addEventListener("click", function () {
        compact = !compact;
        panel.classList.toggle("compact", compact);
        modeBtn.textContent = compact ? "完整" : "简略";
      });
    }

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
      if (isFinite(audio.duration) && audio.duration > 0) {
        var ratio = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = ratio + "%";
        curEl.textContent = formatTime(audio.currentTime);
        durEl.textContent = formatTime(audio.duration);
      }
      syncLyrics(audio.currentTime);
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
