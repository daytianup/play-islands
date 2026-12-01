Object.assign(window.playIslandCases, {
  moon: {
    name: "流浪月球",
    label: "月面探索 · 搜集搬运",
    english: "Lunar Outpost",
    heading: "捡得越多，越难带回去。",
    lead: "在月面捡零件，把收获一件件叠起来。堆得越高，跑得越慢。把物资带回回收站，攒出自己的第一艘飞船。",
    theme: "lunar",
    hero: "media/lunar-hero.jpg",
    film: {
      src: "../media/moon.mp4",
      poster: "../media/moon.jpg",
      caption: "月面实景航拍 · 从太阳能阵列到回收站、通信天线和火箭。",
    },
    mechanic: {
      title: "从捡起一枚零件到登船",
      intro: "再捡一件，还是先把手上的送回去？这道选择伴随每一次折返。",
      controls: [
        {
          label: "拾取负重",
          title: "东西越多，脚步越慢",
          body: "捡到的物资叠在角色身上，手里的收获一眼就能看见。重量增加后，跑速和跳跃高度都会下降。",
          image: "media/lunar-carry.jpg",
          alt: "角色在月面搬运一竖摞物资，旁边还有可拾取的零件",
          points: [
            { label: "看得见的负重", text: "每拿一件，手上的堆叠就多一层。" },
            { label: "走不动怎么办", text: "可以先放下最上面一件，腾出负重。" },
          ],
          video: { src: "media/lunar-carry.mp4", label: "看堆叠搬运实录" },
        },
        {
          label: "折返交付",
          title: "现在回收，还是再走远一点？",
          body: "远处还有高价值物资，身上这摞却已经拖慢了脚步。回到中央回收站，就能交付这一趟找到的物资。",
          image: "media/lunar-recycle.jpg",
          alt: "角色在中央回收站完成物资交付，画面显示获得 215 积分",
          points: [
            { label: "继续找", text: "多捡一件，可能多赚一笔，也要多背一段路。" },
            { label: "现在回收", text: "交掉手上的物资，让下一趟从空手开始。" },
          ],
          video: { src: "media/lunar-recycle.mp4", label: "看回收结算实录" },
        },
        {
          label: "开箱",
          title: "开箱之前，先想好怎么带走",
          body: "货仓可能吐出一地值钱零件，也可能失灵或震落手里的物资。决定绕不绕这一趟时，背着多少东西同样重要。",
          image: "media/lunar-chest.jpg",
          alt: "月面货仓开盖后，角色面前散落一批带拾取提示的贵重零件",
          points: [
            { label: "有机会多赚", text: "当场挑选高价值零件，留出重量带回回收站。" },
            { label: "也可能空手", text: "有时货仓失灵，开箱的时间就白花了。" },
          ],
          video: { src: "media/lunar-chest.mp4", label: "看开箱掉落实录" },
        },
        {
          label: "登船起飞",
          title: "攒出自己的飞船，坐上去起飞",
          body: "用一趟趟回收攒下的月球币买飞船。装备后就能登船起飞，从空中回望刚才走过的月面。",
          image: "media/lunar-flight.jpg",
          alt: "角色乘坐白色飞船从月面起飞，飞过航天火箭和悬挂的贡献榜",
          points: [
            { label: "攒船", text: "从铁皮小艇起步，逐步收藏更大的飞船。" },
            { label: "飞起来", text: "亲自登上自己的船，从月面起飞。" },
          ],
          video: { src: "media/lunar-flight.mp4", label: "看登船起飞实录" },
        },
      ],
    },
    metrics: {
      title: "月面基地的活跃表现",
      caption: "2026.09.24–11.30 · 68 天",
      stats: [
        { value: "1,254", label: "单日活跃 UV 峰值", note: "9 月 25 日" },
        { value: "126.8", label: "日均活跃 UV", note: "68 天观察期" },
      ],
      bars: {
        title: "同期日均活跃",
        unit: "UV",
        max: 400,
        rows: [
          { label: "流浪月球", value: 126.8 },
          { label: "平台同期均值", value: 333.8, reference: true },
        ],
      },
    },
    related: [
      { id: "tower", label: "这桌通天了！ · 把攀爬做成主玩法" },
      { id: "market", label: "超市零元购 · 同样堆物，这次去结账" },
    ],
  },
  snack: {
    name: "零食冲冲冲",
    label: "零食主题跑酷",
    english: "Snack Sprint",
    heading: "踩上去，有声音，也有反应。",
    lead: "在巨大的零食游园会里往上跑。威化踩哪格裂哪格，果冻一松脚就弹回去。闯过四关，从塔顶一路冲线。",
    theme: "snack",
    hero: "media/snack-hero.jpg",
    film: {
      src: "media/snack-aerial.mp4?v=score2",
      poster: "media/snack-aerial.webp",
      caption: "游园会航拍 · 32 秒",
      nav: "航拍",
      action: "看航拍",
    },
    mechanic: {
      title: "零食踏板 ASMR",
      embed: { src: "media/snack-pads.html?v=8", title: "原版零食踏板 ASMR" },
      footage: [
        { src: "media/snack-asmr-1.mp4", poster: "media/snack-asmr-1.webp", label: "焦糖蛋挞、奶油面包" },
        { src: "media/snack-asmr-2.mp4", poster: "media/snack-asmr-2.webp", label: "紫葡萄果冻、草莓扭纹棉花糖" },
        { src: "media/snack-asmr-3.mp4", poster: "media/snack-asmr-3.webp", label: "巧克力威化、柠檬跳跳糖、海苔仙贝" },
      ],
      timelineTitle: "过了踏板关，接着怎么玩？",
      timeline: [
        {
          label: "123木头人",
          text: "绿灯向前，红灯停下。被裁判看见还在动，就会被送回本关起点。也可以借饼干盒遮住视线。",
          image: "media/snack-judge.jpg",
          alt: "发条裁判举着绿色通行灯，前方是饼干坡赛道",
        },
        {
          label: "抠糖饼",
          text: "拿糖针沿轮廓走，把糖饼上的图案完整抠出来。",
          image: "media/snack-sugar.jpg",
          alt: "玩家视角里的糖饼、糖针和图案轮廓",
        },
        {
          label: "梗图闯关",
          text: "看图选门。答对的那扇门会翻下来，变成能走过去的桥。",
          image: "media/snack-gates.jpg",
          alt: "玩家站在答对后翻平的牌桥上，身后是下一轮梗图选项",
        },
        {
          label: "冲线",
          text: "跳过塔顶的混合踏板，领到成绩卡，还能和宠物在冠军台合影。",
          image: "media/snack-finish.jpg",
          alt: "角色与兔子在塔顶冠军台合影，远处是刚刚跑完的混合踏板",
        },
      ],
    },
    metrics: {
      title: "开园前三天",
      caption: "2026.11.28–11.30 · 3 天",
      stats: [
        { value: "450.3", label: "日均活跃 UV", note: "开园前三天" },
        { value: "3.57×", label: "平台同期日均活跃", note: "平台均值 126.3 UV" },
        { value: "707", label: "单日活跃 UV 峰值", note: "11 月 29 日" },
      ],
      bars: {
        title: "同期日均活跃",
        unit: "UV",
        max: 500,
        rows: [
          { label: "零食冲冲冲", value: 450.3 },
          { label: "平台同期均值", value: 126.3, reference: true },
        ],
      },
    },
    related: [
      { id: "tower", label: "这桌通天了！ · 看巨物跑酷怎么设计路线" },
      { id: "haunt", label: "这桌闹鬼啦！ · 看跑酷在节日场景里怎么玩" },
    ],
  },
});
