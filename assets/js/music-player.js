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
      lyric: `[00:16.04]在哪里记载第一个
[00:19.80]桃花贼
[00:22.43]谁在哪里典卖第一支
[00:26.98]紫玉钗
[00:29.79]我在这里见怪更怪
[00:36.07]见过电影里面人家的海
[00:39.13]更想去看海
[00:41.16]唱过人家的爱更想找爱
[00:44.04]你哭起来我笑起来
[00:47.68]都为了 爱爱爱
[00:51.05]有一天翻开辞海找不到爱
[00:56.02]花不开树不摆还是更畅快
[00:59.63]爱还是会期待
[01:02.13]还是觉得孤单太失败 woo
[01:06.83]我爱故我在
[01:18.83]woo...... yeah......
[01:27.81]找到爱幸福的人肯不肯
[01:32.16]躲起来
[01:34.96]正在寂寞的人能不能
[01:39.47]站起来
[01:42.36]我在这里陪你无奈 yeah
[01:48.62]看过小说里面人家等待
[01:51.63]更习惯等待
[01:53.53]唱过人家的爱更想找爱
[01:56.61]你喊出来我静下来
[02:00.31]都为了 爱爱爱
[02:03.46]有一天翻开辞海找不到爱
[02:08.56]花不开树不摆还是更畅快
[02:12.06]爱还是会期待
[02:14.60]还是觉得孤单太失败 woo
[02:19.45]我爱故我在
[02:24.64]挥不出满天满地的尘埃
[02:28.03]买不起满街口袋的品牌
[02:31.80]你闷起来我傻起来可以爱
[02:36.96]会不会整个时代
[02:38.85]只有一个告白
[02:40.47]谁不爱过不存在
[02:45.31]不明不白不分好歹
[02:49.01]都为了 爱爱爱
[02:52.36]有一天翻开辞海找不到爱
[02:57.26]花不开树不摆还是更畅快
[03:00.92]爱还是会期待
[03:03.48]还是觉得孤单太失败 woo
[03:08.28]我爱故我在
[03:12.64]ye...... ho......`
    },
    {
      title: "麦恩莉 (My only)",
      artist: "方大同",
      album: "回到未来",
      file: "mai-enli.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:01.59]曾经受过一些伤害
[00:03.54]曾经有些看不开
[00:05.72]却也胆怯迎接将来
[00:07.66]怕爱再卷来
[00:09.75]所以我已停止爱
[00:11.79]倒也过得挺自在
[00:13.85]我的爱 停泊在
[00:15.87]无风的海
[00:18.01]有点奇怪
[00:19.58]天使带你来
[00:22.00]叫我期待重新振作起来
[00:25.47]别让自己后悔
[00:27.74]把眼泪收回
[00:30.05]不跟谁 斗苦斗累
[00:32.75]感谢你的出现
[00:36.24]过去的往事就如烟
[00:40.05]在眼前 甚么都 不欠
[00:44.25]你是下雨时的屋檐
[00:48.48]那份爱没时限
[00:52.33]幸福就在我们指尖
[00:56.39]感动得 模糊了 视线
[01:00.27]那憧憬的 一转眼
[01:02.64]一瞬间 就能实现
[01:05.28]在有生之年
[01:09.83]My only girl friend
[01:13.88]My only girl friend
[01:27.01]曾经有过一些时候
[01:29.08]以为所谓的自由
[01:30.89]是每个路口往后只有
[01:32.87]我一个人走
[01:35.23]曾经我以为成熟
[01:37.12]是寂寞能够承受
[01:39.21]收起了 孤独的
[01:41.30]那一双手
[01:43.34]有点奇怪
[01:44.90]天使带你来
[01:47.16]叫我期待重新振作起来
[01:50.95]别让自己后悔
[01:53.02]把眼泪收回
[01:55.37]不跟谁 斗苦斗累
[01:58.11]感谢你的出现
[02:01.79]过去的往事就如烟
[02:05.66]在眼前 甚么都 不欠
[02:09.54]你是下雨时的屋檐
[02:13.75]那份爱没时限
[02:17.80]幸福就在我们指尖
[02:21.96]感动得 模糊了 视线
[02:25.78]那憧憬的 一转眼
[02:28.05]一瞬间 就能实现
[02:30.73]在有生之年
[02:36.80]不知道该怎么说
[02:38.84]感谢的话这么多
[02:40.66]你就像是救了我
[02:42.42]在广阔寂寞漩涡解脱
[02:47.51]感谢上天杰作
[02:51.72]管结果 是对 是错 是福 是祸
[02:56.99]使我 对爱再没那么多疑惑
[03:03.35]Oh it's hard to believe it
[03:09.91]Oh it's hard to believe it
[03:21.39]I dont believe it babe
[03:25.80]想不想到原来是你
[03:29.44]爱来爱去为了等你
[03:33.14]猜不猜到因为有你
[03:37.37]爱来爱去有了目的
[03:40.23]感谢你的出现
[03:43.25]过去的往事就如烟
[03:47.49]在眼前 甚么都 不欠
[03:51.42]你是下雨时的屋檐
[03:55.43]那份爱没时限
[03:59.51]幸福就在我们指尖
[04:03.59]感动得 模糊了 视线
[04:07.46]那憧憬的 一转眼
[04:09.79]一瞬间 就能实现
[04:12.35]在有生之年
[04:16.80]My only girl friend
[04:21.03]My only girl friend`
    },
    {
      title: "Love Song",
      artist: "方大同",
      album: "未來 Wonderland",
      file: "love-song.mp3",
      cover: "cover-love-song.jpg",
      lyric: `[00:21.87]我写了这首歌 是一首简单的
[00:30.15]不复杂也不难唱的那一种歌
[00:36.80]这不是那种
[00:38.07]只剩下那钢琴的歌
[00:40.91]也不是那种
[00:42.25]不能只是朋友的歌
[00:45.06]这不是那种
[00:46.46]两个人的故事写在一本小说
[00:50.31]那小说里有谁会在花田里犯了错
[00:54.27]这就是一首写给你听的一个
[00:58.99]Love song 一直想写一首
[01:03.08]Love song 你给了我一首
[01:07.19]Love song 那DJ会播放
[01:11.10]这也许会上榜
[01:13.10]不过我只想写出一首
[01:15.53]Love song 一直想写一首
[01:19.70]Love song 你给了我一首
[01:24.51]你就像那夏天的凉风
[01:27.59]吹过我的面孔 情翔飞
[01:31.88]在我心底 你就是我第一
[01:37.45]想说爱你
[01:43.47]我写了这首歌 是一首简单的
[01:51.60]不复杂也不难唱的那一种歌
[01:58.32]这不是那种
[01:59.55]童话里会遇见的歌
[02:02.33]也不是那种
[02:03.51]真真切切爱我的歌
[02:06.49]这不是那种
[02:07.68]两个人的故事写在一本小说
[02:11.72]那小说里有谁陪她看流星再降落
[02:15.70]这就是一首写给你听的一个
[02:20.38]Love song 一直想写一首
[02:24.37]Love song 你给了我一首
[02:28.73]Love song 那DJ会播放
[02:32.56]这也许会上榜
[02:34.52]不过我只想写出一首
[02:37.07]Love song 一直想写一首
[02:41.17]Love song 你给了我一首
[02:45.86]你就像那夏天的凉风
[02:48.92]吹过我的面孔 情翔飞
[02:53.22]在我心底 你就是我第一
[02:58.86]想说爱你
[03:01.49]如果你是一幅画
[03:03.94]你会是最珍贵的一幅画
[03:07.40]如果那画家是梵高的话
[03:10.65]有何贵人前来有钱花
[03:14.09]个个向你求嫁
[03:15.97]梵高他说 你们都该回家
[03:19.21]又或者你是 melody 就是最动听
[03:23.19]所有的人都会跟着你齐唱
[03:26.70]就算在夜晚 你的星太亮
[03:30.43]让我忘了月亮代表我的
[03:39.86]Love song 你给了我一首
[03:43.86]Love song 那DJ会播放
[03:47.64]这也许会上榜
[03:49.70]不过我只想写出一首
[03:53.36]Love song 一直想写一首
[03:57.49]Love song 你给了我一首
[04:01.79]Love 你就像那夏天的凉风
[04:05.31]吹过我的 情翔飞
[04:09.83]在我心底 你就是我第一`
    },
    {
      title: "雨天",
      artist: "孙燕姿",
      album: "My Story, Your Song",
      file: "yutian.mp3",
      cover: "cover-yutian.jpg",
      lyric: `[00:17.85]站在十字路的交点
[00:24.47]该怎么走
[00:28.49]我却只想回头
[00:34.35]除了你给的伞
[00:37.53]我再也没有
[00:41.21]别的借口
[00:43.18]去拥有你的什么
[00:49.49]你能体谅
[00:51.51]我有雨天
[00:53.94]偶尔胆怯
[00:55.76]你都了解
[00:58.03]过去那些大雨
[01:00.86]落下的瞬间
[01:03.43]我突然发现
[01:06.36]谁能体谅
[01:08.33]我的雨天
[01:10.50]所以情愿
[01:12.37]回你身边
[01:14.69]此刻脚步会慢一些
[01:18.83]如此坚决
[01:22.87]你却越来越远
[01:43.48]牵手和分手
[01:45.99]来自同一双手
[01:50.23]做回朋友
[01:52.05]我却悔恨不懂挽留
[01:58.20]你能体谅
[02:00.38]我有雨天
[02:02.66]偶尔胆怯
[02:04.53]你都了解
[02:06.75]过去那些大雨
[02:09.52]落下的瞬间
[02:12.16]我突然发现
[02:15.03]谁能体谅
[02:16.95]我的雨天
[02:19.13]所以情愿
[02:20.99]回你身边
[02:23.37]此刻脚步
[02:25.38]会慢一些
[02:27.34]如此坚决
[02:31.49]你却越来越远
[02:35.99]是否太晚
[02:40.19]路已走远
[02:42.20]我的眼眶泪太满
[02:45.29]走不回你身边
[02:48.62]你能体谅
[02:50.68]我有雨天
[02:52.75]偶尔胆怯
[02:54.62]你都了解
[02:56.84]过去那些大雨
[02:59.67]落下的瞬间
[03:02.20]我突然发现
[03:05.18]谁能体谅
[03:09.07]我的雨天
[03:13.21]此刻脚步
[03:15.28]会慢一些
[03:17.16]如此坚决
[03:23.76]你却越来越远`
    },
    {
      title: "关于爱的定义",
      artist: "方大同",
      album: "回到未来",
      file: "guanyuaide.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:15.36]LOVE 用色彩最美丽
[00:20.48]用歌声最甜蜜无法形容
[00:25.34]爱情流动在你走过的空气里
[00:31.27]多么爱你
[00:33.20]只要 天空开始下雨
[00:38.82]想念在心里就漫漫而来
[00:43.75]在熟悉却寂寞的城市 爱如此的迂回
[00:50.80]是还要等多久 好近又好远
[00:54.86]现在的我该如何 能走进你最深的心
[01:02.72]要多久 有些花会晚开
[01:06.90]多久 有些人要等待
[01:10.52]多久 为了你一句话 Baby
[01:14.89]那一句话 Baby
[01:17.01]要等多久 痴心像个小孩
[01:21.38]多久 每天都在期待
[01:25.19]有时候 转一个弯的幸福
[01:30.62]才是最真的幸福
[01:36.73]当 天空开始下雨
[01:41.66]想念在心里就漫漫而来
[01:46.47]在熟悉却寂寞的城市 爱如此的迂回
[01:53.58]是还要等多久 好近又好远
[01:57.95]现在的我该如何 能走进你最深的心
[02:05.37]要多久 有些花会晚开
[02:09.55]多久 有些人要等待
[02:13.24]多久 为了你一句话 Baby
[02:17.73]那一句话 Baby
[02:19.85]要等多久 痴心像个小孩
[02:24.34]多久 每天都在期待
[02:28.21]有时候 转一个弯的幸福
[02:33.02]才是最真的幸福
[02:38.26]爱是没有回头的路
[02:42.13]关于爱的定义模糊
[02:45.64]就算最后受了伤害 不在乎
[02:51.88]不在乎 BABY 你是最甜蜜
[02:55.19]是又痛又傻
[02:57.43]我的心 都不会退 只是爱你
[03:02.49]My heart 并无所求
[03:23.13]要多久 有些花会晚开
[03:26.94]多久 有些人要等待
[03:30.68]多久 为了你一句话 Baby
[03:35.11]那一句话 Baby
[03:37.41]要等多久 痴心像个小孩
[03:41.66]多久 每天都在期待
[03:45.78]有时候 转一个弯的幸福
[03:50.59]才是最真的幸福`
    },
    {
      title: "Welcome To New York",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "welcome-new-york.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:40.44]Searching for a sound we haven't heard before.
[00:28.35]Walking through a crowd, the village is a globe.
[00:32.16]Kaleidoscopes of loud heartbeats under coats.
[00:36.27]Everybody here wanted something more,
[00:44.01]And it said welcome to New York, It's been waiting for you
[00:48.66]Welcome to New York, welcome to New York
[00:52.71]Welcome to New York, it's been waiting for you
[00:56.78]Welcome to New York, welcome to New York.
[01:01.58]It's a new soundtrack I can dance to this beat,
[01:08.59]forevermore.
[01:09.12]The light are so bright but they never blind me, me.
[01:17.56]Welcome to New York, it's been waiting for you
[01:21.38]Welcome to New York, welcome to New York
[01:27.64]When we first dropped our bags on apartment floors,
[01:31.69]took our broken hearts, put them in a drawer.
[01:35.97]Everybody here was someone else before,
[01:39.27]And you can want who you want,
[01:42.23]boys & boys and girls & girls.
[01:44.57]Welcome to New York, it's been waiting for you.
[01:48.11]Welcome to New York, welcome to New York.
[01:52.22]Welcome to New York, it's been waiting for you.
[01:56.23]Welcome to New York, welcome to New York.
[02:01.14]It's a new soundtrack I can dance to this beat,
[02:08.07]forevermore.
[02:08.90]The light are so bright but they never blind me, me.
[02:16.94]Welcome to New York (New York), it's been waiting for you
[02:20.83]Welcome to New York, Welcome to New York
[02:25.60]Like any great love, it keeps you guessing.
[02:29.40]Like any real love, it's ever changing.
[02:33.53]Like any true love, it drives you crazy.
[02:37.55]But you know you wouldn't change, anything, anything,
[02:41.11]Anything..
[02:45.77]Welcome to New York, it's been waiting for you
[02:49.57]Welcome to New York, welcome to New York
[02:53.71]Welcome to New York, it's been waiting for you
[02:57.77]Welcome to New York, welcome to New York
[03:02.70]It's a new soundtrack I can dance to this beat,
[03:07.25]The lights are so bright but they never blind me.
[03:10.71]Welcome to New York.
[03:12.03]New soundtrack, it's been waiting for you
[03:14.24]Welcome to New York.
[03:15.81]The lights are so bright but they never blind me.
[03:18.61]Welcome to New York.
[03:20.05]So bright, they never blind me.
[03:22.80]Welcome to New York.
[03:25.86]Welcome to New York`
    },
    {
      title: "Style",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "style.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:20.470]Midnight, you come and pick me up
[00:25.150] no headlight
[00:30.080]Long drive, could end in burning flames or paradise
[00:40.190]Fade into view, it's been a while since I have been heard from you
[00:51.550]I should just tell you to leave cause I
[00:53.980]Know exactly where it leads but I
[00:56.290]Watch us go round and round each time
[00:59.420]You got that James Dean day dream look in your eye
[01:04.950]And I got that red lip classic thing that you like
[01:09.940]And when we go crashing down, we come back in every time.
[01:14.830]Cause we never go out of style
[01:17.540]We never go out of style
[01:20.070]You got that long hair, slicked back, white t-shirt.
[01:25.160]And I got that good girl faith and a tight little skirt
[01:29.990]And when we go crashing down, we come back in every time.
[01:35.000]Cause we never go out of style
[01:37.660]We never go out of style.
[01:40.660]So it goes
[01:42.570]He can't keep his wild eyes on the road
[01:51.030]Takes me home
[01:53.630]Lights are off, he's taking off his coat
[02:00.840]I say I heard that you been out and about with some other girl
[02:08.310]Some other girl
[02:11.670]He says, what you've heard it's true but I
[02:14.630]Can't stop thinking about you and I
[02:17.180]I said I've been there too a few times
[02:20.360]Cause You got that James Dean day dream look in your eye
[02:25.600]And I got that red lip classic thing that you like
[02:30.530]And when we go crashing down, we come back in every time.
[02:35.580]Cause we never go out of style
[02:38.360]We never go out of style
[02:40.990]You got that long hair, slicked back, white t-shirt.
[02:45.710]And I got that good girl faith and a tight little skirt
[02:50.700]And when we go crashing down, we come back in every time.
[02:55.790]Cause we never go out of style
[02:58.450]We never go out of style.
[03:01.150]Take me home
[03:06.190]Just take me home
[03:11.260]Just take me home
[03:21.530]You got that James Dean day dream look in your eye
[03:26.110]And I got that red lip classic thing that you like
[03:31.110]And when we go crashing down, we come back in every time.
[03:36.190]Cause we never go out of style
[03:38.950]We never go out of style`
    },
    {
      title: "Blank Space",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "blank-space.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:05.58]Nice to meet you where you been
[00:08.04]I could show you incredible things
[00:10.66]Magic madness heaven sin
[00:13.08]Saw you there and I thought
[00:15.08]Oh my God look at that face
[00:17.50]You look like my next mistake
[00:20.02]Love's a game wanna play
[00:25.65]New money suit and tie
[00:28.19]I can read you like a magazine
[00:30.68]Ain't it funny rumors fly
[00:33.15]And I know you heard about me
[00:35.36]So hey let's be friends
[00:37.41]I'm dying to see how this one ends
[00:40.00]Grab your passport and my hand
[00:42.49]I can make the bad guys good for a weekend
[00:45.40]So it's gonna be forever
[00:47.81]Or it's gonna go down in flames
[00:50.35]You can tell me when it's over
[00:52.79]If the high was worth the pain
[00:55.37]Got a long list of ex-lovers
[00:57.85]They'll tell you I'm insane
[01:00.35]'Cause you know I love the players
[01:02.90]And you love the game
[01:05.35]'Cause we're young and we're reckless
[01:07.80]We'll take this way too far
[01:10.33]It'll leave you breathless
[01:12.83]Or with a nasty scar
[01:15.35]Got a long list of ex-lovers
[01:17.78]They'll tell you I'm insane
[01:20.33]But I've got a blank space baby
[01:24.00]And I'll write your name
[01:30.63]Cherry lips crystal skies
[01:33.13]I could show you incredible things
[01:35.59]Stolen kisses pretty lies
[01:38.15]You're the King baby I'm your Queen
[01:40.35]Find out what you want
[01:42.55]Be that girl for a month
[01:45.04]Wait the worst is yet to come oh no
[01:50.60]Screaming crying perfect storms
[01:53.11]I can make all the tables turn
[01:55.61]Rose garden filled with thorns
[01:58.14]Keep you second guessing like
[02:00.10]Oh my God who is she
[02:02.50]I get drunk on jealousy
[02:04.92]But you'll come back each time you leave
[02:07.40]'Cause darling
[02:07.89]I'm a nightmare dressed like a daydream
[02:10.34]So it's gonna be forever
[02:12.87]Or it's gonna go down in flames
[02:15.38]You can tell me when it's over
[02:17.84]If the high was worth the pain
[02:20.31]Got a long list of ex-lovers
[02:22.77]They'll tell you I'm insane
[02:25.33]'Cause you know I love the players
[02:27.83]And you love the game
[02:30.41]'Cause we're young and we're reckless
[02:32.84]We'll take this way too far
[02:35.37]It'll leave you breathless
[02:37.83]Or with a nasty scar
[02:40.34]Got a long list of ex-lovers
[02:42.84]They'll tell you I'm insane
[02:45.56]But I've got a blank space baby
[02:48.88]And I'll write your name
[02:50.35]Boys only want love if it's torture
[02:55.19]Don't say I didn't say I didn't warn ya
[03:00.42]Boys only want love if it's torture
[03:05.26]Don't say I didn't say I didn't warn ya
[03:10.33]So it's gonna be forever
[03:12.80]Or it's gonna go down in flames
[03:15.36]You can tell me when it's over
[03:17.78]If the high was worth the pain
[03:20.28]Got a long list of ex-lovers
[03:22.80]They'll tell you I'm insane
[03:25.30]'Cause you know I love the players
[03:27.83]And you love the game
[03:30.34]'Cause we're young and we're reckless
[03:32.83]We'll take this way too far
[03:35.37]It'll leave you breathless
[03:37.83]Or with a nasty scar
[03:40.34]Got a long list of ex-lovers
[03:42.82]They'll tell you I'm insane
[03:45.54]But I've got a blank space baby
[03:49.02]And I'll write your name`
    },
    {
      title: "太聪明",
      artist: "陈绮贞",
      album: "Groupies 吉他手",
      file: "taicongming.mp3",
      cover: "cover-groupies.jpg",
      lyric: `[00:07.67]总以为谜一般难懂的我
[00:14.45]在你了解了以后
[00:18.39]其实也没什么
[00:21.54]我总是忽冷又忽热
[00:25.35]隐藏我的感受
[00:28.71]只是怕爱你的心被你看透
[00:40.34]猜的没错想得太多
[00:43.79]不会有结果
[00:47.14]被你看穿了以后
[00:51.12]我更无处可躲
[00:54.41]我开始后悔不应该 太聪明的卖弄
[01:01.49]只是怕亲手将我的真心葬送
[01:12.69]我猜着你的心
[01:16.51]要再一次确定
[01:20.04]遥远的距离都是因为太过聪明
[01:27.25]要猜着你的心
[01:31.01]要再一次确定
[01:34.68]混乱的思绪都是因为太想靠近你
[01:42.60]猜的没错想得太多
[01:45.07]不会有结果
[01:49.08]被你看穿了以后
[01:52.85]我更无处可躲
[01:56.32]我开始后悔不应该 太聪明的卖弄
[02:03.16]只是怕亲手将我的真心葬送
[02:47.48]我猜着你的心
[02:51.03]要再一次确定
[02:54.63]遥远的距离都是因为太过聪明
[03:01.84]要猜着你的心
[03:05.49]要再一次确定
[03:09.09]混乱的思绪都是因为太想靠近你
[03:17.07]猜的没错想得太多
[03:20.35]不会有结果
[03:23.52]被你看穿了以后
[03:27.37]我更无处可躲
[03:30.70]我开始后悔不应该 太聪明的卖弄
[03:37.84]只是怕亲手将我的真心葬送
[03:45.23]只是怕亲手将我的真心葬送
[03:52.90]我开始后悔不应该 太聪明的卖弄
[03:59.65]只是怕亲手将我的真心葬送`
    },
    {
      title: "我不难过",
      artist: "孙燕姿",
      album: "未完成",
      file: "wo-bu-nan-guo.mp3",
      cover: "cover-wo-bu-nan-guo.jpg",
      lyric: `[00:31.30]又站在你家的门口
[00:34.20]我们重复沉默
[00:37.36]这样子单方面的守候
[00:41.28]还能多久
[00:46.68]终于你开口向我述说
[00:49.90]她有多温柔
[00:52.66]虽然你还握着我的手
[00:56.52]但我已不在你心中
[01:01.60]我真的懂你不是喜新厌旧
[01:08.69]是我没有
[01:11.64]陪在你身边当你寂寞时候
[01:17.24]别再看着我
[01:19.42]说着你爱过别太伤痛
[01:23.39]我不难过这不算什么
[01:26.96]只是为什么眼泪会流
[01:29.71]我也不懂
[01:31.03]就让我走让我开始
[01:35.71]享受自由
[01:38.67]回忆很多
[01:41.61]你的影子也会充满我生活
[01:47.11]我并不懦弱你比谁都懂
[01:52.05]虽然寂寞
[01:53.38]这会是我最后的宽容
[02:15.78]终于你开口向我诉说
[02:18.74]她有多温柔
[02:21.59]虽然你还握着我的手
[02:25.31]但我已不在你心中
[02:29.74]我真的懂你不是喜新厌旧
[02:37.13]是我没有陪在你身边
[02:41.71]当你寂寞时候
[02:45.58]别再看着我说着你爱过
[02:50.47]别太伤痛
[02:51.74]我不难过这不算什么
[02:55.38]只是为什么眼泪会流
[02:58.21]我也不懂
[02:59.48]就让我走让我开始享受自由
[03:07.14]回忆很多
[03:10.20]你的影子也会充满我生活
[03:15.54]我并不懦弱你比谁都懂
[03:20.53]虽然寂寞这会是我
[03:25.47]最后的宽容
[03:30.17]抱紧我再抱紧我
[03:33.68]这一份感动
[03:35.27]请你让我留在胸口
[03:37.71]别再说是你的错
[03:41.42]爱到了尽头
[03:42.81]是非对错就让它随风
[03:45.25]忘了所有过得比你快活
[03:53.15]我真的懂你不是喜新厌旧
[04:00.10]是我没有陪在你身边
[04:04.83]当你寂寞时候
[04:08.50]别再看着我说着你爱过
[04:13.49]别太伤痛
[04:15.11]我不难过这不算什么
[04:18.48]只是为什么眼泪会流
[04:21.18]我也不懂
[04:22.60]不要再说或许
[04:26.42]这是最好的结果
[04:30.05]现在分手
[04:33.16]总好过你不爱我
[04:35.29]一拖再拖
[04:38.70]松开你的手离开你左右
[04:43.44]我向前走这会是我
[04:48.53]真正的解脱`
    },
    {
      title: "我怀念的",
      artist: "孙燕姿",
      album: "逆光",
      file: "wo-huainian-de.mp3",
      cover: "cover-wo-huainian-de.jpg",
      lyric: `[00:17.07]我问为什么
[00:18.60]那女孩传简讯给我
[00:24.52]而你为什么
[00:26.20]不解释低着头沉默
[00:30.93]我该相信你很爱我
[00:34.40]不愿意敷衍我
[00:37.87]还是明白
[00:38.89]你已不想挽回什么
[00:46.15]想问为什么
[00:47.73]我不再是你的快乐
[00:53.29]可是为什么
[00:55.02]却苦笑说我都懂了
[00:59.19]自尊常常将人拖着
[01:02.93]把爱都走曲折
[01:06.15]假装了解是怕
[01:08.13]真相太赤裸裸
[01:11.53]狼狈比失去难受
[01:14.12]我怀念的
[01:15.44]是无话不说
[01:17.65]我怀念的
[01:18.82]是一起做梦
[01:21.11]我怀念的
[01:22.38]是争吵以后
[01:24.11]还是想要
[01:25.84]爱你的冲动
[01:28.48]我记得那年生日
[01:31.62]也记得那一首歌
[01:34.88]记得那片星空
[01:37.01]最紧的右手
[01:38.74]最暖的胸口
[01:40.41]谁记得
[01:43.82]谁忘了
[01:56.34]想问为什么
[01:58.07]我不再是你的快乐
[02:03.09]可是为什么
[02:04.97]却苦笑说我都懂了
[02:09.51]自尊常常将人拖着
[02:12.81]把爱都走曲折
[02:15.86]假装了解是怕
[02:18.34]真相太赤裸裸
[02:21.93]狼狈比失去难受
[02:24.07]我怀念的
[02:25.34]是无话不说
[02:27.88]我怀念的
[02:28.89]是一起做梦
[02:30.92]我怀念的
[02:32.20]是争吵以后
[02:33.87]还是想要
[02:35.65]爱你的冲动
[02:38.19]我记得那年生日
[02:41.29]也记得那一首歌
[02:44.75]记得那片星空
[02:46.63]最紧的右手
[02:48.40]最暖的胸口
[02:50.03]谁忘了
[02:51.65]我怀念的
[02:52.82]是无言感动
[02:54.95]我怀念的
[02:56.23]是绝对炽热
[02:58.36]我怀念的
[02:59.58]是你很激动
[03:01.41]求我原谅
[03:03.08]抱得我都痛
[03:05.57]我记得你在背后
[03:08.83]也记得我颤抖着
[03:12.13]记得感觉汹涌
[03:13.96]最美的烟火
[03:15.83]最长的相拥
[03:17.40]谁爱得太自由
[03:20.80]谁过头太远了
[03:24.00]谁要走我的心
[03:27.70]谁忘了那就是承诺
[03:31.20]谁自顾自地走
[03:34.51]谁忘了看着我
[03:37.71]谁让爱变沉重
[03:41.46]谁忘了要给你温柔
[03:49.97]啊
[03:53.58]呼呼
[03:56.73]我怀念的
[03:59.32]我还有想要
[04:01.15]爱你的冲动
[04:03.69]我记得那年生日
[04:07.00]也记得那一首歌
[04:10.15]记得那片星空
[04:12.08]最紧的右手
[04:13.96]最暖的胸口
[04:15.43]我放手
[04:18.97]我让座
[04:22.27]假洒脱
[04:25.17]谁懂我多么不舍得
[04:29.52]太爱了
[04:32.35]所以我
[04:35.88]没有哭
[04:39.18]没有说`
    },
    {
      title: "才二十三",
      artist: "方大同",
      album: "梦想家 The Dreamer",
      file: "cai-ershisan.mp3",
      cover: "cover-cai-ershisan.jpg",
      lyric: `[00:01.17]时间 等不了人
[00:04.51]生活中 一不留神
[00:07.63]转个眼秒杀了
[00:11.95]随秒针蒸发了
[00:18.53]昨天变成了今天
[00:21.90]过去变成了现在
[00:25.09]未来刚才来
[00:29.47]它从何而来
[00:34.72]岁月 眨眼就过了
[00:39.09]瞬间 就那样默默的
[00:42.34]上一次看  才二十三
[00:46.65]现在的日子没有那么简单
[00:51.98]树叶  又要撒落了
[00:56.44]花儿  就快要复活了
[00:59.65]回想以前  没那么累
[01:03.92]现在的白发  和皱纹匹配
[01:08.19]也是一种美
[01:14.73]青春  是一个梦
[01:18.13]人生  如一阵春风
[01:21.14]不经意的飘过
[01:25.51]境界蓦然辽阔
[01:32.11]昨天变成了今天
[01:35.47]过去变成了现在
[01:38.59]未来刚才来
[01:42.83]它从何而来
[01:48.24]岁月 眨眼就过了
[01:52.63]瞬间 就那样默默的
[01:55.85]上一次看  才二十三
[02:00.13]现在的日子没有那么简单
[02:05.45]树叶  又要撒落了
[02:09.93]花儿  就快要复活了
[02:13.23]回想以前  没那么累
[02:17.52]现在的白发  和皱纹匹配
[02:21.74]也是一种美
[02:26.17]放下那 曾经  留下那 痕迹
[02:34.80]前方的你  别忘了自己
[02:43.50]成长是 永远  离别是 空悬
[02:51.79]在千寻之外  我依然存在
[03:01.85]岁月 眨眼就过了
[03:06.28]瞬间 就那样默默的
[03:09.42]上一次看  才二十三
[03:13.60]现在的日子...
[03:40.33] 所有乐器和编程 : Soulboy
[03:41.16] 数字编辑 : Jeff Li
[03:41.99] 混音 : Eric Lau
[03:42.83] 母带处理 : Randy Merrill@Sterling Sound
[03:43.66] 唱片公司 : 賦音乐`
    },
    {
      title: "特别的人",
      artist: "方大同",
      album: "危险世界",
      file: "te-bie-de-ren.mp3",
      cover: "cover-te-bie-de-ren.jpg",
      lyric: `[00:15.53]爱一个人或许要慷慨
[00:20.53]若只想要被爱
[00:22.82]最后没有了对白
[00:27.10]必须有你我的情真
[00:31.96]不求计分的平等
[00:34.77]总有幸福有心疼
[00:38.16]生命的起伏要认可
[00:42.88]懂一个人也许要忍耐
[00:47.97]要经过了意外
[00:50.18]才了解所谓的爱
[00:54.55]今后的岁月
[00:57.02]让我们一起了解
[01:00.46]多少天长地久
[01:03.45]有几回细水长流
[01:08.26]我们是对方 特别的人
[01:15.44]奋不顾身 难舍难分
[01:18.93]不是一般人的认真
[01:22.33]若只有一天 爱一个人
[01:29.13]让那时间每一刻在倒退
[01:33.40]生命中有万事的可能
[01:38.51]你就是我要遇见的 特别的人
[01:48.04]懂一个人也许要忍耐
[01:53.03]要经过了意外
[01:55.34]才了解所谓的爱
[01:59.65]今后的岁月
[02:02.18]让我们一起了解
[02:05.65]多少天长地久
[02:08.56]有几回细水长流
[02:13.42]我们是对方 特别的人
[02:20.58]奋不顾身 难舍难分
[02:24.02]不是一般人的认真
[02:27.42]若只有一天 爱一个人
[02:34.12]让那时间每一刻在倒退
[02:38.48]生命中有万事的可能
[02:43.68]你就是我要遇见的 特别的人
[02:50.61]有时候我们都会寂寞
[02:54.90]有时也会失败 怕被淘汰
[02:59.13]想去找一个明白
[03:02.33]而我曾经多次的等待未来
[03:08.78]你何时会来
[03:11.02]人山人海 总有你的存在
[03:16.36]有你我的爱
[03:18.75]我们是对方 特别的人
[03:25.73]奋不顾身 难舍难分
[03:29.22]不是一般人的认真
[03:32.60]若只有一天 爱一个人
[03:39.43]让那时间每一刻在倒退
[03:43.66]生命中有万事的可能
[03:48.78]你就是我要遇见的 特别的人`
    },
    {
      title: "恶作剧",
      artist: "王蓝茵",
      album: "恶作剧之吻 电视剧原声带",
      file: "e-zuo-ju.mp3",
      cover: "cover-e-zuo-ju.jpg",
      lyric: `[00:30.700]我找不到很好的原因
[00:34.200]去阻挡这一切的亲密
[00:37.950]这感觉太奇异
[00:39.820]我抱歉不能说明
[00:44.800]我相信这爱情的定义
[00:48.230]奇迹会发生也不一定
[00:52.050]风温柔得清晰
[00:53.860]也许飘来好消息
[00:58.850]一切新鲜 有点冒险
[01:02.350]请告诉我怎么走到终点
[01:05.850]没有人了解
[01:07.540]没有人像我和陌生人的爱恋
[01:12.980]我想我会开始想念你
[01:16.410]可是我刚刚才遇见了你
[01:20.660]我怀疑这奇遇只是个恶作剧
[01:27.220]我想我已慢慢喜欢你
[01:30.660]因为我拥有爱情的勇气
[01:34.850]我任性投入你给的恶作剧
[01:40.220]你给的恶作剧
[02:06.820]我找不到很好的原因
[02:10.200]去阻挡这一切的亲密
[02:13.950]这感觉太奇异
[02:15.890]我抱歉不能说明
[02:20.520]我相信这爱情的定义
[02:24.270]奇迹会发生也不一定
[02:28.070]风温柔得清晰
[02:29.950]也许飘来好消息
[02:34.830]我才发现 你很耀眼
[02:38.520]请让我再瞧瞧你的双眼
[02:41.950]没有人了解
[02:43.520]没有人像我和陌生人的爱恋
[02:50.830]我想我会开始想念你
[02:54.270]可是我刚刚才遇见了你
[02:58.330]我怀疑这奇遇只是个恶作剧
[03:04.960]我想我已慢慢喜欢你
[03:08.520]因为我拥有爱情的勇气
[03:12.710]我任性投入你给的恶作剧
[03:17.960]你给的恶作剧`
    },
    {
      title: "新地球",
      artist: "林俊杰",
      album: "新地球",
      file: "xin-di-qiu.mp3",
      cover: "cover-xin-di-qiu.jpg",
      lyric: `[00:33.38]是一种蓝色的哀愁
[00:40.65]我醒在荒凉的地球
[00:48.53]纽约在海底的角落
[00:56.32]阳光把大地变沙漠
[01:04.35]变了味道 人们才开始哀悼
[01:07.55]讽刺的是空气很好
[01:09.43]烟囱在 水里 无声 飘摇
[01:12.13]没了情调 人们为三餐奔跑
[01:15.44]一切的爱 恨 都在自寻烦恼
[01:20.22]新地球 他们这么叫
[01:23.60]脸上没有笑 说着一口陌生腔调
[01:28.17]新地球 他们很骄傲
[01:31.66]只是眼神 有意无意的逃
[01:36.25]新地球 星星很闪耀
[01:39.66]遥远海平面  总是一条直线 单调
[01:44.18]新地球 永远回不到
[01:47.68]那一年 那年 被遗忘的小岛
[02:09.51]灰色的土地很枯燥
[02:16.71]人们的娱乐 好无聊
[02:23.63]转圈圈 不停转圈圈 然后摔倒
[02:31.91]地平线 眺望地平线 默默祈祷
[02:37.90]没有飓风就好
[02:41.79]新地球 他们跑不了
[02:45.67]像是个圈套 只能庸庸碌碌到老
[02:50.17]新地球 他们的监牢
[02:53.73]只是眼神  悲伤难以去掉
[02:58.19]新地球 从头来一遭
[03:01.72]过去的错误 不能一直重弹老调
[03:06.16]新地球 我却想回到
[03:09.75]那一年 那年 被遗忘的小岛
[03:46.36]新地球 他们这么叫
[03:49.72]脸上没有笑 说着一口陌生腔调
[03:54.18]新地球 他们很骄傲
[03:57.72]只是眼神 有意无意的逃
[04:02.18]新地球 星星很闪耀
[04:05.65]遥远海平面 总是一条直线 单调
[04:10.18]新地球 永远回不到
[04:13.62]那一年 那年 被遗忘的小岛`
    },
    {
      title: "趁早",
      artist: "张惠妹",
      album: "不顾一切",
      file: "chenzao.mp3",
      cover: "cover-chenzao.jpg",
      lyric: `[00:31.601]到后来才发现爱你是一种习惯
[00:40.306]我学会和你说一样的谎
[00:47.900]你总是要我在你身旁
[00:52.183]说幸福该是什么模样
[00:56.586]你给我的天堂其实是一片荒凉
[01:06.405]要是我早可以和你一刀两断
[01:15.260]我们就不必在爱里勉强
[01:22.800]可是我真的不够勇敢
[01:27.151]总为你忐忑 为你心软
[01:31.512]毕竟相爱一场
[01:33.802]不要谁心里带着伤
[01:40.293]我可以永远笑着扮演你的配角
[01:44.602]在你的背后自己煎熬
[01:49.019]如果你不想要
[01:51.068]想退出要趁早
[01:53.311]我没有非要一起到老
[01:57.684]我可以不问感觉继续为爱讨好
[02:02.019]冷眼地看着你的骄傲
[02:06.371]若有情太难了
[02:08.601]想别恋要趁早
[02:11.057]就算迷恋你的拥抱
[02:14.388]忘了就好
[02:42.460]要是我早可以和你一刀两断
[02:51.208]我们就不必在爱里勉强
[02:58.723]可是我真的不够勇敢
[03:03.068]总为你忐忑 为你心软
[03:07.384]毕竟相爱一场
[03:09.740]不要谁心里带着伤
[03:16.209]我可以永远笑着扮演你的配角
[03:20.551]在你的背后自己煎熬
[03:24.936]如果你不想要
[03:27.063]想退出要趁早
[03:29.385]我没有非要一起到老
[03:33.657]我可以不问感觉继续为爱讨好
[03:37.991]冷眼地看着你的骄傲
[03:42.362]若有情太难了
[03:44.531]想别恋要趁早
[03:47.000]就算迷恋你的拥抱
[03:50.253]忘了就好
[03:56.308]爱已至此
[03:57.682]怎样的说法都能成为理由
[04:05.000]我在这样的爱情里看见的
[04:10.650]是男人的软弱
[04:19.410]我可以永远笑着扮演你的配角
[04:23.709]在你的背后自己煎熬
[04:28.157]如果你不想要
[04:30.284]想退出要趁早
[04:32.517]我没有非要一起到老
[04:36.820]我可以不问感觉继续为爱讨好
[04:41.219]冷眼地看着你的骄傲
[04:45.630]若有情太难了
[04:47.823]想别恋要趁早
[04:50.233]就算迷恋你的拥抱
[04:53.515]忘了就好
[05:02.551]忘了就好`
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
    var backBtn = $("mp-back-btn");
    var backRow = $("mp-back");

    if (!audio || !fab || !panel) return;

    var localBase = window.MP_BASE || "/assets";
    // 音频可单独指向国内对象存储/CDN：配置 window.MP_AUDIO_BASE（完整基址，结尾斜杠可省略）；
    // 未配置时仍走站点本地 /assets/audio/。封面始终走站点本地，不受影响。
    var audioBase = window.MP_AUDIO_BASE
      ? String(window.MP_AUDIO_BASE).replace(/\/?$/, "/")
      : localBase + "/audio/";
    var coverBase = localBase + "/images/covers/";
    var current = 0;
    var compact = true;
    var query = "";
    var view = "albums";
    var currentAlbum = null;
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
          playing: !audio.paused,
          compact: compact,
          open: panel.classList.contains("open")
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

    // 繁简归一 + 去空格标点，便于简体“未来”命中繁体“未來”
    var TRAD_MAP = {
      "來": "来", "愛": "爱", "樂": "乐", "麼": "么", "風": "风", "夢": "梦",
      "爾": "尔", "與": "与", "華": "华", "東": "东", "後": "后", "個": "个",
      "們": "们", "這": "这", "國": "国", "會": "会", "說": "说", "對": "对",
      "開": "开", "無": "无", "現": "现", "過": "过", "還": "还", "進": "进",
      "遠": "远", "頭": "头", "為": "为", "圖": "图", "業": "业", "從": "从",
      "裡": "里", "術": "术", "動": "动", "藝": "艺", "觀": "观", "親": "亲"
    };
    function norm(s) {
      return (s || "").toLowerCase().split("").map(function (ch) {
        return TRAD_MAP[ch] || ch;
      }).join("").replace(/[\s.,!?;:'"\/()\[\]\-_]/g, "");
    }

    // 按专辑分组：[{ album, cover, artist, count, items: [{ t, index }] }]
    function albumGroups() {
      var map = {};
      TRACKS.forEach(function (t, i) {
        if (!map[t.album]) map[t.album] = [];
        map[t.album].push({ t: t, index: i });
      });
      return Object.keys(map).sort(function (a, b) {
        return a.localeCompare(b, "zh-Hans-CN");
      }).map(function (name) {
        var items = map[name];
        return {
          album: name,
          cover: items[0].t.cover,
          artist: items[0].t.artist,
          count: items.length,
          items: items
        };
      });
    }

    // 歌曲命中只看歌名 / 歌手；专辑命中只看专辑名 / 歌手（搜歌时不把所属专辑顶上来）
    function matchTrack(t, q) {
      if (!q) return true;
      return norm(t.title + " " + t.artist).indexOf(q) !== -1;
    }
    function matchAlbum(g, q) {
      if (!q) return true;
      return norm(g.album + " " + g.artist).indexOf(q) !== -1;
    }

    function buildTrackRow(t, i) {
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
      metaSpan.textContent = t.artist;
      li.appendChild(coverImg);
      li.appendChild(titleSpan);
      li.appendChild(metaSpan);
      li.addEventListener("click", function () {
        loadTrack(i);
        audio.play().catch(function () {});
      });
      return li;
    }

    function buildAlbumCard(g) {
      var li = document.createElement("li");
      li.className = "mp-album-card";
      var cover = document.createElement("img");
      cover.className = "mp-album-cover";
      cover.src = coverBase + g.cover;
      cover.alt = g.album;
      cover.loading = "lazy";
      var meta = document.createElement("div");
      meta.className = "mp-album-meta";
      var name = document.createElement("div");
      name.className = "mp-album-name";
      name.textContent = g.album;
      var sub = document.createElement("div");
      sub.className = "mp-album-sub";
      sub.textContent = g.artist + " · " + g.count + " 首";
      var arrow = document.createElement("i");
      arrow.className = "fa-solid fa-chevron-right mp-album-arrow";
      meta.appendChild(name);
      meta.appendChild(sub);
      li.appendChild(cover);
      li.appendChild(meta);
      li.appendChild(arrow);
      li.addEventListener("click", function () {
        view = "album";
        currentAlbum = g.album;
        renderTracksView();
      });
      return li;
    }

    function sectionTitle(text) {
      var li = document.createElement("li");
      li.className = "mp-section-title";
      li.textContent = text;
      return li;
    }

    function renderAlbumsView() {
      if (!listEl) return;
      listEl.innerHTML = "";
      if (backRow) backRow.hidden = true;
      var groups = albumGroups();
      if (!groups.length) {
        var empty = document.createElement("li");
        empty.className = "mp-empty";
        empty.textContent = "没有匹配的专辑";
        listEl.appendChild(empty);
        return;
      }
      groups.forEach(function (g) { listEl.appendChild(buildAlbumCard(g)); });
    }

    function renderTracksView() {
      if (!listEl) return;
      listEl.innerHTML = "";
      if (backRow) backRow.hidden = false;
      var group = albumGroups().filter(function (g) { return g.album === currentAlbum; })[0];
      var items = group ? group.items : [];
      if (!items.length) {
        var empty = document.createElement("li");
        empty.className = "mp-empty";
        empty.textContent = "该专辑暂无歌曲";
        listEl.appendChild(empty);
        return;
      }
      items.forEach(function (item) { listEl.appendChild(buildTrackRow(item.t, item.index)); });
    }

    // 搜索结果：先列命中歌曲，再列命中专辑；两者可同时出现
    function renderSearchView() {
      if (!listEl) return;
      listEl.innerHTML = "";
      if (backRow) backRow.hidden = true;
      var q = norm(query.trim());
      var tracks = TRACKS.map(function (t, i) { return { t: t, index: i }; })
        .filter(function (x) { return matchTrack(x.t, q); });
      var groups = albumGroups().filter(function (g) { return matchAlbum(g, q); });

      if (!tracks.length && !groups.length) {
        var empty = document.createElement("li");
        empty.className = "mp-empty";
        empty.textContent = "没有匹配的歌曲或专辑";
        listEl.appendChild(empty);
        return;
      }
      if (tracks.length) {
        listEl.appendChild(sectionTitle("歌曲"));
        tracks.forEach(function (x) { listEl.appendChild(buildTrackRow(x.t, x.index)); });
      }
      if (groups.length) {
        listEl.appendChild(sectionTitle("专辑"));
        groups.forEach(function (g) { listEl.appendChild(buildAlbumCard(g)); });
      }
    }

    function renderList() {
      if (view === "album") renderTracksView();
      else if (query.trim()) renderSearchView();
      else renderAlbumsView();
    }

    // ===== 加载优先级：当前曲立即加载；列表循环时后台预载顺序上的下一首 =====
    // 模板里的 <audio> 已带 preload="auto"，这里再显式兜底，保证选中的当前曲优先加载。
    audio.preload = "auto";

    // 隐藏的预载元素：提前把“下一首”拉进浏览器 HTTP 缓存，切歌时主 audio 直接命中缓存。
    var prefetchAudio = new Audio();
    prefetchAudio.preload = "auto";
    // 与主 audio 的 crossorigin="anonymous" 保持一致，避免 CORS 模式不同导致缓存不共享。
    prefetchAudio.crossOrigin = "anonymous";
    prefetchAudio.setAttribute("aria-hidden", "true");
    prefetchAudio.style.position = "absolute";
    prefetchAudio.style.width = "1px";
    prefetchAudio.style.height = "1px";
    prefetchAudio.style.opacity = "0";
    prefetchAudio.style.pointerEvents = "none";
    prefetchAudio.style.left = "-9999px";
    if (document.body) document.body.appendChild(prefetchAudio);

    var prefetchTimer = null;
    var prefetchToken = 0;
    var prefetchIndex = -1;

    function saveDataSaver() {
      try { return !!(navigator.connection && navigator.connection.saveData); }
      catch (e) { return false; }
    }

    // 作废当前预载：清掉等待定时器、释放预载元素；已下载的响应仍留在 HTTP 缓存中。
    function cancelPrefetch() {
      prefetchToken++;
      if (prefetchTimer !== null) { clearTimeout(prefetchTimer); prefetchTimer = null; }
      prefetchIndex = -1;
      try { prefetchAudio.pause(); } catch (e) {}
      prefetchAudio.removeAttribute("src");
      try { prefetchAudio.load(); } catch (e) {}
    }

    // 仅在“列表循环”且当前曲已真正出声后，延迟预载顺序上的下一首，避免和当前曲抢首帧。
    // 单曲循环仍是当前曲，无需预载；随机播放的下一首不确定，不提前下载；省流模式也不预载。
    function schedulePrefetch() {
      if (mode !== "list" || saveDataSaver()) { cancelPrefetch(); return; }
      if (audio.paused || TRACKS.length <= 1) return;
      var target = (current + 1) % TRACKS.length;
      if (target === current) return;
      if (prefetchTimer !== null || prefetchIndex === target) return; // 已安排或已在预载同一首
      var token = prefetchToken;
      prefetchTimer = setTimeout(function () {
        prefetchTimer = null;
        if (token !== prefetchToken || mode !== "list" || audio.paused) return;
        prefetchIndex = target;
        prefetchAudio.src = audioBase + TRACKS[target].file;
        prefetchAudio.load();
      }, 1200);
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
      // 切歌后作废旧的下一首预载；新曲出声后由 playing 事件重新安排预载。
      cancelPrefetch();
    }

    function openPanel() {
      panel.removeAttribute("hidden");
      fab.setAttribute("aria-expanded", "true");
      // 先让元素脱离 hidden，再在下一帧加 open，保证过渡动画真正触发
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          panel.classList.add("open");
          saveState();
        });
      });
    }

    function closePanel() {
      panel.classList.remove("open");
      fab.setAttribute("aria-expanded", "false");
      saveState();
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
      // 切到列表循环则安排预载；切到单曲/随机则释放已有预载。
      schedulePrefetch();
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

    if (backBtn) backBtn.addEventListener("click", function () {
      view = "albums";
      currentAlbum = null;
      renderAlbumsView();
    });

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        query = searchEl.value;
        view = "albums";
        currentAlbum = null;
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
        saveState();
      });
    }

    audio.addEventListener("play", function () {
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
      saveState();
    });

    // 音频真正就绪并开始出声（playing）才转动唱片；缓冲未完成前不转
    audio.addEventListener("playing", function () { startSpin(); schedulePrefetch(); });
    // 缓冲等待时暂停旋转
    audio.addEventListener("waiting", function () { stopSpin(); });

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

    // 恢复简略 / 完整视图（首次访问默认简略）
    compact = !(saved && saved.compact === false);
    panel.classList.toggle("compact", compact);
    if (modeBtn) modeBtn.textContent = compact ? "展开" : "收起";

    loadTrack(startIndex);
    renderAlbumsView();
    updateModeIcon();

    if (saved && isFinite(saved.volume)) {
      audio.volume = saved.volume;
      volumeEl.value = saved.volume;
    } else {
      audio.volume = parseFloat(volumeEl.value);
    }

    // 恢复进度；上次正在播放则续播，上次暂停则不自动播（不替用户自作主张）
    var resumeTime = (saved && isFinite(saved.time)) ? saved.time : 0;
    var resumePlay = !!(saved && saved.playing);
    var readyOnce = function () {
      audio.removeEventListener("loadedmetadata", readyOnce);
      if (resumeTime > 0 && isFinite(resumeTime)) audio.currentTime = resumeTime;
      if (resumePlay) audio.play().catch(function () {});
    };
    if (audio.readyState >= 1) {
      if (resumeTime > 0 && isFinite(resumeTime)) audio.currentTime = resumeTime;
      if (resumePlay) audio.play().catch(function () {});
    } else {
      audio.addEventListener("loadedmetadata", readyOnce);
    }

    // 恢复面板开合状态
    if (saved && saved.open) openPanel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
