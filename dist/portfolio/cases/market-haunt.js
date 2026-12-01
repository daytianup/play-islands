Object.assign(window.playIslandCases, {
  market: {
    name: "超市零元购",
    label: "收集经营",
    english: "Zero-Cost Market",
    heading: "拿得越多，结账前越难走。",
    lead: "从货架抱起商品，叠成高高一摞。回收银台结小票，交齐第一张零食清单就能试用汽水车。",
    theme: "market",
    hero: "media/market-hero.webp",
    mechanic: {
      title: "从货架到收银台",
      intro: "拿几件、何时回头，由你决定。",
      controls: [
        {
          label: "拿商品",
          title: "在货架间挑货",
          body: "照着三格清单拿货。首张清单需要面包、饮品和一份任意零食。",
          image: "media/market-live-bread.webp",
          alt: "角色站在烘焙台前，画面弹出拿起香香面包的提示，左侧显示扫货清单。",
        },
        {
          label: "搬回去",
          title: "叠得越高，走得越慢",
          body: "拿到的商品叠在身前。你可以抱满一趟，也可以轻装多跑几趟。",
          image: "media/market-live-carry.webp",
          alt: "玩家已拿起面包，左侧负重显示改变，面包台提示放下最后一件。",
          points: [
            { label: "一路搬回去", text: "越重越慢，想走快就早点回收银台。" },
          ],
        },
        {
          label: "结小票",
          title: "在收银台前停一下",
          body: "在收银区稍停，商品会自动结账。小票记下这趟收获，符合清单的商品会填上对应格子。",
          image: "media/market-live-checkout.webp",
          alt: "角色站在收银区，底部显示结算小票，左侧扫货清单的面包条目变为已交付。",
        },
        {
          label: "试用购物车",
          title: "交齐清单，带汽水车再逛一圈",
          body: "交齐第一张清单，就能在本房试用汽水车，推着它再逛一圈。",
          image: "media/market-live-cart.webp",
          alt: "游戏内打开我的购物车，界面列出汽水车、毛绒车和星光车。",
        },
      ],
    },
    metrics: {
      title: "上线后的活跃用户",
      caption: "2026.09.30–11.30 · 62 天",
      stats: [
        { value: "1,695", label: "单日活跃 UV 峰值", note: "10 月 1 日" },
      ],
      bars: {
        title: "日均活跃 UV",
        unit: "人",
        max: 350,
        rows: [
          { label: "超市零元购", value: 294.6 },
          { label: "平台同期均值", value: 308.8, reference: true },
        ],
      },
    },
    related: [
      { id: "moon", label: "流浪月球" },
      { id: "snack", label: "零食冲冲冲" },
    ],
  },
  haunt: {
    name: "这桌闹鬼啦！",
    label: "节日跑酷",
    english: "Haunted Desktop",
    heading: "同样是巨桌，这次玩家追着南瓜过山车跑。",
    lead: "从讨糖门铃出发，踩过糖桥、蛛网和魔法书。途中可以停下来弹琴、坐过山车，最后在桌顶漂浮赏月。",
    theme: "haunt",
    hero: "media/haunt-hero.webp",
    film: {
      src: "../media/haunt.mp4",
      poster: "media/haunt-hero.webp",
      caption: "30 秒实景航拍，从讨糖门铃飞到桌顶星轮。",
    },
    mechanic: {
      title: "从讨糖到桌顶",
      intro: "六章跑酷一路向上，跑累了就在桌边歇一会儿。",
      controls: [
        {
          label: "踩门铃",
          title: "先把三声门铃踩响",
          body: "沿着糖纸夜市的踏板前进。按顺序踩响三只门铃，就能在手账里留下一件小纪念。",
          image: "media/haunt-bell.webp",
          alt: "工作桌下，三块粉色踏板上的蓝色圆形门铃排成一列。",
          note: "场景航拍",
          points: [
            { label: "听觉反馈", text: "每踩对一只，响一声门铃" },
          ],
          audio: { src: "media/haunt-bells.mp3", label: "听三声门铃" },
        },
        {
          label: "停下来弹琴",
          title: "桌边有一架能弹的琴",
          body: "走近钢琴就能坐下演奏，附近的朋友也能听见。",
          image: "media/haunt-piano.webp",
          alt: "女巫工作桌上的黑色钢琴、琴凳和一旁的药水瓶。",
          note: "场景航拍",
          points: [
            { label: "按键反馈", text: "琴键下压，音符在场景里响起" },
          ],
          audio: { src: "media/haunt-piano.mp3", label: "试听钢琴" },
        },
        {
          label: "坐过山车",
          title: "跟着南瓜车厢翻过高坡",
          body: "车厢沿桌边轨道爬坡、俯冲，再从圆环里倒翻过去。",
          image: "media/haunt-coaster.webp",
          alt: "橙色南瓜车厢沿暖铜色圆环轨道行进，背景是巨桌和粉色踏板。",
          note: "场景航拍",
          points: [
            { label: "乘车路线", text: "站台上车，绕一圈回站台" },
          ],
          video: {
            src: "media/haunt-coaster.mp4",
            poster: "media/haunt-coaster.webp",
            label: "看南瓜车翻圈",
            caption: "游戏场景航拍",
          },
        },
        {
          label: "登顶赏月",
          title: "过完六章，在桌顶停一会儿",
          body: "越过书页、蛛网和星轮，终点让角色缓缓漂浮起来。可以看成绩、留影，或回到终点。",
          image: "media/haunt-finish.webp",
          alt: "玩家漂浮在跑酷踏板上方，画面显示看成绩、回到终点和留影选项。",
          note: "游戏体验录屏",
          points: [
            { label: "抵达终点", text: "漂浮赏景，查看成绩后还能再跑" },
          ],
        },
      ],
    },
    metrics: {
      title: "上线后的活跃用户",
      caption: "2026.10.30–11.30 · 32 天",
      stats: [
        { value: "1,872", label: "首日活跃 UV", note: "10 月 30 日" },
      ],
      bars: {
        title: "日均活跃 UV",
        unit: "人",
        max: 220,
        rows: [
          { label: "这桌闹鬼啦！", value: 140 },
          { label: "平台同期均值", value: 194.7, reference: true },
        ],
      },
    },
    related: [
      { id: "tower", label: "这桌通天了！" },
      { id: "snack", label: "零食冲冲冲" },
    ],
  },
});
