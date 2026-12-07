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
      lyric: `[00:16.02]在哪里记载 第一个桃花贼
[00:16.02]谁在 哪里典卖 第一支紫玉钗
[00:25.36]我在 这里见怪更怪
[00:32.66]见过电影里面人家的海 更想去看海
[00:36.38]唱过人家的爱 更想找爱
[00:41.46]你哭起来 我笑起来
[00:44.40]都为了 爱爱爱
[00:52.92]有一天翻开辞海找不到爱
[00:58.30]花不开 树不摆 还是更畅快
[01:02.34]爱 还是会期待
[01:05.96]还是觉得孤单太失败 我爱故我在
[01:27.94]找到爱 幸福的人 肯不肯躲起来
[01:27.94]正在 寂寞的人 能不能站起来
[01:27.94]我在 这里陪你无奈
[01:41.60]看过小说里面人家等待 更习惯等待
[01:41.60]唱过人家的爱 更想找爱
[01:47.74]你喊出来 我静下来
[01:53.94]都为了 爱爱爱
[01:56.76]有一天翻开辞海找不到爱
[02:03.74]花不开 树不摆 还是更畅快
[02:09.00]爱 还是会期待
[02:14.90]还是觉得孤单太失败 我爱故我在
[02:24.66]挥不去满天满地的尘埃
[02:27.88]买不起满街口袋的品牌
[02:35.70]你闷起来 我傻起来 可以爱
[02:40.78]会不会整个时代只有一个告白
[02:45.98]谁不爱过不存在
[02:49.36]不明不白 不分好歹
[02:52.88]都为了 爱爱爱
[02:59.66]有一天翻开辞海找不到爱
[03:07.42]花不开 树不摆 还是更畅快
[03:07.42]爱 还是会期待
[03:07.42]还是觉得孤单太失败 我爱故我在`
    },
    {
      title: "麦恩莉 (My only)",
      artist: "方大同",
      album: "回到未来",
      file: "mai-enli.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:04.78]曾经受过一些伤害
[00:08.68]曾经有些看不开
[00:08.68]却也胆怯迎接将来
[00:12.92]怕爱再卷来
[00:17.02]所以我已停止爱
[00:17.02]倒也过得挺自在
[00:21.04]我的爱 停泊在
[00:25.00]无风的海
[00:25.00]有点奇怪
[00:25.00]天使带你来
[00:32.16]叫我期待重新振作起来
[00:35.28]别让自己后悔
[00:35.28]把眼泪收回
[00:39.34]不跟谁 斗苦斗累
[00:43.34]感谢你的出现
[00:43.34]过去的往事就如烟
[00:47.46]在眼前 什么都 不欠
[00:51.54]你是下雨时的屋檐
[00:55.58]那份爱没时限
[00:59.66]幸福就在我们指尖
[01:02.24]感动得 模糊了 视线
[01:04.74]那憧憬的 一转眼
[01:09.02]一瞬间 就能实现
[01:09.02]在有生之年
[01:17.14]My only girl friend
[01:21.56]My only girl friend
[01:26.26]曾经有过一些时候
[01:30.10]以为所谓的自由
[01:34.28]是每个路口往后只有
[01:34.28]我一个人走
[01:38.34]曾经我以为成熟
[01:42.42]是寂寞能够承受
[01:42.42]收起了 孤独的
[01:46.58]那一双手
[01:46.58]有点奇怪
[01:46.58]天使带你来
[01:52.54]叫我期待重新振作起来
[01:57.62]别让自己后悔
[01:57.62]把眼泪收回
[02:04.82]不跟谁 斗苦斗累
[02:04.82]感谢你的出现
[02:04.82]过去的往事就如烟
[02:13.02]在眼前 什么都 不欠
[02:13.02]你是下雨时的屋檐
[02:13.02]那份爱没时限
[02:21.00]幸福就在我们指尖
[02:25.08]感动得 模糊了 视线
[02:27.70]那憧憬的 一转眼
[02:30.18]一瞬间 就能实现
[02:30.18]在有生之年
[02:34.38]不知道该怎么说
[02:37.76]感谢的话这么多
[02:39.84]你就像是救了我
[02:43.58]在广阔寂寞漩涡解脱
[02:47.00]感谢上天杰作
[02:50.40]管结果 是对 是错 是福 是祸
[02:50.40]使我 对爱再没那么多疑惑
[03:05.98]Oh it's hard to believe it
[03:12.62]Oh it's hard to believe it
[03:20.38]I don't believe it babe
[03:24.38]想不想到原来是你
[03:27.02]爱来爱去为了等你
[03:30.98]猜不猜到因为有你
[03:35.38]爱来爱去有了目的
[03:38.32]感谢你的出现
[03:42.42]过去的往事就如烟
[03:42.42]在眼前 什么都 不欠
[03:46.44]你是下雨时的屋檐
[03:50.44]那份爱没时限
[03:54.52]幸福就在我们指尖
[03:58.66]感动得 模糊了 视线
[03:58.66]那憧憬的 一转眼
[04:02.74]一瞬间 就能实现
[04:06.72]在有生之年
[04:11.84]My only girl friend
[04:16.44]My only girl friend`
    },
    {
      title: "Love Song",
      artist: "方大同",
      album: "未來 Wonderland",
      file: "love-song.mp3",
      cover: "cover-love-song.jpg",
      lyric: `[00:28.84]我写了这首歌 是一首简单的
[00:28.84]不复杂也不难唱的那一种歌
[00:36.12]这不是那种 只剩下那钢琴的歌
[00:40.10]也不是那种 不能只是朋友的歌
[00:44.28]这不是那种 两个人的故事写在一本小说
[00:49.56]那小说里有谁会在花田里犯了错
[00:57.44]这就是一首写给你听的一个
[01:00.02]Love song 一直想写一首
[01:04.30]Love song 你给了我一首
[01:10.82]Love song 那DJ会播放
[01:12.64]这也许会上榜
[01:16.78]不过我只想写出一首
[01:20.96]Love song 一直想写一首
[01:26.88]Love song 你给了我一首
[01:30.96]你就像那夏天的凉风
[01:32.84]吹过我的面孔 情翔飞
[01:36.70]在我心底 你就是我第一
[01:36.70]想说爱你
[01:42.50]我写了这首歌 是一首简单的
[01:46.70]不复杂也不难唱的那一种歌
[01:50.90]这不是那种 童话里会遇见的歌
[01:57.64]也不是那种 真真切切爱我的歌
[02:05.68]这不是那种 两个人的故事写在一本小说
[02:10.96]那小说里有谁陪她看流星再降落
[02:15.28]这就是一首写给你听的一个
[02:21.46]Love song 一直想写一首
[02:25.66]Love song 你给了我一首
[02:29.88]Love song 那DJ会播放
[02:29.88]这也许会上榜
[02:34.08]不过我只想写出一首
[02:42.40]Love song 一直想写一首
[02:44.90]Love song 你给了我一首
[02:48.50]你就像那夏天的凉风
[02:54.16]吹过我的面孔 情翔飞
[02:58.18]在我心底 你就是我第一
[02:58.18]想说爱你
[03:00.32]如果你是一幅画
[03:03.28]你会是最珍贵的一幅画
[03:07.02]如果那画家是梵高的话
[03:10.16]有何贵人前来有钱花
[03:13.58]个个向你求嫁
[03:18.56]梵高他说 你们都该回家
[03:22.48]又或者你是 melody 就是最动听
[03:26.18]所有的人都会跟着你齐唱
[03:29.74]就算在夜晚 你的星太亮
[03:34.94]让我忘了月亮代表我的
[03:40.72]Love song 你给了我一首
[03:45.00]Love song 那DJ会播放
[03:47.10]这也许会上榜
[03:49.24]不过我只想写出一首
[03:54.64]Love song 一直想写一首
[03:58.84]Love song 你给了我一首
[04:03.94]Love 你就像那夏天的凉风
[04:08.60]吹过我的 情翔飞
[04:08.60]在我心底 你就是我第一`
    },
    {
      title: "雨天",
      artist: "孙燕姿",
      album: "My Story, Your Song",
      file: "yutian.mp3",
      cover: "cover-yutian.jpg",
      lyric: `[00:17.00]站在十字路的交点
[00:17.00]该怎么走 我却只想回头
[00:27.18]除了你给的伞 我再也没有
[00:37.04]别的借口 去拥有你的什么
[00:48.24]你能体谅我有雨天
[00:53.20]偶尔胆怯你都了解
[01:02.84]过去那些 大雨落下的瞬间
[01:06.20]我突然发现
[01:13.74]谁能体谅我的雨天
[01:21.72]所以情愿回你身边
[01:21.72]此刻脚步会慢一些
[01:43.24]如此坚决 你却越来越远
[01:43.24]牵手和分手来自同一双手
[01:57.02]做回朋友 我却悔恨不懂挽留
[02:01.82]你能体谅我有雨天
[02:11.60]偶尔胆怯你都了解
[02:18.28]过去那些 大雨落下的瞬间
[02:22.76]我突然发现
[02:30.48]谁能体谅我的雨天
[02:38.98]所以情愿回你身边
[02:41.28]此刻脚步会慢一些
[02:52.00]如此坚决 你却越来越远
[03:01.42]是否太晚 路已走远
[03:12.00]我的眼眶泪太满 走不回你身边
[03:16.18]你能体谅我有雨天
[03:23.00]偶尔胆怯你都了解
[03:23.00]过去那些 大雨落下的瞬间
[03:23.00]我突然发现
[04:00.44]谁能体谅 我的雨天
[04:00.44]此刻脚步会慢一些
[04:00.44]如此坚决 你却越来越远`
    },
    {
      title: "关于爱的定义",
      artist: "方大同",
      album: "回到未来",
      file: "guanyuaide.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:01.86]LOVE 用色彩最美丽
[00:14.82]用歌声最甜蜜无法形容
[00:20.00]爱情流动在你走过的空气里
[00:20.00]多么爱你
[00:24.62]只要 天空开始下雨
[00:29.16]想念在心里就漫漫而来
[00:38.56]在熟悉却寂寞的城市 爱如此的迂回
[00:43.68]是还要等多久 好近又好远
[00:53.68]现在的我该如何 能走进你最深的心
[00:58.76]要多久 有些花会晚开
[01:02.34]多久 有些人要等待
[01:06.82]多久 为了你一句话 Baby
[01:10.58]那一句话 Baby
[01:16.06]要等多久 痴心像个小孩
[01:21.66]多久 每天都在期待
[01:25.24]有时候 转一个弯的幸福
[01:31.04]才是最真的幸福
[01:36.28]当 天空开始下雨
[01:41.84]想念在心里就漫漫而来
[01:46.44]在熟悉却寂寞的城市 爱如此的迂回
[01:53.18]是还要等多久 好近又好远
[02:01.42]现在的我该如何 能走进你最深的心
[02:05.10]要多久 有些花会晚开
[02:11.10]多久 有些人要等待
[02:17.00]多久 为了你一句话 Baby
[02:22.12]那一句话 Baby
[02:25.64]要等多久 痴心像个小孩
[02:29.30]多久 每天都在期待
[02:38.04]有时候 转一个弯的幸福
[02:38.04]才是最真的幸福
[02:44.86]爱是没有回头的路
[02:48.58]关于爱的定义模糊
[02:54.96]就算最后受了伤害 不在乎
[03:00.46]不在乎 BABY 你就是最甜蜜
[03:00.46]是又痛又傻
[03:00.46]我的心 都不会退 只是爱你
[03:22.78]My heart 并无所求
[03:22.78]要多久 有些花会晚开
[03:22.78]多久 有些人要等待
[03:32.40]多久 为了你一句话 Baby
[03:37.02]那一句话 Baby
[03:37.02]要等多久 痴心像个小孩
[03:43.46]多久 每天都在期待
[03:50.54]有时候 转一个弯的幸福
[03:50.54]才是最真的幸福`
    },
    {
      title: "Welcome To New York",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "welcome-new-york.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:31.74]Walking through a crowd
[00:40.00]The village is aglow
[00:40.00]Kaleidoscope of loud heartbeats under coats
[00:47.00]Everybody here wanted something more
[00:47.00]Searching for a sound we hadn't heard before
[00:51.68]And it said
[00:51.68]Welcome to New York
[00:55.00]It's been waiting for you
[00:58.10]Welcome to New York
[00:58.10]Welcome to New York
[01:00.96]Welcome to New York
[01:00.96]It's been waiting for you
[01:07.96]Welcome to New York
[01:07.96]Welcome to New York
[01:09.48]It's a new soundtrack I could dance to this beat, beat
[01:16.04]Forevermore
[01:16.04]The lights are so bright
[01:19.60]But they never blind me, me
[01:19.60]Welcome to New York
[01:22.74]It's been waiting for you
[01:26.72]Welcome to New York
[01:26.72]Welcome to New York
[01:30.76]When we first dropped our bags
[01:30.76]On apartment floors
[01:35.62]Took our broken hearts
[01:35.62]Put them in a drawer
[01:41.52]Everybody here was someone else before
[01:43.82]And you can want who you want
[01:46.00]Boys and boys and girls and girls
[01:48.00]Welcome to New York
[01:51.18]It's been waiting for you
[01:53.72]Welcome to New York
[01:53.72]Welcome to New York
[01:57.56]Welcome to New York
[02:00.42]It's been waiting for you
[02:00.42]Welcome to New York
[02:00.42]Welcome to New York
[02:07.28]It's a new soundtrack I could dance to this beat, beat
[02:11.00]Forevermore
[02:11.00]The lights are so bright
[02:16.72]But they never blind me, me
[02:16.72]Welcome to New York
[02:18.84]It's been waiting for you
[02:22.24]Welcome to New York
[02:22.24]Welcome to New York
[02:25.24]Like any great love
[02:26.90]It keeps you guessing
[02:28.76]Like any real love
[02:31.12]It's ever changing
[02:33.24]Like any true love
[02:35.14]It drives you crazy
[02:39.10]But you know you wouldn't change Anything, anything, anything…
[02:44.82]Welcome to New York
[02:44.82]It's been waiting for you
[02:47.06]Welcome to New York
[02:49.54]Welcome to New York
[02:50.94]Welcome to New York
[02:52.56]It's been waiting for you
[02:55.26]Welcome to New York
[02:57.74]Welcome to New York
[03:01.96]It's a new soundtrack I could dance to this beat
[03:04.08]The lights are so bright
[03:06.48]But they never blind me
[03:10.38](Welcome to New York) new soundtrack
[03:12.32]It's been waiting for you
[03:16.66](Welcome to New York) The lights are so bright
[03:19.70]But they never blind me
[03:22.48](Welcome to New York) so bright
[03:25.32]But they never blind me
[03:25.32](Welcome to New York)`
    },
    {
      title: "Style",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "style.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:03.34]Midnight, you come and pick me up, no headlights
[00:20.50]Long drive, could end in burning flames or paradise
[00:20.50]Fade into view, oh,
[00:22.52]It's been a while since I have even heard from you
[00:22.52](Heard from you)
[00:30.06]I should just tell you to leave 'cause I
[00:39.78]Know exactly where it leads but I
[00:39.78]Watch it go round and round each time
[00:46.60]You got that James Dean daydream look in your eye
[00:53.46]And I got that red lip, classic thing that you like
[00:59.44]And when we go crashing down, we come back every time
[01:06.86]'Cause we never go out of style, we never go out of style
[01:12.52]You've got that long hair slick back, white t-shirt
[01:19.86]And I got that good girl faith and a tight little skirt
[01:24.92]And when we go crashing down, we come back every time
[01:29.76]'Cause we never go out of style, we never go out of style
[01:40.14]So it goes, he can't keep his wild eyes on the road
[01:43.78]Takes me home, lights are off he's taking off his coat
[01:43.78](Hm yeah)
[01:53.98]I say "I've heard that you've been out and about with some other girl"
[01:53.98](Some other girl)
[02:00.36]He says "What you've heard is true but I
[02:05.40]Can't stop thinking about you and I."
[02:08.28]I said "I've been there too a few times"
[02:17.54]'Cause you got that James Dean daydream look in your eye
[02:23.84]And I got that red lip, classic thing that you like
[02:30.66]And when we go crashing down, we come back every time
[02:35.60]'Cause we never go out of style, we never go out of style
[02:42.84]You've got that long hair slick back, white t-shirt
[02:50.56]And I got that good girl faith and a tight little skirt
[02:53.58](A tight little skirt)
[02:58.68]And when we go crashing down, we come back every time
[03:05.62]'Cause we never go (We never go) out of style, we never go out of style
[03:10.12]Take me home
[03:10.12]Just take me home
[03:10.12]Yeah just take me home, oh
[03:20.60](Out of style) You got that James Dean daydream look in your eye
[03:29.28]And I got that red lip, classic thing that you like
[03:33.94]And when we go crashing down, we come back every time
[03:38.72]'Cause we never go out of style, we never go out of style`
    },
    {
      title: "Blank Space",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "blank-space.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:01.40]Nice to meet you, where you been?
[00:10.62]I could show you incredible things
[00:10.62]Magic, madness, heaven, sin
[00:10.62]Saw you there and I thought
[00:17.58]Oh my God, look at that face
[00:17.58]You look like my next mistake
[00:17.58]Love's a game, wanna play?
[00:27.60]New money, suit and tie
[00:27.60]I can read you like a magazine
[00:27.60]Ain't it funny, rumors fly
[00:33.14]And I know you heard about me
[00:33.14]So hey, let's be friends
[00:39.22]I'm dying to see how this one ends
[00:39.22]Grab your passport and my hand
[00:42.64]I can make the bad guys good for a weekend
[00:45.06]So it's gonna be forever
[00:50.16]Or it's gonna go down in flames
[00:50.16]You can tell me when it's over
[00:55.12]If the high was worth the pain
[00:55.12]Got a long list of ex-lovers
[00:59.86]They'll tell you I'm insane
[01:05.26]'Cause you know I love the players
[01:05.26]And you love the game
[01:10.14]'Cause we're young and we're reckless
[01:10.14]We'll take this way too far
[01:15.08]It'll leave you breathless
[01:15.08]Or with a nasty scar
[01:17.72]Got a long list of ex-lovers
[01:19.94]They'll tell you I'm insane
[01:23.80]But I've got a blank space, baby
[01:23.80]And I'll write your name
[01:30.38]Cherry lips, crystal skies
[01:33.16]I could show you incredible things
[01:35.58]Stolen kisses, pretty lies
[01:38.16]You're the King, baby, I'm your Queen
[01:41.26]Find out what you want
[01:42.48]Be that girl for a month
[01:45.02]Wait, the worst is yet to come, oh no
[01:48.82]Screaming, crying, perfect storms
[01:53.24]I can make all the tables turn
[01:55.56]Rose garden filled with thorns
[01:58.22]Keep you second guessing like
[02:00.14]"Oh my God, who is she?"
[02:02.70]I get drunk on jealousy
[02:07.52]But you'll come back each time you leave
[02:12.56]'Cause, darling, I'm a nightmare dressed like a daydream
[02:15.12]So it's gonna be forever
[02:17.10]Or it's gonna go down in flames
[02:20.14]You can tell me when it's over
[02:22.66]If the high was worth the pain
[02:24.96]Got a long list of ex-lovers
[02:27.68]They'll tell you I'm insane
[02:30.26]'Cause you know I love the players
[02:32.42]And you love the game
[02:37.42]'Cause we're young and we're reckless
[02:39.96]We'll take this way too far
[02:42.68]It'll leave you breathless
[02:44.96]Or with a nasty scar
[02:44.96]Got a long list of ex-lovers
[02:48.42]They'll tell you I'm insane
[02:50.28]But I've got a blank space, baby
[02:55.42]And I'll write your name
[02:57.62]Boys only want love if it's torture
[02:59.96]Don't say I didn't say, I didn't warn ya
[03:04.86]Boys only want love if it's torture
[03:10.04]Don't say I didn't say, I didn't warn ya
[03:10.04]So it's gonna be forever
[03:15.04]Or it's gonna go down in flames
[03:15.04]You can tell me when it's over
[03:20.10]If the high was worth the pain
[03:20.10]Got a long list of ex-lovers
[03:24.98]They'll tell you I'm insane
[03:24.98]'Cause you know I love the players
[03:30.24]And you love the game
[03:35.30]'Cause we're young and we're reckless
[03:35.30]We'll take this way too far
[03:40.22]It'll leave you breathless
[03:40.22]Or with a nasty scar
[03:44.96]Got a long list of ex-lovers
[03:44.96]They'll tell you I'm insane
[03:48.20]But I've got a blank space, baby
[03:48.20]And I'll write your name`
    },
    {
      title: "太聪明",
      artist: "陈绮贞",
      album: "Groupies 吉他手",
      file: "taicongming.mp3",
      cover: "cover-groupies.jpg",
      lyric: `[00:07.00]总以为谜一般难懂的我
[00:14.00]在你了解了以后
[00:17.50]其实也没什么
[00:24.72]我总是忽冷又忽热
[00:27.50]隐藏我的感受
[00:39.36]只是怕爱你的心被你看透
[00:46.50]猜的没错想得太多
[00:46.50]不会有结果
[00:53.00]被你看穿了以后
[01:00.18]我更无处可躲
[01:11.74]我开始后悔不应该太聪明的卖弄
[01:19.30]只是怕亲手将我的真心葬送
[01:19.30]我猜着你的心
[01:26.78]要再一次确定
[01:34.06]遥远的距离都是因为太过聪明
[01:41.90]要猜着你的心
[01:47.18]要再一次确定
[01:52.68]混乱的思绪都是因为
[01:55.68]太想靠近你
[02:02.22]猜的没错想得太多
[02:02.22]不会有结果
[02:02.22]被你看穿了以后
[02:02.22]我更无处可躲
[02:02.22]我开始后悔不应该
[02:47.18]太聪明的卖弄
[02:47.18]只是怕亲手将我的真心葬送
[02:47.18]我猜着你的心
[02:47.18]要再一次确定
[02:47.18]遥远的距离
[02:54.50]都是因为太过聪明
[03:01.26]要猜着你的心
[03:01.26]要再一次确定
[03:08.98]混乱的思绪
[03:16.14]都是因为太想靠近你
[03:23.16]猜的没错想得太多
[03:23.16]不会有结果
[03:30.16]被你看穿了以后
[03:37.16]我更无处可躲
[03:41.90]我开始后悔不应该
[03:41.90]太聪明的卖弄
[03:50.94]只是怕亲手将我的真心葬送
[03:59.40]只是怕亲手将我的真心葬送
[03:59.40]我开始后悔不应该
[04:21.74]太聪明的卖弄
[04:21.74]只是怕亲手将我的真心葬送`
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
