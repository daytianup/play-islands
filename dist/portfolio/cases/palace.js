Object.assign(window.playIslandCases, {
  palace1: {
    name: "小主快跑之初入宫廷",
    label: "宫廷跑酷 · 前篇",
    english: "Palace Beginnings",
    heading: "把入宫的过程，做成能亲手跑过的三章。",
    lead: "在宫门遇见沈眉庄，在雪夜约一只伙伴，最后踏着水上的移动台登场。入宫故事在跑酷、游园和角色对话中展开。",
    theme: "palace",
    hero: "media/palace-front-hero.jpg",
    film: {
      src: "../media/palace1.mp4",
      poster: "media/palace-front-hero.jpg",
      caption: "选秀宫苑、雪夜梅园、水上舞台 · 游戏实景航拍",
    },
    mechanic: {
      title: "从宫门跑到水上舞台",
      intro: "每章入口都可选自由游园或跑酷挑战。沿侧路能遇见宫人和伙伴，循踏板向上闯到章末可以领章印。",
      controls: [
        {
          label: "选秀入宫",
          title: "从宫门起步",
          body: "穿过回廊，在海棠庭与沈眉庄交谈。跑酷从宽石台开始，让玩家练习起跳与落地。",
          image: "media/palace-c1-courtyard.jpg",
          alt: "选秀宫苑里，玩家站在花树和红墙前与沈眉庄对话。",
          points: [
            { label: "跌落重试", text: "回到已解锁的安全点，再试一次起跳。" },
            { label: "过章领印", text: "跑到章末收下第一枚章印，进入倚梅雪夜。" },
          ],
        },
        {
          label: "倚梅雪夜",
          title: "沿着灯光穿过雪夜",
          body: "灯火照着雪池和回廊。游园时可以停下来祈愿，也能邀请雪狐同行。",
          image: "media/palace-c2-snow.jpg",
          alt: "玩家走在雪夜梅园的廊下，右侧是回廊围出的水池。",
          points: [
            { label: "雪地落点", text: "从覆雪的石台跳向池边，沿踏板和回廊前进。" },
            { label: "走进宴庭", text: "在夜色中跑完第二章，下一站是灯亮起来的水上舞台。" },
          ],
        },
        {
          label: "一舞惊鸿",
          title: "踩着移动台登场",
          body: "等水上的移动台靠近，再借它跳向舞台。跑完第三章，角色在花瓣中升起，画面切入惊鸿封赏。",
          image: "media/palace-c3-stage.jpg",
          alt: "一舞惊鸿结局实机画面，角色在殿前升起，四周飘着花瓣。",
          note: "11 月 21 日 · 终章实机",
          points: [
            { label: "水上重试", text: "落水后回到已解锁的安全点，重新找准移动台的节奏。" },
            { label: "礼成后游园", text: "结尾播完，角色回到舞台前，可以接着游园。" },
          ],
          video: {
            src: "media/palace-c3-stage.mp4",
            poster: "media/palace-c3-stage-video.jpg",
            label: "看早期水上跑酷试玩",
            caption: "水上踏板试玩",
          },
        },
      ],
    },
    metrics: {
      title: "前篇上线后的 11 天",
      caption: "2026.11.20–11.30 · 11 天",
      stats: [
        { value: "287", label: "日活跃 UV 峰值", note: "11 月 21 日" },
      ],
      bars: {
        title: "日均活跃 UV",
        unit: "UV",
        max: 100,
        rows: [
          { label: "初入宫廷", value: 84.7 },
          { label: "平台同期均值", value: 96.3, reference: true },
        ],
      },
    },
    related: [{ id: "palace2", label: "后篇 · 从甘露山路到帝路终章" }],
  },
  palace2: {
    name: "小主快跑之逆袭登基",
    label: "宫廷跑酷 · 后篇",
    english: "The Imperial Ascent",
    heading: "最后一跳之后，玩家终于登上御阶。",
    lead: "从云间栈桥回到宫城，穿过仪仗与旋转屏风，最后跃上御阶。通关后，角色在御座前升起，迎来登基大典。",
    theme: "palace",
    hero: "media/palace-back-hero.jpg",
    film: {
      src: "../media/palace2.mp4",
      poster: "media/palace-back-hero.jpg",
      caption: "云间栈道、回宫仪仗、登基御阶 · 游戏实景航拍",
    },
    mechanic: {
      title: "从云谷走到御座前",
      intro: "后篇可以单独开局。山路让玩家先熟悉高处落点，回宫后再把锦台、屏风和御阶接成逐步爬升的挑战。",
      controls: [
        {
          label: "甘露山路",
          title: "沿山栈穿过云谷",
          body: "木栈桥连起山寺和观景亭。可以停步观云、和宫人交谈，也能沿着山石踏板向上挑战。",
          image: "media/palace-c4-mountain.jpg",
          alt: "甘露山路实机画面，玩家站在云谷旁的观景亭内，与宫人相遇。",
          points: [
            { label: "山间落点", text: "从木栈转上石台，在高差里练习判断落点。" },
            { label: "回宫", text: "跑到终点领印，回到宫城迎接仪仗。" },
          ],
        },
        {
          label: "回宫扬威",
          title: "沿仪仗旁的锦台向上跑",
          body: "从云谷回到宫城，在仪仗旁与槿汐重逢。朱红锦台和回纹石台从庭院抬高，指向下一座宫门。",
          image: "media/palace-c5-procession.jpg",
          alt: "回宫扬威实机画面，玩家在红墙与宫亭前与槿汐对话。",
          points: [
            { label: "步入仪仗", text: "沿宫道游览，停下来听一段迎归对话。" },
            { label: "领印进终章", text: "跳过锦台，跑到章末收下本作第二枚章印。" },
          ],
        },
        {
          label: "帝路终章",
          title: "闯过机关，在御座前升起",
          body: "游客可以入庭观礼。跑酷玩家等旋转屏风让开，借移动印纹台接上御阶。到顶后角色升起，画面切入登基大典。",
          image: "media/palace-c6-ascent.jpg",
          alt: "帝路终章本地实机画面，玩家在金色御座前升起，身旁有金色花火。",
          note: "11 月 21 日 · 终章实机",
          points: [
            { label: "过印纹台", text: "等移动台靠近再跳，落到安全点，再接上最后几级御阶。" },
            { label: "登基礼成", text: "结尾播完，角色落回御座前，可以继续在宫苑里走动。" },
          ],
          video: {
            src: "media/palace-c6-ascent.mp4",
            poster: "media/palace-c6-ascent-video.jpg",
            label: "看御座飞升航拍",
            caption: "御座飞升",
          },
        },
      ],
    },
    metrics: {
      title: "后篇上线后的 9 天",
      caption: "2026.11.22–11.30 · 9 天",
      stats: [
        { value: "355", label: "日活跃 UV 峰值", note: "11 月 25 日" },
      ],
      bars: {
        title: "日均活跃 UV",
        unit: "UV",
        max: 100,
        rows: [
          { label: "逆袭登基", value: 79.6 },
          { label: "平台同期均值", value: 91.8, reference: true },
        ],
      },
    },
    related: [{ id: "palace1", label: "前篇 · 从选秀宫苑到水上舞台" }],
  },
});
