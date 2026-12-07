/**
 * 悬浮黑胶音乐播放器（本地音源版 · 毛玻璃）
 * 曲目在 TRACKS 数组里配置，后续加歌只需加 { title, artist, file, cover, lyric }。
 */
(function () {
  "use strict";

  var TRACKS = [
    {
      title: "爱爱爱",
      artist: "方大同",
      album: "爱爱爱 This Love",
      file: "ai-ai-ai.mp3",
      cover: "cover-ai-ai-ai.jpg",
      lyric: `在哪里记载 第一个桃花贼
谁在 哪里典卖 第一支紫玉钗
我在 这里见怪更怪
见过电影里面人家的海 更想去看海
唱过人家的爱 更想找爱
你哭起来 我笑起来
都为了 爱爱爱
有一天翻开辞海找不到爱
花不开 树不摆 还是更畅快
爱 还是会期待
还是觉得孤单太失败 我爱故我在
找到爱 幸福的人 肯不肯躲起来
正在 寂寞的人 能不能站起来
我在 这里陪你无奈
看过小说里面人家等待 更习惯等待
唱过人家的爱 更想找爱
你喊出来 我静下来
都为了 爱爱爱
有一天翻开辞海找不到爱
花不开 树不摆 还是更畅快
爱 还是会期待
还是觉得孤单太失败 我爱故我在
挥不去满天满地的尘埃
买不起满街口袋的品牌
你闷起来 我傻起来 可以爱
会不会整个时代只有一个告白
谁不爱过不存在
不明不白 不分好歹
都为了 爱爱爱
有一天翻开辞海找不到爱
花不开 树不摆 还是更畅快
爱 还是会期待
还是觉得孤单太失败 我爱故我在`
    },
    {
      title: "麦恩莉 (My only)",
      artist: "方大同",
      album: "回到未来",
      file: "mai-enli.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `曾经受过一些伤害
曾经有些看不开
却也胆怯迎接将来
怕爱再卷来
所以我已停止爱
倒也过得挺自在
我的爱 停泊在
无风的海
有点奇怪
天使带你来
叫我期待重新振作起来
别让自己后悔
把眼泪收回
不跟谁 斗苦斗累
感谢你的出现
过去的往事就如烟
在眼前 什么都 不欠
你是下雨时的屋檐
那份爱没时限
幸福就在我们指尖
感动得 模糊了 视线
那憧憬的 一转眼
一瞬间 就能实现
在有生之年
My only girl friend
My only girl friend
曾经有过一些时候
以为所谓的自由
是每个路口往后只有
我一个人走
曾经我以为成熟
是寂寞能够承受
收起了 孤独的
那一双手
有点奇怪
天使带你来
叫我期待重新振作起来
别让自己后悔
把眼泪收回
不跟谁 斗苦斗累
感谢你的出现
过去的往事就如烟
在眼前 什么都 不欠
你是下雨时的屋檐
那份爱没时限
幸福就在我们指尖
感动得 模糊了 视线
那憧憬的 一转眼
一瞬间 就能实现
在有生之年
不知道该怎么说
感谢的话这么多
你就像是救了我
在广阔寂寞漩涡解脱
感谢上天杰作
管结果 是对 是错 是福 是祸
使我 对爱再没那么多疑惑
Oh it's hard to believe it
Oh it's hard to believe it
I don't believe it babe
想不想到原来是你
爱来爱去为了等你
猜不猜到因为有你
爱来爱去有了目的
感谢你的出现
过去的往事就如烟
在眼前 什么都 不欠
你是下雨时的屋檐
那份爱没时限
幸福就在我们指尖
感动得 模糊了 视线
那憧憬的 一转眼
一瞬间 就能实现
在有生之年
My only girl friend
My only girl friend`
    },
    {
      title: "Love Song",
      artist: "方大同",
      album: "未來 Wonderland",
      file: "love-song.mp3",
      cover: "cover-love-song.jpg",
      lyric: `我写了这首歌 是一首简单的
不复杂也不难唱的那一种歌
这不是那种 只剩下那钢琴的歌
也不是那种 不能只是朋友的歌
这不是那种 两个人的故事写在一本小说
那小说里有谁会在花田里犯了错
这就是一首写给你听的一个
Love song 一直想写一首
Love song 你给了我一首
Love song 那DJ会播放
这也许会上榜
不过我只想写出一首
Love song 一直想写一首
Love song 你给了我一首
你就像那夏天的凉风
吹过我的面孔 情翔飞
在我心底 你就是我第一
想说爱你
我写了这首歌 是一首简单的
不复杂也不难唱的那一种歌
这不是那种 童话里会遇见的歌
也不是那种 真真切切爱我的歌
这不是那种 两个人的故事写在一本小说
那小说里有谁陪她看流星再降落
这就是一首写给你听的一个
Love song 一直想写一首
Love song 你给了我一首
Love song 那DJ会播放
这也许会上榜
不过我只想写出一首
Love song 一直想写一首
Love song 你给了我一首
你就像那夏天的凉风
吹过我的面孔 情翔飞
在我心底 你就是我第一
想说爱你
如果你是一幅画
你会是最珍贵的一幅画
如果那画家是梵高的话
有何贵人前来有钱花
个个向你求嫁
梵高他说 你们都该回家
又或者你是 melody 就是最动听
所有的人都会跟着你齐唱
就算在夜晚 你的星太亮
让我忘了月亮代表我的
Love song 你给了我一首
Love song 那DJ会播放
这也许会上榜
不过我只想写出一首
Love song 一直想写一首
Love song 你给了我一首
Love 你就像那夏天的凉风
吹过我的 情翔飞
在我心底 你就是我第一`
    },
    {
      title: "雨天",
      artist: "孙燕姿",
      album: "My Story, Your Song",
      file: "yutian.mp3",
      cover: "cover-yutian.jpg",
      lyric: `站在十字路的交点
该怎么走 我却只想回头
除了你给的伞 我再也没有
别的借口 去拥有你的什么
你能体谅我有雨天
偶尔胆怯你都了解
过去那些 大雨落下的瞬间
我突然发现
谁能体谅我的雨天
所以情愿回你身边
此刻脚步会慢一些
如此坚决 你却越来越远
牵手和分手来自同一双手
做回朋友 我却悔恨不懂挽留
你能体谅我有雨天
偶尔胆怯你都了解
过去那些 大雨落下的瞬间
我突然发现
谁能体谅我的雨天
所以情愿回你身边
此刻脚步会慢一些
如此坚决 你却越来越远
是否太晚 路已走远
我的眼眶泪太满 走不回你身边
你能体谅我有雨天
偶尔胆怯你都了解
过去那些 大雨落下的瞬间
我突然发现
谁能体谅 我的雨天
此刻脚步会慢一些
如此坚决 你却越来越远`
    },
    {
      title: "关于爱的定义",
      artist: "方大同",
      album: "回到未来",
      file: "guanyuaide.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `LOVE 用色彩最美丽
用歌声最甜蜜无法形容
爱情流动在你走过的空气里
多么爱你
只要 天空开始下雨
想念在心里就漫漫而来
在熟悉却寂寞的城市 爱如此的迂回
是还要等多久 好近又好远
现在的我该如何 能走进你最深的心
要多久 有些花会晚开
多久 有些人要等待
多久 为了你一句话 Baby
那一句话 Baby
要等多久 痴心像个小孩
多久 每天都在期待
有时候 转一个弯的幸福
才是最真的幸福
当 天空开始下雨
想念在心里就漫漫而来
在熟悉却寂寞的城市 爱如此的迂回
是还要等多久 好近又好远
现在的我该如何 能走进你最深的心
要多久 有些花会晚开
多久 有些人要等待
多久 为了你一句话 Baby
那一句话 Baby
要等多久 痴心像个小孩
多久 每天都在期待
有时候 转一个弯的幸福
才是最真的幸福
爱是没有回头的路
关于爱的定义模糊
就算最后受了伤害 不在乎
不在乎 BABY 你就是最甜蜜
是又痛又傻
我的心 都不会退 只是爱你
My heart 并无所求
要多久 有些花会晚开
多久 有些人要等待
多久 为了你一句话 Baby
那一句话 Baby
要等多久 痴心像个小孩
多久 每天都在期待
有时候 转一个弯的幸福
才是最真的幸福`
    },
    {
      title: "Welcome To New York",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "welcome-new-york.mp3",
      cover: "cover-1989.jpg",
      lyric: `Walking through a crowd
The village is aglow
Kaleidoscope of loud heartbeats under coats
Everybody here wanted something more
Searching for a sound we hadn't heard before
And it said
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
It's a new soundtrack I could dance to this beat, beat
Forevermore
The lights are so bright
But they never blind me, me
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
When we first dropped our bags
On apartment floors
Took our broken hearts
Put them in a drawer
Everybody here was someone else before
And you can want who you want
Boys and boys and girls and girls
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
It's a new soundtrack I could dance to this beat, beat
Forevermore
The lights are so bright
But they never blind me, me
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
Like any great love
It keeps you guessing
Like any real love
It's ever changing
Like any true love
It drives you crazy
But you know you wouldn't change Anything, anything, anything…
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
Welcome to New York
It's been waiting for you
Welcome to New York
Welcome to New York
It's a new soundtrack I could dance to this beat
The lights are so bright
But they never blind me
(Welcome to New York) new soundtrack
It's been waiting for you
(Welcome to New York) The lights are so bright
But they never blind me
(Welcome to New York) so bright
But they never blind me
(Welcome to New York)`
    },
    {
      title: "Style",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "style.mp3",
      cover: "cover-1989.jpg",
      lyric: `Midnight, you come and pick me up, no headlights
Long drive, could end in burning flames or paradise
Fade into view, oh,
It's been a while since I have even heard from you
(Heard from you)
I should just tell you to leave 'cause I
Know exactly where it leads but I
Watch it go round and round each time
You got that James Dean daydream look in your eye
And I got that red lip, classic thing that you like
And when we go crashing down, we come back every time
'Cause we never go out of style, we never go out of style
You've got that long hair slick back, white t-shirt
And I got that good girl faith and a tight little skirt
And when we go crashing down, we come back every time
'Cause we never go out of style, we never go out of style
So it goes, he can't keep his wild eyes on the road
Takes me home, lights are off he's taking off his coat
(Hm yeah)
I say "I've heard that you've been out and about with some other girl"
(Some other girl)
He says "What you've heard is true but I
Can't stop thinking about you and I."
I said "I've been there too a few times"
'Cause you got that James Dean daydream look in your eye
And I got that red lip, classic thing that you like
And when we go crashing down, we come back every time
'Cause we never go out of style, we never go out of style
You've got that long hair slick back, white t-shirt
And I got that good girl faith and a tight little skirt
(A tight little skirt)
And when we go crashing down, we come back every time
'Cause we never go (We never go) out of style, we never go out of style
Take me home
Just take me home
Yeah just take me home, oh
(Out of style) You got that James Dean daydream look in your eye
And I got that red lip, classic thing that you like
And when we go crashing down, we come back every time
'Cause we never go out of style, we never go out of style`
    },
    {
      title: "Blank Space",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "blank-space.mp3",
      cover: "cover-1989.jpg",
      lyric: `Nice to meet you, where you been?
I could show you incredible things
Magic, madness, heaven, sin
Saw you there and I thought
Oh my God, look at that face
You look like my next mistake
Love's a game, wanna play?
New money, suit and tie
I can read you like a magazine
Ain't it funny, rumors fly
And I know you heard about me
So hey, let's be friends
I'm dying to see how this one ends
Grab your passport and my hand
I can make the bad guys good for a weekend
So it's gonna be forever
Or it's gonna go down in flames
You can tell me when it's over
If the high was worth the pain
Got a long list of ex-lovers
They'll tell you I'm insane
'Cause you know I love the players
And you love the game
'Cause we're young and we're reckless
We'll take this way too far
It'll leave you breathless
Or with a nasty scar
Got a long list of ex-lovers
They'll tell you I'm insane
But I've got a blank space, baby
And I'll write your name
Cherry lips, crystal skies
I could show you incredible things
Stolen kisses, pretty lies
You're the King, baby, I'm your Queen
Find out what you want
Be that girl for a month
Wait, the worst is yet to come, oh no
Screaming, crying, perfect storms
I can make all the tables turn
Rose garden filled with thorns
Keep you second guessing like
"Oh my God, who is she?"
I get drunk on jealousy
But you'll come back each time you leave
'Cause, darling, I'm a nightmare dressed like a daydream
So it's gonna be forever
Or it's gonna go down in flames
You can tell me when it's over
If the high was worth the pain
Got a long list of ex-lovers
They'll tell you I'm insane
'Cause you know I love the players
And you love the game
'Cause we're young and we're reckless
We'll take this way too far
It'll leave you breathless
Or with a nasty scar
Got a long list of ex-lovers
They'll tell you I'm insane
But I've got a blank space, baby
And I'll write your name
Boys only want love if it's torture
Don't say I didn't say, I didn't warn ya
Boys only want love if it's torture
Don't say I didn't say, I didn't warn ya
So it's gonna be forever
Or it's gonna go down in flames
You can tell me when it's over
If the high was worth the pain
Got a long list of ex-lovers
They'll tell you I'm insane
'Cause you know I love the players
And you love the game
'Cause we're young and we're reckless
We'll take this way too far
It'll leave you breathless
Or with a nasty scar
Got a long list of ex-lovers
They'll tell you I'm insane
But I've got a blank space, baby
And I'll write your name`
    },
    {
      title: "太聪明",
      artist: "陈绮贞",
      album: "Groupies 吉他手",
      file: "taicongming.mp3",
      cover: "cover-groupies.jpg",
      lyric: `总以为谜一般难懂的我
在你了解了以后
其实也没什么
我总是忽冷又忽热
隐藏我的感受
只是怕爱你的心被你看透
猜的没错想得太多
不会有结果
被你看穿了以后
我更无处可躲
我开始后悔不应该太聪明的卖弄
只是怕亲手将我的真心葬送
我猜着你的心
要再一次确定
遥远的距离都是因为太过聪明
要猜着你的心
要再一次确定
混乱的思绪都是因为
太想靠近你
猜的没错想得太多
不会有结果
被你看穿了以后
我更无处可躲
我开始后悔不应该
太聪明的卖弄
只是怕亲手将我的真心葬送
我猜着你的心
要再一次确定
遥远的距离
都是因为太过聪明
要猜着你的心
要再一次确定
混乱的思绪
都是因为太想靠近你
猜的没错想得太多
不会有结果
被你看穿了以后
我更无处可躲
我开始后悔不应该
太聪明的卖弄
只是怕亲手将我的真心葬送
只是怕亲手将我的真心葬送
我开始后悔不应该
太聪明的卖弄
只是怕亲手将我的真心葬送`
    }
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
    var modeModeBtn = $("mp-mode");
    var modeModeIcon = $("mp-mode-icon");
    var searchEl = $("mp-search");
    var albumsEl = $("mp-albums");

    if (!audio || !fab || !panel) return;

    var audioBase = (window.MP_BASE || "/assets") + "/audio/";
    var coverBase = (window.MP_BASE || "/assets") + "/images/covers/";
    var current = 0;
    var compact = true;
    var query = "";
    var albumFilter = "all";
    var STATE_KEY = "mp-player-state-v1";
    var lastSave = 0;

    var MODES = ["list", "single", "random"];
    var MODE_META = {
      list: { icon: "fa-repeat", title: "列表循环" },
      single: { icon: "fa-repeat", title: "单曲循环", one: true },
      random: { icon: "fa-shuffle", title: "随机播放" }
    };
    var mode = "list";

    var spinRaf = null;
    var discAngle = 0;
    function spinStep() {
      discAngle += 0.55;
      disc.style.transform = "rotate(" + discAngle + "deg)";
      spinRaf = requestAnimationFrame(spinStep);
    }
    function startSpin() {
      if (spinRaf == null) spinRaf = requestAnimationFrame(spinStep);
    }
    function stopSpin() {
      if (spinRaf != null) { cancelAnimationFrame(spinRaf); spinRaf = null; }
    }

    function formatTime(sec) {
      if (!isFinite(sec) || isNaN(sec)) return "0:00";
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" + s : s);
    }

    function saveState() {
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify({
          current: current,
          volume: parseFloat(volumeEl.value) || audio.volume,
          mode: mode,
          time: audio.currentTime || 0,
          playing: !audio.paused
        }));
      } catch (e) { /* 隐私模式等场景下忽略 */ }
    }

    function loadState() {
      try {
        var raw = localStorage.getItem(STATE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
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

    function hasLrcTag(text) { return /\[\d+:\d+/.test(text || ""); }

    function renderLyrics() {
      if (!lyricsEl) return;
      var text = TRACKS[current].lyric || "";
      if (!text.trim()) {
        lyricsEl.innerHTML = '<div class="mp-lyric-empty">暂无歌词</div>';
        lyricsEl.classList.remove("has-lrc", "plain");
        return;
      }
      var hasTag = hasLrcTag(text);
      lyricsEl.classList.toggle("has-lrc", hasTag);
      lyricsEl.classList.toggle("plain", !hasTag);
      lyricsEl.innerHTML = "";
      var lines = hasTag ? parseLrc(text) : text.split(/\r?\n/).filter(function (l) { return l.trim(); });
      lines.forEach(function (ln) {
        var div = document.createElement("div");
        div.className = "mp-lyric-line";
        div.textContent = typeof ln === "string" ? ln : ln.text;
        lyricsEl.appendChild(div);
      });
    }

    function syncLyrics(time) {
      if (!lyricsEl) return;
      var text = TRACKS[current].lyric || "";
      if (!hasLrcTag(text)) return; // 纯文本歌词不做逐句高亮
      var lines = parseLrc(text);
      if (!lines.length) return;
      var idx = 0;
      for (var i = 0; i < lines.length; i++) {
        if (time >= lines[i].t) idx = i; else break;
      }
      var nodes = lyricsEl.querySelectorAll(".mp-lyric-line");
      nodes.forEach(function (n, i) {
        n.classList.toggle("active", i === idx);
        n.classList.toggle("neighbor", i === idx - 1 || i === idx + 1);
      });
      var activeNode = nodes[idx];
      if (activeNode) activeNode.scrollIntoView({ block: "center", behavior: "smooth" });
    }

    function sortedTracks() {
      return TRACKS.map(function (t, origIndex) { return { t: t, origIndex: origIndex }; })
        .sort(function (a, b) {
          var ka = (a.t.artist || "") + "|" + (a.t.album || "") + "|" + (a.t.title || "");
          var kb = (b.t.artist || "") + "|" + (b.t.album || "") + "|" + (b.t.title || "");
          return ka.localeCompare(kb, "zh-Hans-CN");
        });
    }

    function visibleTracks() {
      var q = query.trim().toLowerCase();
      return sortedTracks().filter(function (item) {
        var t = item.t;
        if (albumFilter !== "all" && t.album !== albumFilter) return false;
        if (q) {
          var hay = (t.title + " " + t.artist + " " + (t.album || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function makeChip(label, value) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mp-chip" + (albumFilter === value ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", function () {
        albumFilter = value;
        renderAlbums();
        renderList();
      });
      return b;
    }

    function renderAlbums() {
      if (!albumsEl) return;
      albumsEl.innerHTML = "";
      var albums = [];
      TRACKS.forEach(function (t) { if (albums.indexOf(t.album) === -1) albums.push(t.album); });
      albums.sort(function (a, b) { return a.localeCompare(b, "zh-Hans-CN"); });
      albumsEl.appendChild(makeChip("全部", "all"));
      albums.forEach(function (al) { albumsEl.appendChild(makeChip(al, al)); });
    }

    function renderList() {
      if (!listEl) return;
      listEl.innerHTML = "";
      var visible = visibleTracks();
      if (!visible.length) {
        var empty = document.createElement("li");
        empty.className = "mp-empty";
        empty.textContent = "没有匹配的歌曲";
        listEl.appendChild(empty);
        return;
      }
      visible.forEach(function (item) {
        var t = item.t;
        var i = item.origIndex;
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
        var metaSpan = document.createElement("span");
        metaSpan.className = "mp-item-meta";
        metaSpan.textContent = t.artist + " · " + (t.album || "");
        li.appendChild(coverImg);
        li.appendChild(titleSpan);
        li.appendChild(metaSpan);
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
      // 切歌时唱片角度归零，新歌从正常封面角度开始旋转
      discAngle = 0;
      if (disc) disc.style.transform = "rotate(0deg)";
      renderList();
      renderLyrics();
      saveState();
    }

    function openPanel() {
      panel.removeAttribute("hidden");
      fab.setAttribute("aria-expanded", "true");
      // 先让元素脱离 hidden，再在下一帧加 open，保证过渡动画真正触发
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          panel.classList.add("open");
        });
      });
    }

    function closePanel() {
      panel.classList.remove("open");
      fab.setAttribute("aria-expanded", "false");
      // 等收起过渡结束后再隐藏，避免下一帧直接消失
      setTimeout(function () {
        if (!panel.classList.contains("open")) panel.setAttribute("hidden", "");
      }, 320);
    }

    function togglePanel() {
      if (panel.classList.contains("open")) closePanel(); else openPanel();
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

    function updateModeIcon() {
      if (!modeModeIcon) return;
      var meta = MODE_META[mode];
      modeModeIcon.className = "fa-solid " + meta.icon;
      if (modeModeBtn) modeModeBtn.title = meta.title;
      var oneBadge = $("mp-mode-one");
      if (oneBadge) oneBadge.classList.toggle("show", !!meta.one);
    }

    function cycleMode() {
      var idx = MODES.indexOf(mode);
      mode = MODES[(idx + 1) % MODES.length];
      updateModeIcon();
      saveState();
    }

    function randomIndex() {
      if (TRACKS.length <= 1) return 0;
      var r;
      do { r = Math.floor(Math.random() * TRACKS.length); } while (r === current);
      return r;
    }

    function handleEnded() {
      if (mode === "single") {
        audio.currentTime = 0;
        audio.play().catch(function () {});
      } else if (mode === "random") {
        loadTrack(randomIndex());
        audio.play().catch(function () {});
      } else {
        nextTrack();
      }
    }

    // ===== 事件绑定 =====
    fab.addEventListener("click", togglePanel);
    if (closeBtn) closeBtn.addEventListener("click", closePanel);

    // 只靠点击开关面板，鼠标悬停不再自动弹出
    playBtn.addEventListener("click", togglePlay);
    prevBtn.addEventListener("click", prevTrack);
    nextBtn.addEventListener("click", nextTrack);
    if (modeModeBtn) modeModeBtn.addEventListener("click", cycleMode);

    volumeEl.addEventListener("input", function () {
      audio.volume = parseFloat(volumeEl.value);
      saveState();
    });

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        query = searchEl.value;
        renderList();
      });
    }

    progress.addEventListener("click", function (e) {
      var rect = progress.getBoundingClientRect();
      var ratio = (e.clientX - rect.left) / rect.width;
      if (isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
    });

    if (modeBtn) {
      modeBtn.addEventListener("click", function () {
        compact = !compact;
        panel.classList.toggle("compact", compact);
        modeBtn.textContent = compact ? "展开" : "收起";
      });
    }

    audio.addEventListener("play", function () {
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
      startSpin();
      saveState();
    });

    audio.addEventListener("pause", function () {
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
      stopSpin();
      saveState();
    });

    audio.addEventListener("timeupdate", function () {
      if (isFinite(audio.duration) && audio.duration > 0) {
        var ratio = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = ratio + "%";
        curEl.textContent = formatTime(audio.currentTime);
        durEl.textContent = formatTime(audio.duration);
      }
      syncLyrics(audio.currentTime);
      var now = Date.now();
      if (now - lastSave > 2000) { lastSave = now; saveState(); }
    });

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", function () {
      console.warn("音频加载失败:", TRACKS[current].file);
    });

    var saved = loadState();
    var startIndex = 0;
    if (saved && Number.isInteger(saved.current) && saved.current >= 0 && saved.current < TRACKS.length) {
      startIndex = saved.current;
    }
    if (saved && MODES.indexOf(saved.mode) !== -1) mode = saved.mode;

    loadTrack(startIndex);
    renderAlbums();
    updateModeIcon();
    panel.classList.add("compact");
    if (modeBtn) modeBtn.textContent = "展开";

    if (saved && isFinite(saved.volume)) {
      audio.volume = saved.volume;
      volumeEl.value = saved.volume;
    } else {
      audio.volume = parseFloat(volumeEl.value);
    }

    // 恢复上次播放进度；若上次正在播放，尝试继续播放（可能被浏览器自动播放策略拦截）
    if (saved && isFinite(saved.time) && saved.time > 0) {
      var seekOnce = function () {
        audio.removeEventListener("loadedmetadata", seekOnce);
        if (isFinite(saved.time)) audio.currentTime = saved.time;
      };
      audio.addEventListener("loadedmetadata", seekOnce);
    }
    if (saved && saved.playing) {
      audio.play().catch(function () { /* 自动播放被拦截时静默停留 */ });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
