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
[00:25.36]谁在 哪里典卖 第一支紫玉钗
[00:30.80]我在 这里见怪更怪
[00:37.06]见过电影里面人家的海 更想去看海
[00:41.88]唱过人家的爱 更想找爱
[00:44.40]你哭起来 我笑起来
[00:48.52]都为了 爱爱爱
[00:52.04]有一天翻开辞海找不到爱
[00:56.86]花不开 树不摆 还是更畅快
[01:00.64]爱 还是会期待
[01:03.52]还是觉得孤单太失败 我爱故我在
[01:29.00]找到爱 幸福的人 肯不肯躲起来
[01:38.54]正在 寂寞的人 能不能站起来
[01:45.80]我在 这里陪你无奈
[01:49.44]看过小说里面人家等待 更习惯等待
[01:54.38]唱过人家的爱 更想找爱
[01:56.76]你喊出来 我静下来
[02:01.04]都为了 爱爱爱
[02:04.56]有一天翻开辞海找不到爱
[02:09.38]花不开 树不摆 还是更畅快
[02:13.80]爱 还是会期待
[02:16.06]还是觉得孤单太失败 我爱故我在
[02:25.38]挥不去满天满地的尘埃
[02:27.88]买不起满街口袋的品牌
[02:31.82]你闷起来 我傻起来 可以爱
[02:38.02]会不会整个时代只有一个告白
[02:42.02]谁不爱过不存在
[02:46.96]不明不白 不分好歹
[02:50.16]都为了 爱爱爱
[02:53.84]有一天翻开辞海找不到爱
[02:58.44]花不开 树不摆 还是更畅快
[03:02.54]爱 还是会期待
[03:04.90]还是觉得孤单太失败 我爱故我在`
    },
    {
      title: "麦恩莉 (My only)",
      artist: "方大同",
      album: "回到未来",
      file: "mai-enli.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:00.84]曾经受过一些伤害
[00:03.34]曾经有些看不开
[00:04.38]却也胆怯迎接将来
[00:06.42]怕爱再卷来
[00:07.74]所以我已停止爱
[00:10.32]倒也过得挺自在
[00:12.20]我的爱 停泊在
[00:14.58]无风的海
[00:15.68]有点奇怪
[00:16.54]天使带你来
[00:19.32]叫我期待重新振作起来
[00:22.60]别让自己后悔
[00:24.26]把眼泪收回
[00:25.70]不跟谁 斗苦斗累
[00:28.34]感谢你的出现
[00:30.74]过去的往事就如烟
[00:33.60]在眼前 什么都 不欠
[00:37.56]你是下雨时的屋檐
[00:41.44]那份爱没时限
[00:45.06]幸福就在我们指尖
[00:49.02]感动得 模糊了 视线
[00:53.14]那憧憬的 一转眼
[00:56.80]一瞬间 就能实现
[00:59.66]在有生之年
[01:01.28]My only girl friend
[01:06.02]My only girl friend
[01:19.40]曾经有过一些时候
[01:22.36]以为所谓的自由
[01:27.44]是每个路口往后只有
[01:29.66]我一个人走
[01:31.20]曾经我以为成熟
[01:32.82]是寂寞能够承受
[01:35.42]收起了 孤独的
[01:37.12]那一双手
[01:37.60]有点奇怪
[01:38.34]天使带你来
[01:40.18]叫我期待重新振作起来
[01:44.76]别让自己后悔
[01:46.58]把眼泪收回
[01:48.40]不跟谁 斗苦斗累
[01:50.60]感谢你的出现
[01:52.54]过去的往事就如烟
[01:55.84]在眼前 什么都 不欠
[01:58.54]你是下雨时的屋檐
[02:02.62]那份爱没时限
[02:05.70]幸福就在我们指尖
[02:09.76]感动得 模糊了 视线
[02:13.88]那憧憬的 一转眼
[02:17.90]一瞬间 就能实现
[02:21.00]在有生之年
[02:23.00]不知道该怎么说
[02:26.04]感谢的话这么多
[02:28.08]你就像是救了我
[02:30.18]在广阔寂寞漩涡解脱
[02:35.66]感谢上天杰作
[02:38.48]管结果 是对 是错 是福 是祸
[02:41.36]使我 对爱再没那么多疑惑
[02:45.46]Oh it's hard to believe it
[02:55.16]Oh it's hard to believe it
[03:05.64]I don't believe it babe
[03:19.92]想不想到原来是你
[03:25.02]爱来爱去为了等你
[03:28.04]猜不猜到因为有你
[03:30.98]爱来爱去有了目的
[03:33.60]感谢你的出现
[03:39.28]过去的往事就如烟
[03:43.98]在眼前 什么都 不欠
[03:47.60]你是下雨时的屋檐
[03:51.78]那份爱没时限
[03:53.72]幸福就在我们指尖
[03:58.66]感动得 模糊了 视线
[04:02.74]那憧憬的 一转眼
[04:05.26]一瞬间 就能实现
[04:08.40]在有生之年
[04:09.78]My only girl friend
[04:17.40]My only girl friend`
    },
    {
      title: "Love Song",
      artist: "方大同",
      album: "未來 Wonderland",
      file: "love-song.mp3",
      cover: "cover-love-song.jpg",
      lyric: `[00:20.94]我写了这首歌 是一首简单的
[00:27.14]不复杂也不难唱的那一种歌
[00:33.40]这不是那种 只剩下那钢琴的歌
[00:38.04]也不是那种 不能只是朋友的歌
[00:41.70]这不是那种 两个人的故事写在一本小说
[00:46.92]那小说里有谁会在花田里犯了错
[00:50.58]这就是一首写给你听的一个
[00:52.94]Love song 一直想写一首
[00:57.00]Love song 你给了我一首
[01:04.30]Love song 那DJ会播放
[01:09.52]这也许会上榜
[01:11.44]不过我只想写出一首
[01:13.54]Love song 一直想写一首
[01:18.48]Love song 你给了我一首
[01:24.60]你就像那夏天的凉风
[01:26.88]吹过我的面孔 情翔飞
[01:29.82]在我心底 你就是我第一
[01:33.96]想说爱你
[01:37.88]我写了这首歌 是一首简单的
[01:47.50]不复杂也不难唱的那一种歌
[01:53.28]这不是那种 童话里会遇见的歌
[01:58.94]也不是那种 真真切切爱我的歌
[02:02.32]这不是那种 两个人的故事写在一本小说
[02:07.28]那小说里有谁陪她看流星再降落
[02:10.18]这就是一首写给你听的一个
[02:13.30]Love song 一直想写一首
[02:16.92]Love song 你给了我一首
[02:22.90]Love song 那DJ会播放
[02:28.10]这也许会上榜
[02:30.90]不过我只想写出一首
[02:33.32]Love song 一直想写一首
[02:37.40]Love song 你给了我一首
[02:43.78]你就像那夏天的凉风
[02:47.12]吹过我的面孔 情翔飞
[02:49.66]在我心底 你就是我第一
[02:53.76]想说爱你
[02:55.16]如果你是一幅画
[02:59.26]你会是最珍贵的一幅画
[03:03.28]如果那画家是梵高的话
[03:06.04]有何贵人前来有钱花
[03:08.78]个个向你求嫁
[03:10.94]梵高他说 你们都该回家
[03:14.02]又或者你是 melody 就是最动听
[03:17.82]所有的人都会跟着你齐唱
[03:21.46]就算在夜晚 你的星太亮
[03:25.00]让我忘了月亮代表我的
[03:27.66]Love song 你给了我一首
[03:33.04]Love song 那DJ会播放
[03:43.00]这也许会上榜
[03:45.88]不过我只想写出一首
[03:48.20]Love song 一直想写一首
[03:52.00]Love song 你给了我一首
[03:59.64]Love 你就像那夏天的凉风
[04:06.54]吹过我的 情翔飞
[04:10.18]在我心底 你就是我第一`
    },
    {
      title: "雨天",
      artist: "孙燕姿",
      album: "My Story, Your Song",
      file: "yutian.mp3",
      cover: "cover-yutian.jpg",
      lyric: `[00:17.00]站在十字路的交点
[00:21.06]该怎么走 我却只想回头
[00:29.94]除了你给的伞 我再也没有
[00:38.68]别的借口 去拥有你的什么
[00:48.24]你能体谅我有雨天
[00:53.20]偶尔胆怯你都了解
[00:56.68]过去那些 大雨落下的瞬间
[01:02.40]我突然发现
[01:05.69]谁能体谅我的雨天
[01:10.05]所以情愿回你身边
[01:13.74]此刻脚步会慢一些
[01:18.12]如此坚决 你却越来越远
[01:42.88]牵手和分手来自同一双手
[01:48.04]做回朋友 我却悔恨不懂挽留
[01:54.32]你能体谅我有雨天
[02:00.50]偶尔胆怯你都了解
[02:04.52]过去那些 大雨落下的瞬间
[02:10.02]我突然发现
[02:12.68]谁能体谅我的雨天
[02:17.22]所以情愿回你身边
[02:21.44]此刻脚步会慢一些
[02:25.26]如此坚决 你却越来越远
[02:32.68]是否太晚 路已走远
[02:40.34]我的眼眶泪太满 走不回你身边
[02:46.16]你能体谅我有雨天
[02:50.58]偶尔胆怯你都了解
[02:54.58]过去那些 大雨落下的瞬间
[03:00.06]我突然发现
[03:02.74]谁能体谅 我的雨天
[03:09.32]此刻脚步会慢一些
[03:15.12]如此坚决 你却越来越远`
    },
    {
      title: "关于爱的定义",
      artist: "方大同",
      album: "回到未来",
      file: "guanyuaide.mp3",
      cover: "cover-mai-enli.jpg",
      lyric: `[00:14.82]LOVE 用色彩最美丽
[00:21.10]用歌声最甜蜜无法形容
[00:25.68]爱情流动在你走过的空气里
[00:31.36]多么爱你
[00:33.64]只要 天空开始下雨
[00:39.20]想念在心里就漫漫而来
[00:44.16]在熟悉却寂寞的城市 爱如此的迂回
[00:50.34]是还要等多久 好近又好远
[00:54.74]现在的我该如何 能走进你最深的心
[01:02.02]要多久 有些花会晚开
[01:05.98]多久 有些人要等待
[01:09.50]多久 为了你一句话 Baby
[01:14.22]那一句话 Baby
[01:17.44]要等多久 痴心像个小孩
[01:21.66]多久 每天都在期待
[01:24.74]有时候 转一个弯的幸福
[01:28.92]才是最真的幸福
[01:36.28]当 天空开始下雨
[01:41.48]想念在心里就漫漫而来
[01:46.44]在熟悉却寂寞的城市 爱如此的迂回
[01:52.74]是还要等多久 好近又好远
[01:57.20]现在的我该如何 能走进你最深的心
[02:04.24]要多久 有些花会晚开
[02:08.30]多久 有些人要等待
[02:11.78]多久 为了你一句话 Baby
[02:16.20]那一句话 Baby
[02:18.82]要等多久 痴心像个小孩
[02:23.54]多久 每天都在期待
[02:27.00]有时候 转一个弯的幸福
[02:31.20]才是最真的幸福
[02:34.74]爱是没有回头的路
[02:39.60]关于爱的定义模糊
[02:42.94]就算最后受了伤害 不在乎
[02:47.84]不在乎 BABY 你就是最甜蜜
[02:54.34]是又痛又傻
[02:56.04]我的心 都不会退 只是爱你
[03:02.12]My heart 并无所求
[03:24.82]要多久 有些花会晚开
[03:28.70]多久 有些人要等待
[03:31.44]多久 为了你一句话 Baby
[03:35.82]那一句话 Baby
[03:40.38]要等多久 痴心像个小孩
[03:44.32]多久 每天都在期待
[03:46.42]有时候 转一个弯的幸福
[03:51.68]才是最真的幸福`
    },
    {
      title: "Welcome To New York",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "welcome-new-york.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:31.74]Walking through a crowd
[00:34.24]The village is aglow
[00:38.64]Kaleidoscope of loud heartbeats under coats
[00:41.64]Everybody here wanted something more
[00:43.98]Searching for a sound we hadn't heard before
[00:45.40]And it said
[00:48.28]Welcome to New York
[00:49.92]It's been waiting for you
[00:52.94]Welcome to New York
[00:55.68]Welcome to New York
[00:57.52]Welcome to New York
[00:59.30]It's been waiting for you
[01:03.20]Welcome to New York
[01:04.82]Welcome to New York
[01:10.38]It's a new soundtrack I could dance to this beat, beat
[01:12.06]Forevermore
[01:17.56]The lights are so bright
[01:20.30]But they never blind me, me
[01:22.12]Welcome to New York
[01:23.94]It's been waiting for you
[01:28.30]Welcome to New York
[01:30.76]Welcome to New York
[01:33.34]When we first dropped our bags
[01:36.38]On apartment floors
[01:38.58]Took our broken hearts
[01:40.58]Put them in a drawer
[01:42.64]Everybody here was someone else before
[01:44.28]And you can want who you want
[01:46.96]Boys and boys and girls and girls
[01:48.74]Welcome to New York
[01:50.56]It's been waiting for you
[01:53.72]Welcome to New York
[01:56.24]Welcome to New York
[01:58.06]Welcome to New York
[02:01.40]It's been waiting for you
[02:03.74]Welcome to New York
[02:08.42]Welcome to New York
[02:10.38]It's a new soundtrack I could dance to this beat, beat
[02:12.48]Forevermore
[02:18.84]The lights are so bright
[02:20.84]But they never blind me, me
[02:22.84]Welcome to New York
[02:25.88]It's been waiting for you
[02:28.02]Welcome to New York
[02:31.12]Welcome to New York
[02:34.12]Like any great love
[02:36.20]It keeps you guessing
[02:38.24]Like any real love
[02:44.82]It's ever changing
[02:48.34]Like any true love
[02:49.92]It drives you crazy
[02:51.82]But you know you wouldn't change Anything, anything, anything…
[02:54.66]Welcome to New York
[02:57.52]It's been waiting for you
[02:59.18]Welcome to New York
[03:02.72]Welcome to New York
[03:04.92]Welcome to New York
[03:07.04]It's been waiting for you
[03:08.82]Welcome to New York
[03:10.44]Welcome to New York
[03:12.32]It's a new soundtrack I could dance to this beat
[03:14.18]The lights are so bright
[03:15.18]But they never blind me
[03:17.04](Welcome to New York) new soundtrack
[03:18.66]It's been waiting for you
[03:20.74](Welcome to New York) The lights are so bright
[03:22.76]But they never blind me
[03:26.18](Welcome to New York) so bright
[03:26.18]But they never blind me
[03:26.18](Welcome to New York)`
    },
    {
      title: "Style",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "style.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:22.52]Midnight, you come and pick me up, no headlights
[00:30.86]Long drive, could end in burning flames or paradise
[00:39.78]Fade into view, oh,
[00:44.12]It's been a while since I have even heard from you
[00:47.14](Heard from you)
[00:52.58]I should just tell you to leave 'cause I
[00:55.74]Know exactly where it leads but I
[00:59.44]Watch it go round and round each time
[01:03.96]You got that James Dean daydream look in your eye
[01:07.90]And I got that red lip, classic thing that you like
[01:11.64]And when we go crashing down, we come back every time
[01:15.92]'Cause we never go out of style, we never go out of style
[01:19.86]You've got that long hair slick back, white t-shirt
[01:23.82]And I got that good girl faith and a tight little skirt
[01:27.66]And when we go crashing down, we come back every time
[01:31.04]'Cause we never go out of style, we never go out of style
[01:35.48]So it goes, he can't keep his wild eyes on the road
[01:39.04]Takes me home, lights are off he's taking off his coat
[01:45.50](Hm yeah)
[01:54.76]I say "I've heard that you've been out and about with some other girl"
[02:01.34](Some other girl)
[02:05.94]He says "What you've heard is true but I
[02:12.52]Can't stop thinking about you and I."
[02:15.08]I said "I've been there too a few times"
[02:18.00]'Cause you got that James Dean daydream look in your eye
[02:21.28]And I got that red lip, classic thing that you like
[02:26.02]And when we go crashing down, we come back every time
[02:30.02]'Cause we never go out of style, we never go out of style
[02:34.22]You've got that long hair slick back, white t-shirt
[02:38.18]And I got that good girl faith and a tight little skirt
[02:41.80](A tight little skirt)
[02:45.74]And when we go crashing down, we come back every time
[02:49.38]'Cause we never go (We never go) out of style, we never go out of style
[02:53.58]Take me home
[02:56.94]Just take me home
[02:59.90]Yeah just take me home, oh
[03:10.12](Out of style) You got that James Dean daydream look in your eye
[03:22.30]And I got that red lip, classic thing that you like
[03:27.06]And when we go crashing down, we come back every time
[03:31.78]'Cause we never go out of style, we never go out of style`
    },
    {
      title: "Blank Space",
      artist: "Taylor Swift",
      album: "1989 (Taylor's Version)",
      file: "blank-space.mp3",
      cover: "cover-1989.jpg",
      lyric: `[00:01.40]Nice to meet you, where you been?
[00:07.56]I could show you incredible things
[00:09.86]Magic, madness, heaven, sin
[00:13.62]Saw you there and I thought
[00:15.32]Oh my God, look at that face
[00:17.06]You look like my next mistake
[00:19.26]Love's a game, wanna play?
[00:27.60]New money, suit and tie
[00:29.64]I can read you like a magazine
[00:32.60]Ain't it funny, rumors fly
[00:34.78]And I know you heard about me
[00:37.02]So hey, let's be friends
[00:39.02]I'm dying to see how this one ends
[00:41.10]Grab your passport and my hand
[00:43.22]I can make the bad guys good for a weekend
[00:44.70]So it's gonna be forever
[00:46.88]Or it's gonna go down in flames
[00:49.54]You can tell me when it's over
[00:51.38]If the high was worth the pain
[00:53.96]Got a long list of ex-lovers
[00:56.44]They'll tell you I'm insane
[00:59.38]'Cause you know I love the players
[01:01.82]And you love the game
[01:05.02]'Cause we're young and we're reckless
[01:06.78]We'll take this way too far
[01:09.50]It'll leave you breathless
[01:12.38]Or with a nasty scar
[01:15.76]Got a long list of ex-lovers
[01:17.72]They'll tell you I'm insane
[01:20.92]But I've got a blank space, baby
[01:23.80]And I'll write your name
[01:31.62]Cherry lips, crystal skies
[01:34.12]I could show you incredible things
[01:37.42]Stolen kisses, pretty lies
[01:39.96]You're the King, baby, I'm your Queen
[01:42.04]Find out what you want
[01:44.58]Be that girl for a month
[01:46.74]Wait, the worst is yet to come, oh no
[01:52.00]Screaming, crying, perfect storms
[01:54.44]I can make all the tables turn
[01:57.34]Rose garden filled with thorns
[01:59.78]Keep you second guessing like
[02:02.02]"Oh my God, who is she?"
[02:04.62]I get drunk on jealousy
[02:06.78]But you'll come back each time you leave
[02:08.36]'Cause, darling, I'm a nightmare dressed like a daydream
[02:10.72]So it's gonna be forever
[02:13.42]Or it's gonna go down in flames
[02:15.72]You can tell me when it's over
[02:17.10]If the high was worth the pain
[02:19.56]Got a long list of ex-lovers
[02:22.66]They'll tell you I'm insane
[02:25.70]'Cause you know I love the players
[02:27.68]And you love the game
[02:30.74]'Cause we're young and we're reckless
[02:33.34]We'll take this way too far
[02:35.92]It'll leave you breathless
[02:38.66]Or with a nasty scar
[02:41.40]Got a long list of ex-lovers
[02:44.40]They'll tell you I'm insane
[02:46.82]But I've got a blank space, baby
[02:50.10]And I'll write your name
[02:53.60]Boys only want love if it's torture
[02:57.62]Don't say I didn't say, I didn't warn ya
[03:01.24]Boys only want love if it's torture
[03:04.86]Don't say I didn't say, I didn't warn ya
[03:08.30]So it's gonna be forever
[03:11.10]Or it's gonna go down in flames
[03:13.86]You can tell me when it's over
[03:16.04]If the high was worth the pain
[03:18.24]Got a long list of ex-lovers
[03:20.82]They'll tell you I'm insane
[03:23.60]'Cause you know I love the players
[03:26.16]And you love the game
[03:28.66]'Cause we're young and we're reckless
[03:31.18]We'll take this way too far
[03:33.92]It'll leave you breathless
[03:36.40]Or with a nasty scar
[03:39.40]Got a long list of ex-lovers
[03:41.84]They'll tell you I'm insane
[03:44.42]But I've got a blank space, baby
[03:46.80]And I'll write your name`
    },
    {
      title: "太聪明",
      artist: "陈绮贞",
      album: "Groupies 吉他手",
      file: "taicongming.mp3",
      cover: "cover-groupies.jpg",
      lyric: `[00:07.00]总以为谜一般难懂的我
[00:12.56]在你了解了以后
[00:16.46]其实也没什么
[00:19.20]我总是忽冷又忽热
[00:23.56]隐藏我的感受
[00:26.52]只是怕爱你的心被你看透
[00:39.36]猜的没错想得太多
[00:43.30]不会有结果
[00:47.12]被你看穿了以后
[00:50.98]我更无处可躲
[00:53.00]我开始后悔不应该太聪明的卖弄
[01:00.18]只是怕亲手将我的真心葬送
[01:12.64]我猜着你的心
[01:16.44]要再一次确定
[01:20.08]遥远的距离都是因为太过聪明
[01:27.58]要猜着你的心
[01:31.32]要再一次确定
[01:34.94]混乱的思绪都是因为
[01:39.24]太想靠近你
[01:43.84]猜的没错想得太多
[01:46.62]不会有结果
[01:50.26]被你看穿了以后
[01:53.46]我更无处可躲
[01:56.20]我开始后悔不应该
[02:00.78]太聪明的卖弄
[02:03.24]只是怕亲手将我的真心葬送
[02:47.74]我猜着你的心
[02:51.36]要再一次确定
[02:54.92]遥远的距离
[02:57.92]都是因为太过聪明
[03:02.50]要猜着你的心
[03:06.46]要再一次确定
[03:09.86]混乱的思绪
[03:13.04]都是因为太想靠近你
[03:18.04]猜的没错想得太多
[03:21.18]不会有结果
[03:24.64]被你看穿了以后
[03:27.98]我更无处可躲
[03:30.82]我开始后悔不应该
[03:34.92]太聪明的卖弄
[03:37.84]只是怕亲手将我的真心葬送
[03:43.52]只是怕亲手将我的真心葬送
[03:50.94]我开始后悔不应该
[03:56.42]太聪明的卖弄
[03:57.92]只是怕亲手将我的真心葬送`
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
