// 第四期「毕业」拍卖会（DCT 暑期特辑）· H5 端上线
// 与小程序共用 cloudfunctions/submitSignup（issueId='vol04'）+ signups 集合
// 屏（home / about / review / review-detail / landing / detail / form / success），靠 hash 路由切换
// landing / form 由 renderV04Landing() / renderV04Form() 内联渲染（1:1 还原绿暑期特辑原型）

// ===== 期号常量 =====
const ISSUE_ID = 'vol04';
const ISSUE_NUMBER_CN = '四';

// ===== 报名开放开关（换期时改这里）=====
// vol04 于 2026.06.27 结束并退役 → 当前无开放报名的期次，所有「报名本期」入口收起。
// 下一期开放报名时：把 SIGNUP_OPEN 改回 true，并恢复 index.html 主页报名卡 + 本文件 announcements。
const SIGNUP_OPEN = false;

// ===== 全局 BRAND（home/about 共用） =====
const BRAND = {
  name: 'DCT',
  fullName: "Doctors' Crazy Thinking · Dog, Chef & Therapist",
  slogan: '认真地胡思乱想',
  slogans: [
    '在学术里保持严谨，在生活中追求热爱',
    '认真地胡思乱想',
    '客厅里的家庭学术沙龙',
    '一块精神自留地',
    '用科学的态度，聊天马行空的奇思妙想'
  ],
  announcements: [
    { type: 'info', text: '第四期 ·「毕业」拍卖会 已圆满结束 · 回顾已上线', date: '2026.06.27' },
    { type: 'info', text: '下一期主题酝酿中 · 欢迎在主页留言推荐话题', date: '' }
  ]
};

// ===== 历史期次（往期回顾用） =====
const PAST_ISSUES = [
  {
    id: 'vol04',
    number: 4,
    status: 'finished',   // 2026.06.27 已办完 → 进入「往期回顾」
    title: '「毕业」拍卖会',
    subtitle: '讲出来，拍卖掉，送它去往下一段旅程。',
    date: '2026.06.27',
    poster: 'assets/poster-vol04.png',
    summary: '第四期 DCT 是关于毕业、告别、断舍离的特辑。大家带着自己的物品、故事、玩笑和遗憾来到「陌生的朋友」，过往凝结的时间，重新开始流动。',
    photos: [
      'assets/vol04-group.jpg',
      'assets/vol04-speakers.jpg',
      'assets/vol04-guitar.jpg',
      'assets/vol04-venue.jpg',
      'assets/vol04-moments.jpg'
    ],
    // 第四期往期回顾 · 毕业拍卖会（绿 × 牛皮纸 · 专属版式 vol04-auction）
    recap: {
      variant: 'vol04-auction',
      heroImg: 'assets/vol04-group.jpg',
      heroBadge: '毕业特辑 · 当日留痕',
      heroCaption: 'DCT 第四期 · 陌生的朋友咖啡厅 · 2026.06.27',
      heroTitle: ['过往凝结的时间，'],
      heroTitleHl: '重新开始流动。',
      heroSub: '这一期 DCT，是关于毕业、告别、断舍离的特辑。',
      intro: {
        kicker: '§ 00 · 开拍之前',
        body: '大家带着自己的物品、故事、玩笑和遗憾来到这里——有的想拍卖掉，有的只想讲出来。落槌一响，过往凝结的时间，重新开始流动。'
      },
      lots: {
        kicker: '§ 01 · 当晚的告别 · 拍品名录',
        title: '每一件拍品背后，都是一段告别。',
        items: [
          { no: 'LOT 01', body: '有人分享没有选到真正热爱的专业的遗憾，却仍然用曲线救国的方式，靠近自己想要的生活。', hl: '曲线救国' },
          { no: 'LOT 02', body: '有人带着每一刻都仿佛无法承受的症状，却也在每一刻当中，不断追寻。', hl: '不断追寻' },
          { no: 'LOT 03', body: '包包大人的拍品告诉我们：男人大概都是靠不住的，但幸好——故事还可以靠得住。', hl: '故事还可以靠得住' },
          { no: 'LOT 04', body: '才华横溢的音乐人带来最新创作的《再见》，用音乐诉说时间的意义。', hl: '《再见》' }
        ],
        tail: '还有更多告别，落槌在了当晚。'
      },
      speakersImg: 'assets/vol04-speakers.jpg',
      speakersCaption: '讲述 · 举牌 · 落槌——告别被好好讲完',
      music: {
        kicker: 'LIVE ·《再见》',
        title: '用音乐，诉说时间的意义。',
        img: 'assets/vol04-guitar.jpg',
        caption: '当晚的现场音乐 · 原创新歌《再见》首唱'
      },
      parable: {
        kicker: '§ 02 · 刻舟求剑 · 新解',
        lead: '我们重新赋予「刻舟求剑」新的意义——',
        quote: '告别从来不是想象中\n那种干净利落的转身，\n也没有奇迹般的新生。',
        body: '告别发生在每一天重复的循环里，发生在相似日子之间细小的差异里。'
      },
      accept: {
        kicker: '§ 03 · 我们学到的',
        lines: ['我们接受缺失，', '接受有限的自我，', '接受无限的时间；'],
        hl: '也学习接纳真实的他人，接纳不断的开始。'
      },
      venueImg: 'assets/vol04-venue.jpg',
      venueCaption: '陌生的朋友 · 满座的夜晚',
      gallery: {
        kicker: '现场留痕',
        items: [
          { img: 'assets/vol04-hosts.jpg', cap: '主创与讲者 · 成交证明与拍品交接' },
          { img: 'assets/vol04-moments.jpg', cap: '狗狗、鲜花与一管骰子 · 夜里的小注脚' }
        ]
      },
      closing: {
        stamp: { en: 'GRADUATED', zh: '准许毕业', meta: 'VOL.04 · 2026.06.27' },
        lead: ['感谢大家的到来与在场，', '让 DCT 又拥有了一个', '幸福而深刻的夜晚。'],
        mission: ['你启你的程，', '它行它的路。'],
        invite: '认真地胡思乱想，欢迎来 DCT 坐坐～',
        signature: 'DCT · 第四期 · 毕业特辑 ·「毕业」拍卖会'
      }
    }
  },
  {
    id: 'vol03',
    number: 3,
    status: 'finished',
    title: '医美热时代的冷思考',
    subtitle: '当“变得更美”成为一种时代命题，它究竟意味着什么？',
    date: '2026.05.23',
    speaker: { name: '皮里士多德', title: '博士', org: '华西医院 · 皮肤科' },
    poster: 'assets/poster-vol03.jpg',
    summary: '第三期我们走出客厅，去到「陌生的朋友」咖啡厅，邀请华西皮肤科的皮里士多德博士，一起在“变得更好”的热潮里，保留一点“冷思考”——医美的边界在哪里、谁在定义“更美”，以及在改变之前，我们究竟想要什么。',
    highlights: [
      { quote: '想变美并不浅薄。但在改变之前，也许可以先问：我想实现的，是谁的想象？', author: 'DCT 第三期 · 现场金句' }
    ],
    // 第三期往期回顾 · 影院黑（cinematic dark）长图文
    recap: {
      variant: 'vol03-cinema',
      heroImg: 'assets/vol03-poster-kraft.png',
      heroBadge: '第三期 · 当日留痕',
      heroTitle: ['当我们谈论', '“变美”时，'],
      heroTitleHl: '我们在谈论什么？',
      heroSub: '一场关于医学、审美、凝视与自我的真诚讨论。',
      venue: {
        kicker: '§ 00 · 搬出客厅',
        title: ['这一期，', '我们搬出了客厅。'],
        body: '从家里的客厅，搬到武侯区棕南正街的「陌生的朋友」咖啡厅——一个属于更多人的公共场。',
        thanks: '特别感谢侯哥（店长）和丹姐（主理店员）的大力支持，提供了完美的场地。',
        img: 'assets/vol03-group.jpg',
        caption: 'DCT 第三期 · 陌生的朋友咖啡厅 · 2026.05.23'
      },
      spk: {
        kicker: 'SPEAKER · 本场主讲',
        name: '皮里士多德',
        role: '华西 · 皮肤科博士',
        img: 'assets/vol03-speaker.jpg',
        lead: '我们几乎从未听到，一位皮肤科医生如此坦诚地，谈论自己是如何理解医美的。',
        body: '相比消费者经验、平台种草，或各种理论视角下的批判，他把我们带回了具体的临床与行业现场。'
      },
      s1: {
        kicker: '§ 01 · 回到现场',
        title: ['医美既是一门', '医学技术，'],
        titleHl: '也是一种现实处境',
        body: '——它与身体、欲望、审美，和我们与自我的关系，紧紧相连。'
      },
      quote1: '医美不是简单地把"不美"当成病。\n真正的难点，是判断：\n哪些痛苦来自疾病，\n哪些来自审美\n哪些来自时代',
      slideImg: 'assets/vol03-slides.jpg',
      s2: {
        kicker: '§ 02 · 凝视是双向的',
        body1: '谈论审美时，我们很容易把自己放在"受害者"的位置——追问审美阴谋、标准美，追问资本与算法如何塑造欲望。',
        body2: '但今晚他也提醒我们：事情并不只是"我们被审美绑架了"这么单向。',
        hl: '我们承受凝视，也参与凝视；我们被观看，也借由外部的目光，重新观看自己。',
        aside: '雪崩的时候，每一片雪花其实都爽的批爆～🐂🍺'
      },
      s3: {
        kicker: '§ 03 · 第三者的目光',
        body: '于是我们不得不讨论：在"我"与"我"的关系之间，第三者的目光如何进入？我又如何允许它，拥有定义我的权力？',
        hl: '我们追求的并不只是美，而是"美"所被定义的那层隐喻。'
      },
      poem: {
        title: '《这不是你的职责》',
        orig: 'Non è il tuo lavoro',
        lines: ['如果你不愿意漂亮，', '就不必漂亮。'],
        tail: '这不是你的职责。'
      },
      s4: {
        kicker: '§ 04 · 渐行渐远',
        body: '当缺失、焦虑和渴望，被包装成可以由科学、医学和金钱解决的问题时，我们也可能，与最初的那个自己渐行渐远。',
        note: '这不是只属于医美的问题，而是人一生都要面对的课题。我们不想、也无法给出标准答案——因为那样，又会落入另一种阴谋。'
      },
      quote2: '或许，最好的医美，不是把\n所有人变成同一种脸。\n而是帮助一个人，\n在安全、清醒、有边界的前提下，\n更自在地成为自己。',
      people: {
        kicker: '§ 05 · 现场的人',
        title: '最珍贵的，是大家愿意把感受说出来。',
        body: '有人分享自己的矛盾，有人分享自己的不安，有人分享在"变美"和"接受自己"之间的摇摆，也有人分享，自己如何在他人的目光里，重新理解身体、面孔和自我。',
        hl: '真实的经验、真实的困惑、真实的表达，构成了这场讨论最有价值的部分。',
        imgs: ['assets/vol03-faces1.jpg', 'assets/vol03-faces2.jpg', 'assets/vol03-faces3.jpg']
      },
      gallery: {
        kicker: '现场留痕',
        items: [
          { img: 'assets/vol03-dessert.jpg', cap: 'Gia 主厨手作甜品 · 抹茶 / 黑松露巴斯克' },
          { img: 'assets/vol03-gift.jpg', cap: '一只手绘瓷盘，送给主讲 · 皮里士多德' }
        ]
      },
      closing: {
        lead: ['我们相信，大家会带着今晚', '被语言化的经验、矛盾与疑惑，', '回到各自的生活与身体里，', '慢慢长出自己的答案。'],
        mission: ['DCT 想做的，正是', '让问题被看见，', '让感受被听见，', '也让我们一起，认真地胡思乱想。'],
        invite: '欢迎来 DCT 坐坐～',
        signature: 'DCT · 第三期 · 医美热时代的冷思考'
      }
    }
  },
  {
    id: 'vol02',
    number: 2,
    status: 'finished',
    title: '六星之路',
    subtitle: '我的目标管理与坚持哲学',
    date: '2026.04.25',
    speaker: { name: '高晓蓉', title: '教授', org: '西南交通大学光电工程研究所' },
    poster: 'assets/vol02-cover.jpg',
    summary: '第二期我们请到了西南交大光电工程研究所的高晓蓉教授——一位马拉松「六星跑者」。她讲马拉松、读书会、英语单词打卡、博物馆公益讲解——一件一件都很认真，把每一件放进了无数个普通的一天。',
    photos: [
      'assets/vol02-speaker.jpg',
      'assets/vol02-cake-candle.jpg',
      'assets/vol02-audience.jpg',
      'assets/vol02-bowl.jpg',
      'assets/vol02-cake-slice.jpg'
    ],
    recap: {
      variant: 'candle-track',
      topic: '六星之路 · 我的目标管理与坚持哲学',
      attendees: '客厅 · 12 人',
      heroImg:      'assets/poster.png',
      candleImg:    'assets/vol02-cake-candle.jpg',
      speakerImg:   'assets/vol02-speaker.jpg',
      audienceImg:  'assets/vol02-audience.jpg',
      bowlImg:      'assets/vol02-bowl.jpg',
      cakeSliceImg: 'assets/vol02-cake-slice.jpg',
      heroBadge: 'SIX · STAR · FINISHER',
      heroTitle: ['白天她在跑道上，', '夜晚她在客厅里。'],
      heroSub: '一场关于理想、现实、坚持、疲惫、热爱与放弃的真诚对谈。',
      sixCities: ['东京', '波士顿', '伦敦', '柏林', '芝加哥', '纽约'],
      stats: [
        { num: '10,000', unit: '公里', label: '累计跑步里程' },
        { num: '1,314',  unit: '次',   label: '记录里的跑步次数' }
      ],
      section1Outro: ['那晚真正打动我们的，不是这六颗星——', '而是她把这六颗星，变成生活的一部分的方式。'],
      candleChapter: {
        marker: '§ 02 · 然而那天晚上',
        lines: ['她坐进我们小小的客厅，', '和我们聊起'],
        hl: '"如何安放自己"'
      },
      leadCap: '那',
      leadBody: '天晚上的客厅里，桌上是烛灯、橙玫瑰、莓果蛋糕；投影上是高老师跑过的六座城市。她讲马拉松，讲读书会，讲英语单词打卡，讲博物馆公益讲解——一件一件，都很认真。',
      leadHighlight: '六座城市',
      hook: {
        kicker: '那晚的核心提问',
        q1: '一个跑完',
        q1Hl: '六大满贯',
        q1Tail: '的人，',
        q2: '为什么坐进我们小小的客厅，',
        q3: '聊起',
        q3Hl: '"如何安放自己"',
        q3Tail: '？'
      },
      threadsKicker: '§ 03 · 我们顺着她，慢慢拆开了几条线索',
      threads: [
        '"六星"不是终点，而是一段日常生活的副产物',
        '怎样开始一件事，怎样重复，怎样在做了很多遍之后仍然重新看见它',
        '在不喜欢、甚至厌倦的时候，继续感受事情本身的细节',
        '我们缺的不是想象，是在想象成为现实之前，忍受焦虑的能力'
      ],
      sideCaption: '↑ 莓果碗 + Lotus · 蓝莓黑莓樱桃慕斯 · 那晚的所有甜，都是夜里的颜色',
      bigQuote: '所谓"六星"，是六座城市、六条赛道、六次出发。\n但真正打动我们的，是她怎样把一件事，一点点做成生活的一部分。',
      habitsKicker: '§ 04 · 那些"放进日常"的事',
      habitsTitle: '她"坚持"的，远不止跑步',
      habitsSub: '—— 单独拿出来每一件都不轻，她把它们放进了很多个普通的一天',
      habits: [
        { k: '跑步',           d: '日复一日，跑到 10,000 公里 · 第 1,314 次' },
        { k: '读书会',         d: '带领、组织、出席，不缺席' },
        { k: '英语单词打卡',   d: '每天一打卡，多年未断' },
        { k: '国际会议追踪',   d: '把全球研究节奏装进作息' },
        { k: '博物馆公益讲解', d: '把所学，反复讲给陌生人' },
        { k: '公益',           d: '建图书馆 · 资助学生 · 长期投入' }
      ],
      peakKicker: '§ 05 · 她带来的',
      peakMeta: ['FIELD · 04.25 · 21:08', '讲到第 1,314 次跑步时'],
      peakQuote: ['她带来的不是标准答案。', '而是一份非常具体、非常诚实的——'],
      peakHl: '生命材料',
      peakBody: '她身上有一种动人的生命力——那不是被包装出来的"励志感"，而是一种长期生活之后，仍然保有的敏锐、热情和安静。',
      majorsKicker: '§ 06 · 一个不大的客厅',
      majorsTitleLead: '坐下了',
      majorsTitleHl: '12 个不同专业',
      majorsTitleTail: '的思考',
      majors: ['光电', '电气', '医学', '哲学', '文字学', '人类学', '心理', '建筑', '法学', '材料', '历史', '计算机'],
      majorsBody: '每一次观点的碰撞，都让我们重新相信：跨学科交流的意义，不在于大家说同一种语言，而在于不同语言之间，仍然愿意互相翻译、互相靠近。',
      majorsBodyHl: '仍然愿意互相翻译、互相靠近',
      audienceCaption: ['那些原本悬浮在空中的想象，', '好像也因此慢慢有了——可以落脚的重量。'],
      thanksKicker: 'FROM · YOUR · HOSTS',
      thanksTitle: ['感谢那天晚上，', '来到 DCT 客厅坐坐的'],
      thanksHl: '每一位',
      thanksTail: '。',
      closingEssay: [
        '现代生活里，我们好像并不缺少想象——',
        '真正缺少的，',
        '是在想象变成现实的时间里，忍受焦虑的能力；',
        '是在树欲静而风不止的现实里，',
        '一次次学习——如何安放自己。'
      ],
      closingEssayHl: '如何安放自己',
      sheepTitle: 'DCT 不是给答案，',
      sheepIntro: '而是 ',
      sheepHl: '一起找一只走丢的羊',
      sheepTail: '。',
      closingP: '如果你也在某件事上长跑过、犹豫过、不喜欢过，又重新开始过——欢迎来 DCT 客厅坐坐 ～',
      signature: '— D · C · T · 2026 春末'
    },
    highlights: [
      { quote: '所谓"六星"，是六座城市、六条赛道、六次出发。但真正打动我们的，是她怎样把一件事，一点点做成生活的一部分。', author: 'DCT 第二期 · 现场金句' },
      { quote: '她带来的不是标准答案。而是一份非常具体、非常诚实的——生命材料。', author: 'DCT 第二期 · 编辑笔记' }
    ]
  },
  {
    id: 'vol01',
    number: 1,
    status: 'finished',
    title: '我们在客厅里聊了成人 ADHD',
    subtitle: '不是一场普通科普，也不是一次严肃讲座',
    date: '2026.03.28',
    speaker: { name: '曹叔', title: 'DCT 首席心理治疗师' },
    poster: 'assets/vol01-hero.jpg',
    photos: [
      'assets/vol01-hero.jpg',
      'assets/vol01-speaker-dogs.jpg',
      'assets/vol01-talk.jpg',
      'assets/vol01-dessert.jpg',
      'assets/vol01-cocktail.jpg'
    ],
    // recap · 客厅夜谈 D 版结构化字段（详情页变体 night-talk）
    recap: {
      variant: 'night-talk',
      topic: '成人 ADHD 与诊断扩张',
      attendees: '客厅 · 15 人',
      sub: '那天晚上的客厅里，灯亮着，狗在脚边，我们相遇',
      leadHero: 'assets/vol01-hero.jpg',
      speakerImg: 'assets/vol01-speaker-dogs.jpg',
      sideImgs: ['assets/vol01-dessert.jpg', 'assets/vol01-cocktail.jpg'],
      sideCaption: '也有甜点、酒、猫狗——和一些突然安静下来的瞬间。',
      hook: {
        kicker: '我们的问题',
        lines: [
          { text: '成人 ADHD，' },
          { text: '究竟是被医学发现的疾病，', accent: '被医学发现', color: 'amber' },
          { text: '还是被时代塑造出来的诊断？', accent: '被时代塑造', color: 'ember' }
        ]
      },
      threadsIntro: '我们顺着这个问题，慢慢拆开了几条线索 ——',
      threads: [
        'ADHD 如何从"儿童多动"逐渐走向"成人注意力问题"；',
        '精神、精神医学和药理学如何与人们理解痛苦的方式相互纠缠；',
        '媒体、畅销书和社交平台如何让越来越多人在诊断里认出自己；',
        '当"拖延、混乱、无法完成任务"被医学语言重新解释时——\n我们到底是在治疗疾病，还是在回应一个高绩效时代的焦虑。'
      ],
      bigQuote: '当我们把越来越多生活中的挫败交给医学来解释时，我们治愈的是疾病，还是现代社会对"完美表现"的焦虑？',
      closing: {
        title: '欢迎你也来，\n客厅里坐坐 ～',
        body: '有一点学术，有一点生活，有一点"不太正经"——但真的认真在想问题。'
      },
      keywords: ['成人 ADHD', '精神医学', '医疗化', '表现焦虑', '现代生活']
    },
    summary: '第一期 DCT 在玉林一间客厅里聊了「成人 ADHD」——主讲人曹叔抛出的问题是：成人 ADHD 究竟是被医学发现的疾病，还是被时代塑造出来的诊断？我们没有急着给答案，而是顺着这个问题拆开了精神医学史、诊断扩张、药物、媒体与高绩效焦虑等几条线索。',
    highlights: [
      { quote: '当我们把越来越多生活中的挫败交给医学来解释时，我们治愈的是疾病，还是现代社会对"完美表现"的焦虑？', author: 'DCT 第一期 · 现场金句' }
    ]
  }
];
const PAST_COUNT = PAST_ISSUES.length;

// ===== About · 创办者 ＋ DCT 三层意思 =====
// 注：原 ABOUT_SCENES 6 幕 CSS keyframes 动画已被 origin-story.mp4 视频替换
// （CHG-20260518-01 · 兑现 CHG-20260428-09 长期 TODO）

const ABOUT_CREATORS = [
  { letter: 'D', word: '"Dog"',     name: '包包大人', role: '狗子',
    desc: '重度爱狗人士。把对一只狗的耐心、好奇和温柔，复刻进对每一个人的提问里。' },
  { letter: 'C', word: 'Chef',      name: 'Gia', role: '厨子',
    desc: '家宴的策划者。相信好的食物能让人放松地说真话——所以每一期都有限定的甜品与酒。' },
  { letter: 'T', word: 'Therapist', name: '曹叔', role: '治疗师',
    desc: '日常工作是聆听与共情。把临床里训练出的「倾听肌肉」，搬进这间客厅。' }
];

const ABOUT_MEANINGS = [
  { num: '01', en: 'Dog · Chef · Therapist',     zh: '三个人的三种身份' },
  { num: '02', en: "Doctors' Crazy Thinking",    zh: '一群医生的胡思乱想' },
  { num: '03', en: '认真地胡思乱想',              zh: '用科学的态度，聊天马行空的奇思妙想', highlight: true }
];

// ===== Data · 第四期「毕业」拍卖会（绿暑期特辑） =====
// 绿暑期特辑主题色板（与原型 V04_THEMES.green 一致）
const V04 = {
  bg: '#f4ecd6', card: '#fffdf4',
  ink: '#2c451c', primary: '#4f7d33', primarySoft: '#5f9140',
  text: '#48542f', textSoft: '#5c6a3e', muted: '#8a8460', mutedSoft: '#9a936e',
  accent: '#c79e1c', accentHi: '#edc233',
  divider: '#e6dab9',
  heroFrom: '#3a5b20', heroVia: '#4f7d33', heroTo: '#62924a', heroInk: '#fffdf4',
  heroSub: 'rgba(255,253,244,0.78)',
  tagBg: 'rgba(237,194,51,0.26)', tagInk: '#6f5410', tagBorder: 'rgba(124,90,18,0.28)',
  warmFrom: '#efe1bf', warmTo: '#e6d2a4', warmInk: '#6b4a1e', warmText: '#876a30', warmLine: '#dcc79a',
  posterFrame: '#3a5b20',
  ctaFrom: '#5f9140', ctaTo: '#3f6b25', ctaShadow: 'rgba(63,107,37,0.34)'
};

const V04_DATA = {
  date: '2026.06.27', dateText: '2026 年 6 月 27 日（周六）', timeDetail: '19:00 开始 · 21:30 结束',
  location: '武侯区棕南正街「陌生的朋友」咖啡厅', locationNote: '与「陌生的朋友」共办的公共场',
  price: '88 元 / 位', priceNote: '含一份甜品 + 一杯饮品 · 可打包带走',
  poster: 'assets/poster-vol04.png',
  auctioneer: {
    name: '曹叔（曹良玲)', role: '本场拍卖官', sub: '心理治疗师 · DCT 主创',
    posterRole: '限定拍卖官', posterName: '曹叔', alias: '第 13 个人格 · 曹良玲',
    photo: 'assets/auctioneer-vol04.png', cutout: 'assets/auctioneer-cutout-v3.png',
    plates: ['114', '007', '520'],
  },
  bringLead: '它不一定是你不想要的东西，',
  bringLead2: '也可以只是一段有意义的故事——你想把它讲出来，传给下一个人。',
  bringExamples: [
    { k: '考研遗物',       d: '一整箱笔记、错题，和那年没睡够的觉' },
    { k: '宿舍好物',       d: '陪你熬过四年的杯子、台灯、小家电' },
    { k: '前任周边',       d: '那些还没来得及处理掉的「我们」' },
    { k: '副本掉落的装备', d: '某段人生里，掉落在你背包里的东西' }
  ],
  cert: {
    kicker: '拍下之后', title: '你会拿到一张「成交证明」',
    lines: ['此物已完成转交。', '此故事已被听见。', '此阶段，准许毕业。'],
    keepInTouch: '留个联系方式——往后这件旧物有了新故事，还能说给彼此听。',
    img: 'assets/cert-vol04.png'
  },
  parable: {
    from: '《吕氏春秋》· 刻舟求剑', title: '船在走，他却刻舟求剑。',
    body: '楚人渡江，剑坠于水。他在船舷刻下记号：「剑是从这儿掉下去的。」船靠了岸，他循着刻痕下水去找——可船早已驶远，剑还在原地。',
    punch: '我们也常守着旧物上那道刻痕。这一次，把剑留在它落下的地方，让船，载你继续向前。'
  },
  steps: [
    { n: '01', k: '讲述',     d: '上台，讲讲它和你之间那段故事' },
    { n: '02', k: '竞拍',     d: '举牌出价，或为故事投票' },
    { n: '03', k: '落槌',     d: '一锤定音，正式告别' },
    { n: '04', k: '成交证明', d: '签下名字，准许这一阶段毕业' }
  ],
  // 拍卖规则（物品竞拍 / 故事竞拍）
  rules: {
    kicker: 'THE RULES · 拍卖规则',
    title: '两种竞拍，两种告别',
    intro: '本场拍卖分为「物品竞拍」和「故事竞拍」两部分。',
    items: [
      { k: '物品竞拍', tag: '举牌 +5 元', d: '主讲人展示一件拍品、讲述背后的故事，自定起拍价；由观众举牌竞拍，每举一次牌 +5 元，价高者接走。' },
      { k: '故事竞拍', tag: '共鸣投票', d: '主讲人讲一段想「告别」的故事，由观众投票——只要你被触动、愿意接住这段故事或情绪，就可以投。场上三分钟互动，互动次数也计入票数。' }
    ],
    prize: '最终票数最高的讲者，获得 DCT 精美礼品一份。'
  },
  // 当晚时间表（简写版）
  schedule: {
    kicker: 'RUN OF SHOW · 当晚时间表',
    roles: '曹叔任拍卖官、每个故事的「收束」者 · 包包登记成交证明并控场 · Gia 现场拍照',
    rows: [
      { t: '18:30', d: '入场 · 留言墙开始滚动' },
      { t: '19:00', d: '主持开场：DCT 介绍 · 阐明拍卖规则' },
      { t: '19:20', d: '「一元盲拍」热场活动' },
      { t: '19:30', d: '上半场 · 物品竞拍' },
      { t: '20:25', d: '下半场 · 故事竞拍' },
      { t: '21:10', d: '观众投票 · 胜出者获精美礼品' },
      { t: '21:30', d: '散场 · 各自上路' }
    ]
  }
};

// 参与方式（报名表 · 分段选择器）
const V04_MODES = [
  { id: 'item',  k: '带物来拍', d: '带一件旧物，讲故事 + 拍卖' },
  { id: 'story', k: '只讲故事', d: '不拍卖，只讲一段故事' },
  { id: 'watch', k: '只来围观', d: '坐下来，听别人的故事' }
];

const MENU = [
  { name: '柠檬轻乳酪蛋糕', tag: '甜品' },
  { name: '红茶轻乳酪蛋糕',   tag: '甜品' },
  { name: '椰柠冰茶',          tag: '饮品 · 自选' },
  { name: '黑芝麻脆脆拿铁',    tag: '饮品 · 自选' },
  { name: '粉雾岛屿饮品',      tag: '饮品 · 自选' },
  { name: '好喝的抹茶芭乐椰',  tag: '饮品 · 自选' }
];
const MENU_FOOTNOTE = '更多饮品可访问大众点评搜索「陌生的朋友」';

const FLOW = [
  { t: '19:00', l: '入场 · 自由落座 · 登记带来的旧物' },
  { t: '19:20', l: '开场 & DCT 暑期特辑介绍' },
  { t: '19:30', l: '拍卖会 · 一件一件，讲述 + 落槌' },
  { t: '20:40', l: '中场 · 甜品与饮品' },
  { t: '20:55', l: '自由交流 · 故事会' },
  { t: '21:25', l: '成交证明 · 合影 · 下一期预告' }
];

const RULES = [
  { k: '尊重规则', v: '所有规则都是为了一个目的——让认真的告别发生。读完它们，再开始今晚。', highlight: 'head' },
  { k: '保密',     v: '不传播他人的故事与现场内容（除非对方明确同意）' },
  { k: '尊重',     v: '对故事可以好奇，对人不可以评判' },
  { k: '不贴标签', v: '少用「你就是…」，多用「我感觉 / 我理解…」' },
  { k: '自愿参与', v: '带物、带故事、只来围观都可以，不勉强上台' },
  { k: '好好告别', v: '拍卖只是形式，重点是把故事讲完、把过去放下' },
  { k: '友善出价', v: '出价是接住一段故事，不是抬杠或攀比', tag: 'VOL.04' }
];

const CHIPS = ['带一件装着故事的旧物', '只带故事 / 只来围观也行', '愿意好好告别', '友善出价 · 接住故事'];

const STEPS = [
  { state: 'done',   label: '报名已提交',                  sub: '刚刚' },
  { state: 'active', label: 'DCT 主创在确认名额',          sub: '活动开始前 2 天统一回复' },
  { state: '',       label: '微信通知结果',                sub: '通过后将发送具体地址与当晚提示' },
  { state: '',       label: '2026 年 6 月 27 日 · 周六见',  sub: '19:00 开始 ·「毕业」拍卖会', last: true }
];

const RAYS = [
  { deg: -62, len: 170, w: 21, op: 0.22 }, { deg: -55, len: 160, w: 14, op: 0.17 },
  { deg: -48, len: 175, w: 25, op: 0.26 }, { deg: -40, len: 165, w: 16, op: 0.16 },
  { deg: -33, len: 170, w: 30, op: 0.24 }, { deg: -25, len: 160, w: 14, op: 0.14 },
  { deg: -18, len: 150, w: 22, op: 0.20 }, { deg: -10, len: 140, w: 13, op: 0.12 }
];
const STARS_BG = [
  { x: 78, y: 18, s: 18, o: 0.9 },  { x: 62, y: 44, s: 13, o: 0.75 },
  { x: 86, y: 54, s: 10, o: 0.65 }, { x: 48, y: 66, s: 16, o: 0.85 },
  { x: 72, y: 78, s: 11, o: 0.7 },  { x: 34, y: 30, s: 9,  o: 0.55 },
  { x: 92, y: 32, s: 8,  o: 0.5 },  { x: 22, y: 72, s: 12, o: 0.7 }
];
const CONSTELLATION = [
  { x: 50, y: 50, s: 40, o: 1 },    { x: 22, y: 28, s: 14, o: 0.75 },
  { x: 78, y: 30, s: 12, o: 0.7 },  { x: 18, y: 72, s: 10, o: 0.55 },
  { x: 82, y: 70, s: 16, o: 0.85 }
];

// ===== Render helpers =====
function el(id) { return document.getElementById(id); }

function renderRays(container) {
  container.innerHTML = RAYS.map(r => {
    const op2 = r.op * 0.6;
    return `<div class="ray" style="width:${r.len}%;height:${r.w}px;transform:rotate(${r.deg}deg);background:linear-gradient(90deg,rgba(255,255,255,${r.op}) 0%,rgba(255,255,255,${op2}) 50%,rgba(255,255,255,0) 100%);"></div>`;
  }).join('');
}

function renderStars(container, arr) {
  container.innerHTML = arr.map(s => {
    const boxPx = s.s * 2;
    return `<div class="star4" style="left:${s.x}%;top:${s.y}%;opacity:${s.o};width:${boxPx}px;height:${boxPx}px;">
      <div class="star-glow"></div>
      <div class="ray-v"></div>
      <div class="ray-h"></div>
      <div class="core"></div>
    </div>`;
  }).join('');
}

function renderFlow() {
  const elx = el('flow');
  if (!elx) return;
  elx.innerHTML = FLOW.map(f => `
    <div class="flow-row">
      <div class="mono flow-time">${f.t}</div>
      <div class="flow-label">${f.l}</div>
    </div>
  `).join('');
}

function renderRules() {
  const elx = el('rules');
  if (!elx) return;
  elx.innerHTML = RULES.map((r, i) => {
    const cls = r.highlight === 'head' ? 'rules-row--head'
              : r.highlight === 'wall' ? 'rules-row--wall' : '';
    const numHtml = r.highlight === 'head'
      ? `<div class="rule-star">★</div>`
      : `<div class="rule-num">${i + 1}</div>`;
    const tagHtml = r.highlight === 'head'
      ? `<span class="mono rule-tag rule-tag--head">HEAD</span>`
      : (r.tag ? `<span class="mono rule-tag rule-tag--vol">${r.tag}</span>` : '');
    return `
      <div class="rules-row ${cls}">
        ${numHtml}
        <div class="rule-body">
          <div class="rule-head">
            <div class="rule-k">${r.k}</div>
            ${tagHtml}
          </div>
          <div class="rule-v">${r.v}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderChips() {
  const elx = el('chips');
  if (!elx) return;
  elx.innerHTML = CHIPS.map(c => `<div class="chip">${c}</div>`).join('');
}

function renderConstellation() {
  const elx = el('constellation');
  if (!elx) return;
  renderStars(elx, CONSTELLATION);
}

function renderTimeline() {
  const elx = el('timeline');
  if (!elx) return;
  elx.innerHTML = STEPS.map(s => `
    <div class="step ${s.state ? 'step-' + s.state : ''}">
      <div class="step-rail">
        <div class="dot ${s.state ? 'dot-' + s.state : ''}">
          ${s.state === 'done' ? '<div class="dot-check"></div>' : ''}
        </div>
        ${!s.last ? '<div class="line"></div>' : ''}
      </div>
      <div class="step-body">
        <div class="step-label">${s.label}</div>
        <div class="step-sub">${s.sub}</div>
      </div>
    </div>
  `).join('');
}

function populateBackgrounds() {
  document.querySelectorAll('.sky-rays').forEach(renderRays);
  document.querySelectorAll('.sky-stars').forEach(elx => renderStars(elx, STARS_BG));
}

// ===== Home（首页）渲染 + 轮播 =====
let homeSloganIdx = 0;
let homeAnnIdx = 0;
let homeSloganTimer = null;
let homeAnnTimer = null;

function renderHome() {
  // brand line/title 等是静态 markup；这里渲染 slogans / announcements 列表
  const sloganBox = el('home-slogans');
  if (sloganBox) {
    sloganBox.innerHTML = BRAND.slogans.map((s, i) => `
      <div class="slogan-item ${i === homeSloganIdx ? 'is-active' : ''}">
        <span class="star-bullet star-gold"></span>
        <span>${s}</span>
        <span class="star-bullet star-gold"></span>
      </div>
    `).join('');
  }
  const annCopy = el('home-ann-copy');
  if (annCopy) {
    annCopy.innerHTML = BRAND.announcements.map((a, i) => `
      <div class="ann-item ${i === homeAnnIdx ? 'is-active' : ''}">
        <span>${a.text}</span>
        ${a.date ? `<span class="ann-date">${a.date}</span>` : ''}
      </div>
    `).join('');
  }
  // badge 根据当前 announcement type 切色
  const badge = el('home-ann-badge');
  if (badge) {
    const a = BRAND.announcements[homeAnnIdx];
    badge.className = `mono ann-badge ann-badge--${a.type}`;
    badge.textContent = a.type === 'signup' ? 'OPEN' : 'NEWS';
  }
  // entry primary 卡片填本期号
  const entryKicker = el('home-entry-kicker');
  if (entryKicker) entryKicker.textContent = `VOL.04 · 已圆满结束`;
}

function startHomeRotators() {
  stopHomeRotators();
  homeSloganTimer = setInterval(() => {
    homeSloganIdx = (homeSloganIdx + 1) % BRAND.slogans.length;
    renderHome();
  }, 3600);
  homeAnnTimer = setInterval(() => {
    homeAnnIdx = (homeAnnIdx + 1) % BRAND.announcements.length;
    renderHome();
  }, 4800);
}
function stopHomeRotators() {
  if (homeSloganTimer) { clearInterval(homeSloganTimer); homeSloganTimer = null; }
  if (homeAnnTimer)    { clearInterval(homeAnnTimer);    homeAnnTimer = null; }
}

// ===== About（关于 DCT）渲染 + 起源动画视频 =====
// CHG-20260518-01: 用 MP4 视频（assets/origin-story.mp4）替换原 6 幕 CSS keyframes
// 占位动画（CHG-20260428-09 长期 TODO 兑现）。视频自动播放、静音、循环。

function renderAbout() {
  // 创办人卡片（只渲染一次）
  const creators = el('about-creators');
  if (creators && !creators.dataset.rendered) {
    creators.innerHTML = ABOUT_CREATORS.map(c => `
      <div class="creator-card">
        <div class="portrait-slot">
          <div class="serif portrait-letter">${c.letter}</div>
          <div class="mono portrait-tag">PORTRAIT</div>
        </div>
        <div class="creator-body">
          <div class="creator-head">
            <div class="serif creator-name">${c.name}</div>
            <div class="mono creator-word">${c.word}</div>
          </div>
          <div class="creator-role">${c.role}</div>
          <div class="creator-desc">${c.desc}</div>
        </div>
      </div>
    `).join('');
    creators.dataset.rendered = '1';
  }
  // 三层意思（只渲染一次）
  const meanings = el('about-meanings');
  if (meanings && !meanings.dataset.rendered) {
    meanings.innerHTML = ABOUT_MEANINGS.map(m => `
      <div class="meaning-row ${m.highlight ? 'meaning-row--highlight' : ''}">
        <div class="mono meaning-num">${m.num}</div>
        <div class="meaning-body">
          <div class="serif meaning-en">${m.en}</div>
          <div class="meaning-zh">${m.zh}</div>
        </div>
      </div>
    `).join('');
    meanings.dataset.rendered = '1';
  }
}

// About 视频：进入 about 页时确保从头播放 / 离开时暂停
function startAboutVideo() {
  const v = el('about-video');
  if (!v) return;
  try {
    v.currentTime = 0;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (e) { /* ignore autoplay block */ }
}
function stopAboutVideo() {
  const v = el('about-video');
  if (!v) return;
  try { v.pause(); } catch (e) { /* ignore */ }
}

// ===== Review（往期回顾）渲染 =====
function renderReview() {
  const list = el('review-list');
  if (!list) return;
  list.innerHTML = PAST_ISSUES.map(item => `
    <a class="review-card" href="#/review-detail?id=${item.id}">
      <div class="cover ${item.poster ? 'cover--image' : 'cover--placeholder'}">
        ${item.poster
          ? `<img class="cover-img" src="${item.poster}" alt="${item.title}" />`
          : `<div class="cover-placeholder"><div class="placeholder-star"></div><div class="serif placeholder-text">封面整理中</div></div>`}
        <div class="mono vol-badge">VOL.0${item.number}</div>
        ${item.date ? `<div class="mono date-badge">${item.date}</div>` : ''}
      </div>
      <div class="review-body">
        <div class="serif card-title">${item.title}</div>
        ${item.subtitle ? `<div class="card-sub">${item.subtitle}</div>` : ''}
        ${item.speaker && item.speaker.name ? `<div class="mono card-speaker">主创 / ${item.speaker.name}</div>` : ''}
        ${item.summary ? `<div class="card-summary">${item.summary}</div>` : ''}
        <div class="card-foot">
          <div class="mono read-more">READ MORE</div>
          <div class="chevron"></div>
        </div>
      </div>
    </a>
  `).join('');
}

// ===== Review Detail（单期详情）渲染 =====
function getIssueById(id) {
  return PAST_ISSUES.find(i => i.id === id) || PAST_ISSUES[0];
}

// HTML 转义工具（renderNightTalk / renderCandleTrack 大量使用）
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[<>&"']/g, c =>
    ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;', "'":'&#39;' }[c]));
}

function renderReviewDetail() {
  // 从 hash 取 ?id=xxx
  const hash = location.hash || '';
  const qIdx = hash.indexOf('?');
  let id = '';
  if (qIdx >= 0) {
    const qs = new URLSearchParams(hash.slice(qIdx + 1));
    id = qs.get('id') || '';
  }
  const issue = getIssueById(id);
  if (!issue) return;
  const root = el('review-detail-content');
  if (!root) return;

  // 按 recap.variant 派发自定义版式
  const r = issue.recap || {};
  if (r.variant === 'vol04-auction') {
    root.innerHTML = renderVol04Auction(issue);
    return;
  }
  if (r.variant === 'vol03-cinema') {
    root.innerHTML = renderVol03Cinema(issue);
    return;
  }
  if (r.variant === 'night-talk') {
    root.innerHTML = renderNightTalk(issue);
    return;
  }
  if (r.variant === 'candle-track') {
    root.innerHTML = renderCandleTrack(issue);
    return;
  }
  root.innerHTML = renderGenericReviewDetail(issue);
}

// 烛光与赛道 B 版（vol02）— 蓝/金/烛光交织 8 段长卷
function renderCandleTrack(issue) {
  const r = issue.recap || {};
  const sp = issue.speaker || {};
  const orgClean = (sp.org || '西南交通大学').replace('光电工程研究所', '').trim();
  const speakerLine = `${sp.name || ''} ${sp.title || ''} · ${orgClean}`;
  const dateChip = (issue.date || '').slice(5) + ' · 19:00';
  const heroDateAttendees = (issue.date || '') + ' · ' + (r.attendees || '客厅夜场');

  const splitAccent = (text, hl) => {
    if (!text || !hl) return { hasAccent: false, plain: text || '' };
    const idx = text.indexOf(hl);
    if (idx < 0) return { hasAccent: false, plain: text };
    return { hasAccent: true, head: text.slice(0, idx), hl, tail: text.slice(idx + hl.length) };
  };

  // 预切分
  const outro2 = (r.section1Outro && r.section1Outro[1]) || '';
  const outroSplit = splitAccent(outro2, '变成生活的一部分');
  const leadSplit = splitAccent(r.leadBody, r.leadHighlight);
  const peakBodySplit = splitAccent(r.peakBody, '敏锐、热情和安静');
  const majorsBodySplit = splitAccent(r.majorsBody, r.majorsBodyHl);

  const sixStars = (cls = 'ct-star') => Array.from({ length: 6 }, () => `<span class="${cls}"></span>`).join('');

  const closingLines = (r.closingEssay || []).map(line => {
    const hlEssay = r.closingEssayHl;
    if (hlEssay && line.indexOf(hlEssay) >= 0) {
      const p = line.split(hlEssay);
      return `<div class="ct-closing__essay-line">${escapeHtml(p[0])}<span class="ct-closing__essay-hl">${escapeHtml(hlEssay)}</span>${escapeHtml(p[1] || '')}</div>`;
    }
    const tough = '忍受焦虑的能力';
    if (line.indexOf(tough) >= 0) {
      const p = line.split(tough);
      return `<div class="ct-closing__essay-line">${escapeHtml(p[0])}<strong class="ct-closing__essay-strong">${escapeHtml(tough)}</strong>${escapeHtml(p[1] || '')}</div>`;
    }
    return `<div class="ct-closing__essay-line">${escapeHtml(line)}</div>`;
  }).join('');

  return `
    <div class="candle-track">
      <!-- HERO -->
      <div class="ct-hero">
        <img class="ct-hero__img" src="${r.heroImg || issue.poster}" alt="${escapeHtml(issue.title)}" />
        <div class="ct-hero__top-fade"></div>
        <div class="ct-hero__bottom-fade"></div>
        <div class="ct-hero__meta">
          <span class="mono">DCT · VOL.0${issue.number} · 回顾</span>
          <span class="mono ct-hero__meta-right">${escapeHtml(heroDateAttendees)}</span>
        </div>
        <div class="ct-hero__bottom">
          <div class="ct-hero__badge mono">
            <span class="ct-hero__badge-stars">${sixStars('ct-star ct-hero__badge-star')}</span>
            <span>${escapeHtml(r.heroBadge || '')}</span>
          </div>
          <div class="serif ct-hero__title">
            白天她在<span class="ct-hero__title-gold">跑道</span>上，<br/>
            夜晚她在<span class="ct-hero__title-candle">客厅</span>里。
          </div>
          <div class="serif ct-hero__sub">${escapeHtml(r.heroSub || '')}</div>
        </div>
      </div>

      <!-- Speaker bar -->
      <div class="ct-speaker-bar">
        <div class="ct-speaker-bar__avatar">
          <img class="ct-speaker-bar__avatar-img" src="${r.speakerImg}" alt="" />
        </div>
        <div class="ct-speaker-bar__body">
          <div class="mono ct-speaker-bar__kicker">SPEAKER · 主讲</div>
          <div class="serif ct-speaker-bar__name">${escapeHtml(speakerLine)}</div>
        </div>
        <div class="mono ct-speaker-bar__date">${escapeHtml(dateChip)}</div>
      </div>

      <!-- § 01 一万公里之外 -->
      <div class="ct-s1">
        <div class="mono ct-s1__kicker">§ 01 · 一万公里之外</div>
        <div class="serif ct-s1__h">
          所谓"六星"——<br/>
          六座<span class="ct-s1__h-gold">城市</span>，
          六条<span class="ct-s1__h-gold">赛道</span>，
          六次<span class="ct-s1__h-gold">出发</span>。
        </div>
        <div class="ct-s1__cities">
          ${(r.sixCities || []).map((c, i) => `
            <div class="ct-city">
              <span class="ct-city__star"></span>
              <span class="serif ct-city__name">${escapeHtml(c)}</span>
              <span class="mono ct-city__num">0${i + 1}</span>
            </div>
          `).join('')}
        </div>
        <div class="ct-s1__stats">
          ${(r.stats || []).map(s => `
            <div class="ct-stat">
              <div class="serif ct-stat__num">${escapeHtml(s.num)}<span class="ct-stat__unit">${escapeHtml(s.unit)}</span></div>
              <div class="mono ct-stat__label">${escapeHtml(s.label)}</div>
            </div>
          `).join('')}
        </div>
        <div class="serif ct-s1__outro">
          ${escapeHtml((r.section1Outro && r.section1Outro[0]) || '')}<br/>
          ${outroSplit.hasAccent
            ? `${escapeHtml(outroSplit.head)}<u class="ct-s1__outro-u">${escapeHtml(outroSplit.hl)}</u>${escapeHtml(outroSplit.tail)}`
            : escapeHtml(outroSplit.plain || '')}
        </div>
      </div>

      <!-- § 02 烛光插页 -->
      <div class="ct-candle">
        <img class="ct-candle__img" src="${r.candleImg}" alt="" />
        <div class="ct-candle__top-fade"></div>
        <div class="ct-candle__bottom-fade"></div>
        <div class="mono ct-candle__marker">${escapeHtml(r.candleChapter && r.candleChapter.marker || '')}</div>
        <div class="ct-candle__bottom">
          <div class="serif ct-candle__lines">
            ${escapeHtml(r.candleChapter && r.candleChapter.lines && r.candleChapter.lines[0] || '')}<br/>
            ${escapeHtml(r.candleChapter && r.candleChapter.lines && r.candleChapter.lines[1] || '')}<em class="ct-candle__hl">${escapeHtml(r.candleChapter && r.candleChapter.hl || '')}</em>
          </div>
        </div>
      </div>

      <!-- § LEAD drop cap -->
      <div class="ct-lead">
        <span class="serif ct-lead__cap">${escapeHtml(r.leadCap || '')}</span>
        ${leadSplit.hasAccent
          ? `${escapeHtml(leadSplit.head)}<em class="ct-lead__hl">${escapeHtml(leadSplit.hl)}</em>${escapeHtml(leadSplit.tail)}`
          : escapeHtml(leadSplit.plain || '')}
      </div>

      <!-- § HOOK -->
      <div class="ct-hook-wrap">
        <div class="ct-hook">
          <div class="ct-hook__tab mono">${escapeHtml((r.hook && r.hook.kicker) || '')}</div>
          <div class="serif ct-hook__lines">
            ${escapeHtml(r.hook && r.hook.q1 || '')}<span class="ct-hook__gold">${escapeHtml(r.hook && r.hook.q1Hl || '')}</span>${escapeHtml(r.hook && r.hook.q1Tail || '')}<br/>
            ${escapeHtml(r.hook && r.hook.q2 || '')}<br/>
            ${escapeHtml(r.hook && r.hook.q3 || '')}<u class="ct-hook__u">${escapeHtml(r.hook && r.hook.q3Hl || '')}</u>${escapeHtml(r.hook && r.hook.q3Tail || '')}
          </div>
        </div>
      </div>

      <!-- § 03 四线索 -->
      <div class="ct-threads">
        <div class="mono ct-threads__kicker">${escapeHtml(r.threadsKicker || '')}</div>
        ${(r.threads || []).map((t, i, arr) => `
          <div class="ct-thread ${i === arr.length - 1 ? 'ct-thread--last' : ''}">
            <div class="serif ct-thread__num">0${i + 1}</div>
            <div class="ct-thread__text">${escapeHtml(t)}</div>
          </div>
        `).join('')}
      </div>

      <!-- § 双图 -->
      <div class="ct-side">
        <img class="ct-side__img" src="${r.bowlImg}" alt="" />
        <img class="ct-side__img" src="${r.cakeSliceImg}" alt="" />
      </div>
      <div class="serif ct-side__cap">${escapeHtml(r.sideCaption || '')}</div>

      <!-- § 04 大金句 -->
      <div class="ct-bigq-wrap">
        <div class="ct-bigq">
          <div class="ct-bigq__glow1"></div>
          <div class="ct-bigq__glow2"></div>
          <div class="serif ct-bigq__mark">"</div>
          <div class="serif ct-bigq__text">${escapeHtml(r.bigQuote || '')}</div>
          <div class="ct-bigq__foot">
            <div class="ct-bigq__stars">${sixStars('ct-star ct-star--small ct-bigq__star')}</div>
            <div class="mono ct-bigq__cite">· VOL.0${issue.number} · 现场金句</div>
          </div>
        </div>
      </div>

      <!-- § 05 habits -->
      <div class="ct-habits">
        <div class="mono ct-habits__kicker">${escapeHtml(r.habitsKicker || '')}</div>
        <div class="serif ct-habits__title">${escapeHtml(r.habitsTitle || '')}</div>
        <div class="serif ct-habits__sub">${escapeHtml(r.habitsSub || '')}</div>
        <div class="ct-habits__rail">
          ${(r.habits || []).map((h, i) => `
            <div class="ct-habit">
              <div class="ct-habit__dot ${i === 0 ? 'ct-habit__dot--first' : ''}"></div>
              <div class="ct-habit__head">
                <div class="serif ct-habit__k">${escapeHtml(h.k)}</div>
                <div class="ct-habit__line"></div>
              </div>
              <div class="ct-habit__d">${escapeHtml(h.d)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- § 06 情感高点 -->
      <div class="ct-peak">
        <div class="ct-peak__photo">
          <img class="ct-peak__photo-img" src="${r.speakerImg}" alt="" />
          <div class="ct-peak__photo-fade"></div>
          <div class="ct-peak__photo-meta mono">
            <span>${escapeHtml(r.peakMeta && r.peakMeta[0] || '')}</span>
            <span class="ct-peak__photo-meta-right">${escapeHtml(r.peakMeta && r.peakMeta[1] || '')}</span>
          </div>
        </div>
        <div class="ct-peak__body">
          <div class="mono ct-peak__kicker">${escapeHtml(r.peakKicker || '')}</div>
          <div class="serif ct-peak__mark">"</div>
          <div class="serif ct-peak__quote">
            ${escapeHtml(r.peakQuote && r.peakQuote[0] || '')}<br/>
            ${escapeHtml(r.peakQuote && r.peakQuote[1] || '')}<br/>
            <span class="ct-peak__hl">${escapeHtml(r.peakHl || '')}</span>。
          </div>
          <div class="ct-peak__essay">
            ${peakBodySplit.hasAccent
              ? `${escapeHtml(peakBodySplit.head)}<strong class="ct-peak__essay-strong">${escapeHtml(peakBodySplit.hl)}</strong>${escapeHtml(peakBodySplit.tail)}`
              : escapeHtml(peakBodySplit.plain || '')}
          </div>
        </div>
      </div>

      <!-- § 07 12 majors -->
      <div class="ct-majors">
        <div class="mono ct-majors__kicker">${escapeHtml(r.majorsKicker || '')}</div>
        <div class="serif ct-majors__title">
          ${escapeHtml(r.majorsTitleLead || '')} <span class="ct-majors__hl">${escapeHtml(r.majorsTitleHl || '')}</span> ${escapeHtml(r.majorsTitleTail || '')}
        </div>
        <div class="ct-majors__pills">
          ${(r.majors || []).map(m => `<div class="ct-pill">${escapeHtml(m)}</div>`).join('')}
        </div>
        <div class="ct-majors__body">
          ${majorsBodySplit.hasAccent
            ? `${escapeHtml(majorsBodySplit.head)}<u class="ct-majors__body-u">${escapeHtml(majorsBodySplit.hl)}</u>${escapeHtml(majorsBodySplit.tail)}`
            : escapeHtml(majorsBodySplit.plain || '')}
        </div>
      </div>

      <!-- § 现场全景 -->
      <div class="ct-aud">
        <img class="ct-aud__img" src="${r.audienceImg}" alt="" />
        <div class="serif ct-aud__cap">
          ${escapeHtml(r.audienceCaption && r.audienceCaption[0] || '')}<br/>
          ${escapeHtml(r.audienceCaption && r.audienceCaption[1] || '')}
        </div>
      </div>

      <!-- § 08 收尾 -->
      <div class="ct-closing">
        <div class="ct-closing__stars">${sixStars()}</div>
        <div class="mono ct-closing__kicker">${escapeHtml(r.thanksKicker || '')}</div>
        <div class="serif ct-closing__thanks">
          ${escapeHtml(r.thanksTitle && r.thanksTitle[0] || '')}<br/>
          ${escapeHtml(r.thanksTitle && r.thanksTitle[1] || '')}<u class="ct-closing__thanks-u">${escapeHtml(r.thanksHl || '')}</u>${escapeHtml(r.thanksTail || '')}
        </div>
        <div class="ct-closing__essay">${closingLines}</div>

        <div class="ct-sheep">
          <div class="ct-sheep__icon">🐑</div>
          <div class="serif ct-sheep__title">
            ${escapeHtml(r.sheepTitle || '')}<br/>
            ${escapeHtml(r.sheepIntro || '')}<span class="ct-sheep__hl">${escapeHtml(r.sheepHl || '')}</span>${escapeHtml(r.sheepTail || '')}
          </div>
        </div>

        <div class="ct-closing__p">${escapeHtml(r.closingP || '')}</div>
        <div class="serif ct-closing__sig">${escapeHtml(r.signature || '')}</div>
      </div>

      <!-- CTA -->
      <div class="ct-cta-wrap">
        ${SIGNUP_OPEN ? `<a class="ct-cta" href="#/landing">
          <div class="ct-cta__glow"></div>
          <div class="ct-cta__left">
            <div class="mono ct-cta__kicker">报名本期 · VOL.04</div>
            <div class="serif ct-cta__title">「毕业」拍卖会 · 暑期特辑</div>
            <div class="serif ct-cta__meta">2026.06.27 · 陌生的朋友 · 88 元 / 位</div>
          </div>
          <div class="ct-cta__arrow">→</div>
        </a>` : ''}
        <a class="ct-back" href="#/review">
          <div class="serif ct-back__t">返回往期列表</div>
          <div class="ct-back__chev">›</div>
        </a>
      </div>
    </div>
  `;
}

// 通用版 review-detail 渲染
function renderGenericReviewDetail(issue) {
  const hasHighlights = issue.highlights && issue.highlights.length > 0;
  const hasPhotos     = issue.photos && issue.photos.length > 0;

  return `
    <div class="rd-cover ${issue.poster ? 'rd-cover--image' : 'rd-cover--placeholder'}">
      ${issue.poster ? `<img class="rd-cover-img" src="${issue.poster}" alt="${issue.title}" />` : `<div class="rd-cover-star"></div>`}
      <div class="rd-cover-shade"></div>
      <div class="rd-cover-copy">
        <div class="mono rd-cover-kicker">VOL.0${issue.number} · ${issue.date || '—'}</div>
        <div class="serif rd-cover-title">${issue.title}</div>
        ${issue.subtitle ? `<div class="rd-cover-sub">${issue.subtitle}</div>` : ''}
      </div>
    </div>
    ${issue.speaker && issue.speaker.name ? `
      <div class="section">
        <div class="speaker-card-rd">
          <div class="mono card-kicker">SPEAKER</div>
          <div class="serif speaker-name">${issue.speaker.name}<span class="speaker-title"> ${issue.speaker.title || ''}</span></div>
          ${issue.speaker.org ? `<div class="speaker-org">${issue.speaker.org}</div>` : ''}
        </div>
      </div>` : ''}
    ${issue.summary ? `
      <div class="section">
        <div class="mono section-kicker">RECAP</div>
        <div class="serif section-title">当日留痕</div>
        <div class="summary">${issue.summary}</div>
      </div>` : ''}
    ${hasHighlights ? `
      <div class="section">
        <div class="mono section-kicker">HIGHLIGHTS</div>
        <div class="serif section-title">几句金句</div>
        ${issue.highlights.map(h => `
          <div class="quote-card">
            <div class="serif quote-text">「${h.quote}」</div>
            ${h.author ? `<div class="quote-author">— ${h.author}</div>` : ''}
          </div>
        `).join('')}
      </div>` : ''}
    ${!hasPhotos ? `
      <div class="section">
        <div class="photos-card">
          <div class="mono photos-kicker">PHOTOS</div>
          <div class="photos-text">当日照片整理中</div>
        </div>
      </div>` : ''}
    <div class="cta-wrap">
      <a class="back-btn" href="#/review">返回往期列表</a>
    </div>
  `;
}

// 客厅夜谈 D 版（vol01）— 暗色长卷 + 暖纸收尾
function renderNightTalk(issue) {
  const r = issue.recap;
  const renderHookLine = (line) => {
    if (!line.accent) return escapeHtml(line.text);
    const parts = line.text.split(line.accent);
    const colorClass = line.color === 'amber' ? 'night-hook-amber' : line.color === 'ember' ? 'night-hook-ember' : '';
    return `${escapeHtml(parts[0] || '')}<span class="${colorClass}">${escapeHtml(line.accent)}</span>${escapeHtml(parts[1] || '')}`;
  };
  return `
    <div class="night-talk">
      <!-- HERO 全景图 -->
      <div class="night-hero">
        <img class="night-hero__img" src="${r.leadHero || issue.poster}" alt="${issue.title}" />
        <div class="night-hero__top-fade"></div>
        <div class="night-hero__bottom-fade"></div>
        <div class="mono night-hero__vol">VOL.0${issue.number} · ${issue.date || ''}</div>
        ${r.attendees ? `<div class="mono night-hero__attendees">${r.attendees}</div>` : ''}
      </div>

      <!-- 主标题 -->
      <div class="night-title-wrap">
        <div class="serif night-title">${escapeHtml(issue.title)}</div>
        ${(issue.subtitle || r.sub) ? `<div class="serif night-subtitle">${issue.subtitle ? escapeHtml(issue.subtitle) : ''}${issue.subtitle && r.sub ? '<br/>' : ''}${r.sub ? escapeHtml(r.sub) : ''}</div>` : ''}
      </div>

      <!-- HOOK -->
      ${r.hook ? `
      <div class="night-hook">
        <div class="mono night-hook__kicker">${escapeHtml(r.hook.kicker)}</div>
        <div class="serif night-hook__lines">
          ${r.hook.lines.map(l => renderHookLine(l)).join('<br/>')}
        </div>
        <div class="night-hook__rule"></div>
      </div>` : ''}

      <!-- 主讲人图 -->
      ${r.speakerImg ? `
      <div class="night-speaker">
        <div class="night-speaker__frame">
          <img src="${r.speakerImg}" alt="speaker" />
        </div>
        <div class="mono night-speaker__cap">↑ 主讲 ${issue.speaker && issue.speaker.name ? escapeHtml(issue.speaker.name) : ''} · 一盏台灯 · 两只氛围组</div>
      </div>` : ''}

      <!-- 4 条线索 -->
      ${r.threads && r.threads.length ? `
      <div class="night-threads">
        <div class="serif night-threads__h">我们没有急着给答案</div>
        ${r.threadsIntro ? `<div class="serif night-threads__intro">${escapeHtml(r.threadsIntro)}</div>` : ''}
        ${r.threads.map((t, i) => `
          <div class="night-thread ${i === r.threads.length - 1 ? 'night-thread--last' : ''}">
            <div class="serif night-thread__num">${String(i + 1).padStart(2, '0')}</div>
            <div class="night-thread__text">${escapeHtml(t).replace(/\n/g, '<br/>')}</div>
          </div>
        `).join('')}
      </div>` : ''}

      <!-- 双图小拼 -->
      ${r.sideImgs && r.sideImgs.length ? `
      <div class="night-side">
        ${r.sideImgs.map(s => `<div class="night-side__frame"><img src="${s}" alt="" /></div>`).join('')}
        ${r.sideCaption ? `<div class="serif night-side__cap">${escapeHtml(r.sideCaption)}</div>` : ''}
      </div>` : ''}

      <!-- 大引文 -->
      ${r.bigQuote ? `
      <div class="night-bigq">
        <div class="serif night-bigq__mark">"</div>
        <div class="serif night-bigq__text">${escapeHtml(r.bigQuote)}</div>
        <div class="night-bigq__foot">
          <div class="mono night-bigq__cite">VOL.0${issue.number} · 现场回顾</div>
          <div class="mono night-bigq__share">分享 ↗</div>
        </div>
      </div>` : ''}

      <!-- 收尾 · 暖纸 -->
      <div class="night-closing">
        <div class="mono night-closing__kicker">FROM YOUR HOSTS</div>
        <div class="serif night-closing__title">${escapeHtml((r.closing && r.closing.title) || '欢迎你也来，\n客厅里坐坐 ～').replace(/\n/g, '<br/>')}</div>
        ${r.closing && r.closing.body ? `<div class="night-closing__body">${escapeHtml(r.closing.body)}</div>` : ''}
        ${r.keywords && r.keywords.length ? `
          <div class="night-keywords">
            ${r.keywords.map(k => `<div class="mono night-kw">#${escapeHtml(k)}</div>`).join('')}
          </div>` : ''}
        ${SIGNUP_OPEN ? `<a class="night-cta" href="#/landing">
          <div class="night-cta__glow"></div>
          <div class="night-cta__left">
            <div class="mono night-cta__brand">DCT · 客厅学术沙龙</div>
            <div class="serif night-cta__title">报名本期</div>
          </div>
          <div class="night-cta__arrow">→</div>
        </a>` : ''}
        <a class="night-back" href="#/review">
          <div class="serif night-back__t">返回往期列表</div>
          <div class="night-back__chev">›</div>
        </a>
      </div>
    </div>
  `;
}

// 第三期往期回顾 · 影院黑（cinematic dark）— 近黑底 + 金光 + 大引号长卷
function renderVol03Cinema(issue) {
  const r = issue.recap || {};
  const h = escapeHtml;
  const C = {
    void: '#080b15', panel: '#121a30', line: 'rgba(255,255,255,0.10)',
    ink: '#eef2fb', sub: '#aebbd6', faint: '#7e8db0',
    gold: '#d3a25e', goldHi: '#e8b97a', ember: '#cf7048', emberHi: '#e69a6e',
    serif: "'Noto Serif SC','Songti SC','STSong',serif",
    mono: "'JetBrains Mono','SF Mono',Menlo,Consolas,monospace"
  };
  const headS = `font-family:${C.serif};color:${C.ink};`;
  const bodyS = `font-size:13.5px;color:${C.sub};line-height:2;`;
  const label = (txt, color) => `<div style="font-family:${C.mono};font-size:10px;color:${color || C.gold};letter-spacing:4px;margin-bottom:16px;">${h(txt)}</div>`;
  const plate = (src, caption, pad) => `<div style="padding:${pad || '22px 22px 0'};">
      <div style="position:relative;border-radius:5px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,0.5);">
        <img src="${src}" alt="" style="width:100%;height:auto;display:block;" />
        <div style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 60px rgba(5,8,16,0.6);"></div>
      </div>
      ${caption ? `<div style="font-family:${C.serif};font-style:italic;font-size:11px;color:${C.faint};margin-top:10px;text-align:center;letter-spacing:0.5px;">${h(caption)}</div>` : ''}
    </div>`;
  const bigQuote = (text, accent) => `<div style="padding:46px 26px 8px;text-align:center;position:relative;">
      <div style="font-family:${C.serif};font-size:120px;color:${accent};opacity:0.16;line-height:0.4;height:46px;user-select:none;">“</div>
      <div style="font-family:${C.serif};font-style:italic;font-size:20.5px;font-weight:600;color:${C.ink};line-height:2;letter-spacing:0.6px;white-space:pre-line;text-shadow:0 0 34px ${accent}33;">${h(text)}</div>
      <div style="margin:24px auto 0;width:58px;height:2px;background:linear-gradient(90deg, transparent, ${accent}, transparent);"></div>
      <div style="font-family:${C.mono};font-size:9.5px;color:${C.faint};letter-spacing:3px;margin-top:12px;">VOL.0${issue.number} · 现场金句</div>
    </div>`;
  const missionHtml = (r.closing.mission || []).map(l =>
    (l.indexOf('认真地胡思乱想') >= 0
      ? l.split('认真地胡思乱想').map(h).join(`<span style="color:${C.goldHi};">认真地胡思乱想</span>`)
      : h(l)) + '<br/>'
  ).join('');

  return `<div style="background:${C.void};min-height:100%;position:relative;color:${C.ink};background-image:radial-gradient(120% 60% at 50% -5%, #16203c 0%, #0c1124 45%, #080b15 100%);">

    <!-- HERO 暗场题图 -->
    <div style="position:relative;overflow:hidden;background:#060912;">
      <img src="${r.heroImg}" alt="${h(issue.title)}" style="width:100%;display:block;opacity:0.96;" />
      <div style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px rgba(4,6,14,0.85);"></div>
      <div style="position:absolute;top:0;left:0;right:0;height:130px;background:linear-gradient(180deg, rgba(4,6,14,0.85) 0%, transparent 100%);pointer-events:none;"></div>
      <div style="position:absolute;top:56px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;font-family:${C.mono};font-size:10px;color:${C.goldHi};letter-spacing:3px;">
        <span>DCT · VOL.0${issue.number} · 回顾</span><span style="opacity:0.85;">${h(issue.date)}</span>
      </div>
      <div style="position:absolute;top:92px;left:22px;display:inline-flex;align-items:center;gap:7px;padding:5px 12px;background:${C.gold};color:#1a1206;font-family:${C.mono};font-size:9.5px;letter-spacing:2px;border-radius:2px;">${h(r.heroBadge)}</div>
      <div style="position:absolute;bottom:0;left:0;right:0;height:120px;background:linear-gradient(180deg, transparent, ${C.void});pointer-events:none;"></div>
    </div>

    <!-- 引子 -->
    <div style="padding:20px 26px 0;text-align:center;">
      <div style="${headS}font-size:22px;font-weight:800;line-height:1.5;letter-spacing:0.5px;">${h(r.heroTitle[0])}${h(r.heroTitle[1])}<span style="color:${C.goldHi};">${h(r.heroTitleHl)}</span></div>
      <div style="font-family:${C.serif};font-style:italic;font-size:12.5px;color:${C.faint};margin-top:12px;line-height:1.7;">${h(r.heroSub)}</div>
      <div style="margin:22px auto 0;width:40px;height:1px;background:${C.line};"></div>
    </div>

    <!-- § 00 搬出客厅 -->
    <div style="padding:34px 26px 0;">
      ${label(r.venue.kicker)}
      <div style="${headS}font-size:24px;font-weight:800;line-height:1.42;letter-spacing:0.5px;">${h(r.venue.title[0])}<br/>${h(r.venue.title[1])}</div>
      <div style="${bodyS}margin-top:16px;">${h(r.venue.body)}</div>
      <div style="margin-top:16px;padding:13px 16px;background:${C.panel};border-radius:5px;border-left:2px solid ${C.gold};font-size:13px;color:${C.ink};font-weight:500;line-height:1.8;">${h(r.venue.thanks)}</div>
    </div>
    ${plate(r.venue.img, r.venue.caption)}

    <!-- SPEAKER -->
    <div style="padding:34px 22px 0;">
      <div style="background:${C.panel};border-radius:6px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,0.5);border:1px solid ${C.line};">
        <div style="position:relative;"><img src="${r.spk.img}" alt="" style="width:100%;height:auto;display:block;" /><div style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 70px rgba(8,11,21,0.7);"></div></div>
        <div style="padding:18px 20px 22px;">
          <div style="font-family:${C.mono};font-size:9.5px;letter-spacing:3px;color:${C.goldHi};">${h(r.spk.kicker)}</div>
          <div style="${headS}font-size:22px;font-weight:800;margin-top:5px;letter-spacing:1px;">${h(r.spk.name)}<span style="font-size:12px;font-weight:400;color:${C.faint};margin-left:10px;">${h(r.spk.role)}</span></div>
          <div style="${headS}font-size:16.5px;font-weight:700;line-height:1.7;margin-top:14px;">${h(r.spk.lead)}</div>
          <div style="${bodyS}font-size:12.5px;margin-top:12px;">${h(r.spk.body)}</div>
        </div>
      </div>
    </div>

    <!-- § 01 回到现场 -->
    <div style="padding:38px 26px 0;">
      ${label(r.s1.kicker)}
      <div style="${headS}font-size:23px;font-weight:800;line-height:1.45;letter-spacing:0.5px;">${h(r.s1.title[0])}<br/>${h(r.s1.title[1])}<span style="color:${C.goldHi};border-bottom:2px solid ${C.gold}66;">${h(r.s1.titleHl)}</span></div>
      <div style="${bodyS}margin-top:14px;">${h(r.s1.body)}</div>
    </div>

    ${bigQuote(r.quote1, C.gold)}
    ${plate(r.slideImg, '当晚现场 · 三块屏，三段追问', '20px 22px 0')}

    <!-- § 02 凝视是双向的 -->
    <div style="padding:40px 26px 0;">
      ${label(r.s2.kicker, C.emberHi)}
      <div style="${bodyS}">${h(r.s2.body1)}</div>
      <div style="${bodyS}margin-top:12px;">${h(r.s2.body2)}</div>
      <div style="${headS}font-size:18px;font-weight:700;line-height:1.8;margin-top:18px;letter-spacing:0.4px;">${h(r.s2.hl)}</div>
      <div style="margin-top:22px;margin-left:auto;max-width:268px;padding:13px 16px;position:relative;transform:rotate(-1.2deg);background:rgba(207,112,72,0.12);border:1px dashed ${C.ember};border-radius:4px;box-shadow:0 0 24px rgba(207,112,72,0.18);">
        <div style="font-family:${C.serif};font-size:13.5px;color:${C.emberHi};font-weight:600;line-height:1.7;font-style:italic;">${h(r.s2.aside)}</div>
      </div>
    </div>

    <!-- § 03 第三者的目光 -->
    <div style="padding:40px 26px 0;">
      ${label(r.s3.kicker)}
      <div style="${bodyS}">${h(r.s3.body)}</div>
      <div style="margin-top:16px;padding-left:16px;border-left:2px solid ${C.gold};${headS}font-size:16px;font-weight:700;line-height:1.8;letter-spacing:0.4px;">${h(r.s3.hl)}</div>
    </div>

    <!-- 诗卡 -->
    <div style="padding:30px 22px 0;">
      <div style="background:${C.panel};border:1px solid ${C.gold}44;border-radius:6px;padding:30px 24px 26px;text-align:center;box-shadow:0 16px 36px rgba(0,0,0,0.5);position:relative;overflow:hidden;">
        <div style="position:absolute;right:-26px;top:-26px;width:130px;height:130px;border-radius:65px;background:radial-gradient(circle, ${C.gold}22, transparent 70%);"></div>
        <div style="font-family:${C.mono};font-size:9.5px;color:${C.goldHi};letter-spacing:3px;margin-bottom:10px;position:relative;">A POEM ON THE SCREEN</div>
        <div style="font-family:${C.serif};font-size:58px;color:${C.gold}44;line-height:0.4;height:22px;position:relative;">“</div>
        <div style="font-family:${C.serif};font-size:22px;font-weight:700;color:${C.ink};line-height:1.85;letter-spacing:0.5px;position:relative;">${h(r.poem.lines[0])}<br/>${h(r.poem.lines[1])}</div>
        <div style="font-family:${C.serif};font-size:16px;font-weight:700;margin-top:14px;color:${C.emberHi};letter-spacing:1px;position:relative;">——${h(r.poem.tail)}</div>
        <div style="margin-top:20px;padding-top:14px;border-top:0.5px solid ${C.line};position:relative;">
          <span style="font-family:${C.serif};font-size:12.5px;font-weight:700;color:${C.sub};">${h(r.poem.title)}</span>
          <span style="font-family:${C.mono};font-size:10px;font-weight:400;color:${C.faint};margin-left:8px;font-style:italic;">${h(r.poem.orig)}</span>
        </div>
      </div>
    </div>

    <!-- § 04 渐行渐远 -->
    <div style="padding:40px 26px 0;">
      ${label(r.s4.kicker, C.emberHi)}
      <div style="${headS}font-size:18px;font-weight:700;line-height:1.8;letter-spacing:0.4px;">${h(r.s4.body)}</div>
      <div style="${bodyS}font-size:12.5px;margin-top:16px;">${h(r.s4.note)}</div>
    </div>

    ${bigQuote(r.quote2, C.emberHi)}

    <!-- § 05 现场的人 -->
    <div style="padding:40px 26px 0;">
      ${label(r.people.kicker)}
      <div style="${headS}font-size:20px;font-weight:800;line-height:1.5;letter-spacing:0.4px;">${h(r.people.title)}</div>
      <div style="${bodyS}font-size:13px;margin-top:14px;">${h(r.people.body)}</div>
    </div>
    <div style="padding:18px 22px 0;">
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${(r.people.imgs || []).map(src => `<div style="position:relative;border-radius:5px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,0.45);"><img src="${src}" alt="" style="width:100%;height:auto;display:block;" /><div style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 50px rgba(8,11,21,0.55);"></div></div>`).join('')}
      </div>
      <div style="margin-top:16px;padding-left:16px;border-left:2px solid ${C.gold};${headS}font-size:15.5px;font-weight:700;line-height:1.8;letter-spacing:0.3px;">${h(r.people.hl)}</div>
    </div>

    <!-- 现场留痕 -->
    <div style="padding:36px 22px 0;">
      <div style="font-family:${C.mono};font-size:10px;color:${C.gold};letter-spacing:4px;margin-bottom:14px;text-align:center;">${h(r.gallery.kicker)}</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${(r.gallery.items || []).map(it => `<div>
          <div style="position:relative;border-radius:5px;overflow:hidden;box-shadow:0 10px 24px rgba(0,0,0,0.45);"><img src="${it.img}" alt="" style="width:100%;height:auto;display:block;" /><div style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 50px rgba(8,11,21,0.5);"></div></div>
          <div style="font-family:${C.serif};font-style:italic;font-size:11px;color:${C.faint};margin-top:8px;text-align:center;">${h(it.cap)}</div>
        </div>`).join('')}
      </div>
    </div>

    <!-- 收尾 -->
    <div style="padding:46px 26px 26px;text-align:center;">
      <div style="display:flex;justify-content:center;gap:10px;margin-bottom:22px;">
        ${[0, 1, 2].map(() => `<svg width="11" height="11" viewBox="0 0 24 24" style="opacity:0.8;"><path d="M12 1 L14 9 L22 9.5 L15.5 14 L18 22 L12 17.3 L6 22 L8.5 14 L2 9.5 L10 9 Z" fill="${C.gold}"/></svg>`).join('')}
      </div>
      <div style="${headS}font-size:16px;font-weight:700;line-height:2;letter-spacing:0.3px;">${(r.closing.lead || []).map(l => h(l) + '<br/>').join('')}</div>
      <div style="margin:30px auto 0;max-width:300px;padding:24px 22px;background:${C.panel};border:1px solid ${C.gold}33;border-radius:6px;box-shadow:0 16px 34px rgba(0,0,0,0.5);">
        <div style="${headS}font-size:16.5px;font-weight:700;line-height:2;letter-spacing:0.5px;">${missionHtml}</div>
      </div>
      <div style="font-family:${C.serif};font-size:19px;font-weight:800;color:${C.goldHi};margin-top:26px;letter-spacing:1px;">${h(r.closing.invite)}</div>
      <div style="font-family:${C.serif};font-style:italic;font-size:10.5px;color:${C.faint};margin-top:18px;letter-spacing:1px;">${h(r.closing.signature)}</div>
    </div>

    ${SIGNUP_OPEN ? `
    <!-- 报名本期 CTA（有开放报名期次时才显示 · 指向当前着陆页）-->
    <div style="padding:0 22px 34px;">
      <a href="#/landing" style="text-decoration:none;background:linear-gradient(135deg, #16203c 0%, #0c1326 100%);padding:16px 18px;border-radius:6px;border:1px solid ${C.gold}44;color:${C.ink};display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 26px rgba(0,0,0,0.5);position:relative;overflow:hidden;">
        <div style="position:absolute;right:-30px;top:-30px;width:130px;height:130px;border-radius:65px;background:radial-gradient(circle, ${C.gold}33, transparent 70%);"></div>
        <div style="position:relative;">
          <div style="font-family:${C.mono};font-size:9.5px;color:${C.goldHi};letter-spacing:2px;">报名本期 · JOIN US</div>
          <div style="${headS}font-size:16.5px;font-weight:800;margin-top:4px;">报名 DCT 第四期 ·「毕业」拍卖会</div>
          <div style="font-family:${C.serif};font-style:italic;font-size:10.5px;color:${C.sub};margin-top:3px;">名额有限 · 点此进入本期报名</div>
        </div>
        <div style="width:38px;height:38px;border-radius:19px;background:${C.gold};color:#1a1206;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;flex-shrink:0;position:relative;">→</div>
      </a>
    </div>` : ''}
  </div>`;
}

// 第四期往期回顾 · 毕业拍卖会（绿 × 牛皮纸）— 拍品名录长卷 + 准许毕业红章
function renderVol04Auction(issue) {
  const r = issue.recap || {};
  const h = escapeHtml;
  const C = {
    bg: '#f4ecd6', card: '#fffdf4',
    ink: '#2c451c', green: '#4f7d33', greenDeep: '#3a5b20',
    text: '#48542f', sub: '#5c6a3e', faint: '#8a8460',
    gold: '#c79e1c', goldHi: '#edc233',
    seal: '#b8413a', kraftLine: '#dcc79a',
    serif: "'Noto Serif SC','Songti SC','STSong',serif",
    sans: "'Noto Sans SC',-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif",
    mono: "'JetBrains Mono','SF Mono',Menlo,Consolas,monospace"
  };
  const headS = `font-family:${C.serif};color:${C.ink};`;
  const bodyS = `font-size:13.5px;color:${C.sub};line-height:2;`;
  const label = (txt, color, center) => `<div style="font-family:${C.mono};font-size:10px;color:${color || C.green};letter-spacing:4px;margin-bottom:14px;${center ? 'text-align:center;' : ''}">${h(txt)}</div>`;
  const mark = (t) => `<span style="background:rgba(237,194,51,0.55);color:${C.ink};padding:0 4px;border-radius:4px;font-weight:700;">${h(t)}</span>`;
  const hlText = (text, hl) => {
    if (!hl || text.indexOf(hl) < 0) return h(text);
    const i = text.indexOf(hl);
    return h(text.slice(0, i)) + mark(hl) + h(text.slice(i + hl.length));
  };
  const plate = (src, caption, pad) => `<div style="padding:${pad || '22px 22px 0'};">
      <div style="background:${C.card};padding:8px;border-radius:6px;border:1px solid ${C.kraftLine};box-shadow:0 14px 30px rgba(120,95,40,0.16);">
        <div style="border-radius:3px;overflow:hidden;"><img src="${src}" alt="" style="width:100%;height:auto;display:block;" /></div>
      </div>
      ${caption ? `<div style="font-family:${C.serif};font-style:italic;font-size:11px;color:${C.faint};margin-top:10px;text-align:center;letter-spacing:0.5px;">${h(caption)}</div>` : ''}
    </div>`;

  const lotsHtml = (r.lots.items || []).map((lot, i) => `
      <div style="display:flex;gap:14px;padding:16px 18px;${i === 0 ? '' : `border-top:1px dashed ${C.kraftLine};`}align-items:flex-start;">
        <div style="flex-shrink:0;font-family:${C.mono};font-size:10px;letter-spacing:1px;color:#fffdf4;background:${C.green};padding:3px 8px;border-radius:3px;transform:rotate(-2deg);margin-top:3px;box-shadow:0 2px 6px rgba(79,125,51,0.3);">${h(lot.no)}</div>
        <div style="font-size:13px;color:${C.text};line-height:1.95;font-family:${C.serif};">${hlText(lot.body, lot.hl)}</div>
      </div>`).join('');
  const acceptLines = (r.accept.lines || []).map(l => h(l) + '<br/>').join('');
  const leadHtml = (r.closing.lead || []).map((l, i) =>
    (i === 2 ? `幸福而<span style="color:${C.green};">深刻</span>的夜晚。` : h(l)) + '<br/>'
  ).join('');
  const missionHtml = (r.closing.mission || []).map(l => h(l) + '<br/>').join('');
  const galleryHtml = (r.gallery.items || []).map(it => `
      <div>
        <div style="background:${C.card};padding:8px;border-radius:6px;border:1px solid ${C.kraftLine};box-shadow:0 10px 24px rgba(120,95,40,0.14);">
          <div style="border-radius:3px;overflow:hidden;"><img src="${it.img}" alt="" style="width:100%;height:auto;display:block;" /></div>
        </div>
        <div style="font-family:${C.serif};font-style:italic;font-size:11px;color:${C.faint};margin-top:8px;text-align:center;">${h(it.cap)}</div>
      </div>`).join('');

  return `<div style="background:linear-gradient(178deg, #f3e7c6 0%, ${C.bg} 26%, ${C.bg} 100%);min-height:100%;position:relative;font-family:${C.sans};color:${C.ink};">

    <!-- HERO · 合影 -->
    <div style="padding:14px 18px 0;">
      <div style="background:${C.card};padding:10px;border-radius:8px;border:1px solid ${C.kraftLine};box-shadow:0 18px 40px rgba(120,95,40,0.2);position:relative;">
        <div style="border-radius:4px;overflow:hidden;position:relative;">
          <img src="${r.heroImg}" alt="${h(issue.title)}" style="width:100%;display:block;" />
          <div style="position:absolute;top:10px;left:10px;padding:5px 12px;background:${C.greenDeep};color:#fffdf4;font-family:${C.mono};font-size:9.5px;letter-spacing:2px;border-radius:3px;box-shadow:0 3px 8px rgba(58,91,32,0.4);">${h(r.heroBadge)}</div>
          <div style="position:absolute;top:10px;right:10px;padding:5px 10px;background:rgba(255,253,244,0.92);color:${C.greenDeep};font-family:${C.mono};font-size:9.5px;letter-spacing:2px;border-radius:3px;">VOL.0${issue.number} · ${h(issue.date)}</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 4px 2px;">
          <span style="font-family:${C.serif};font-style:italic;font-size:10.5px;color:${C.faint};">${h(r.heroCaption)}</span>
          <span style="font-family:${C.mono};font-size:9px;letter-spacing:2px;color:${C.gold};">DCT · ARCHIVE</span>
        </div>
      </div>
    </div>

    <!-- 引子 -->
    <div style="padding:30px 26px 0;text-align:center;">
      <div style="${headS}font-size:25px;font-weight:900;line-height:1.5;letter-spacing:0.5px;">${h(r.heroTitle[0])}<br/><span style="display:inline-block;background:${C.goldHi};color:${C.ink};padding:0 10px;border-radius:6px;transform:rotate(-1deg);box-shadow:0 4px 12px rgba(199,158,28,0.35);">${h(r.heroTitleHl)}</span></div>
      <div style="font-family:${C.serif};font-style:italic;font-size:12.5px;color:${C.faint};margin-top:14px;line-height:1.7;">${h(r.heroSub)}</div>
      <div style="margin:22px auto 0;width:40px;height:1.5px;background:${C.kraftLine};"></div>
    </div>

    <!-- § 00 开拍之前 -->
    <div style="padding:30px 26px 0;">
      ${label(r.intro.kicker)}
      <div style="${bodyS}">${h(r.intro.body)}</div>
    </div>

    <!-- § 01 拍品名录 -->
    <div style="padding:36px 26px 0;">
      ${label(r.lots.kicker)}
      <div style="${headS}font-size:21px;font-weight:800;line-height:1.5;letter-spacing:0.5px;">${h(r.lots.title)}</div>
    </div>
    <div style="padding:18px 22px 0;">
      <div style="background:${C.card};border-radius:8px;border:1px solid ${C.kraftLine};box-shadow:0 12px 28px rgba(120,95,40,0.12);overflow:hidden;">
        ${lotsHtml}
        <div style="padding:12px 18px 14px;border-top:1px dashed ${C.kraftLine};text-align:center;font-family:${C.serif};font-style:italic;font-size:11.5px;color:${C.faint};letter-spacing:1px;">·&nbsp;&nbsp;·&nbsp;&nbsp;·&nbsp;&nbsp;${h(r.lots.tail)}&nbsp;&nbsp;·&nbsp;&nbsp;·&nbsp;&nbsp;·</div>
      </div>
    </div>
    ${plate(r.speakersImg, r.speakersCaption)}

    <!-- LIVE 《再见》 -->
    <div style="padding:38px 26px 0;">
      ${label(r.music.kicker, C.gold)}
      <div style="${headS}font-size:21px;font-weight:800;line-height:1.5;letter-spacing:0.5px;">${h(r.music.title)}</div>
    </div>
    ${plate(r.music.img, r.music.caption, '16px 22px 0')}

    <!-- § 02 刻舟求剑 · 新解 -->
    <div style="padding:40px 26px 0;">
      ${label(r.parable.kicker)}
      <div style="${bodyS}">${h(r.parable.lead)}</div>
    </div>
    <div style="padding:20px 26px 0;text-align:center;">
      <div style="font-family:${C.serif};font-size:96px;color:${C.gold};opacity:0.32;line-height:0.4;height:36px;user-select:none;">“</div>
      <div style="font-family:${C.serif};font-size:20px;font-weight:800;color:${C.ink};line-height:1.95;letter-spacing:0.6px;white-space:pre-line;">${h(r.parable.quote)}</div>
      <div style="margin:20px auto 0;width:58px;height:2px;background:linear-gradient(90deg, transparent, ${C.gold}, transparent);"></div>
      <div style="${headS}font-size:15.5px;font-weight:700;line-height:1.9;margin-top:18px;padding:0 4px;">告别发生在${mark('每一天重复的循环')}里，<br/>发生在相似日子之间${mark('细小的差异')}里。</div>
    </div>

    <!-- § 03 我们学到的 -->
    <div style="padding:42px 22px 0;">
      <div style="background:linear-gradient(150deg, #efe4c4 0%, #e7d7ad 100%);border-radius:10px;border:1px solid ${C.kraftLine};padding:26px 24px 24px;position:relative;overflow:hidden;box-shadow:0 12px 28px rgba(120,95,40,0.14);">
        <div style="position:absolute;right:-30px;top:-30px;width:130px;height:130px;border-radius:65px;background:radial-gradient(circle, rgba(237,194,51,0.4), transparent 70%);"></div>
        ${label(r.accept.kicker)}
        <div style="${headS}font-size:19px;font-weight:800;line-height:2;letter-spacing:0.5px;position:relative;">${acceptLines}</div>
        <div style="margin-top:14px;padding-top:14px;border-top:0.5px solid ${C.kraftLine};font-family:${C.serif};font-size:15px;font-weight:700;color:${C.greenDeep};line-height:1.9;letter-spacing:0.4px;position:relative;">${h(r.accept.hl)}</div>
      </div>
    </div>
    ${plate(r.venueImg, r.venueCaption)}

    <!-- 现场留痕 -->
    <div style="padding:36px 22px 0;">
      ${label(r.gallery.kicker, C.gold, true)}
      <div style="display:flex;flex-direction:column;gap:18px;">
        ${galleryHtml}
      </div>
    </div>

    <!-- 收尾 · 准许毕业章 -->
    <div style="padding:48px 26px 30px;text-align:center;">
      <div style="margin:0 auto 26px;width:132px;height:132px;border-radius:66px;border:2.5px solid ${C.seal};color:${C.seal};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:inset 0 0 0 5px rgba(184,65,58,0.12);">
        <div style="font-family:${C.mono};font-size:8.5px;letter-spacing:2px;">${h(r.closing.stamp.en)}</div>
        <div style="font-family:${C.serif};font-size:27px;font-weight:900;letter-spacing:3px;margin:4px 0;">${h(r.closing.stamp.zh)}</div>
        <div style="font-family:${C.mono};font-size:8px;letter-spacing:1.5px;">${h(r.closing.stamp.meta)}</div>
      </div>
      <div style="${headS}font-size:17px;font-weight:700;line-height:2;letter-spacing:0.4px;">${leadHtml}</div>
      <div style="margin:26px auto 0;max-width:280px;padding:20px 22px;background:${C.card};border:1px solid ${C.kraftLine};border-radius:8px;box-shadow:0 12px 26px rgba(120,95,40,0.12);">
        <div style="${headS}font-size:18px;font-weight:800;line-height:1.9;letter-spacing:1px;">${missionHtml}</div>
        <div style="font-family:${C.mono};font-size:9px;letter-spacing:2.5px;color:${C.gold};margin-top:10px;">DCT · VOL.04 · GRADUATION</div>
      </div>
      <div style="font-family:${C.serif};font-size:18px;font-weight:800;color:${C.green};margin-top:28px;letter-spacing:1px;">${h(r.closing.invite)}</div>
      <div style="font-family:${C.serif};font-style:italic;font-size:10.5px;color:${C.faint};margin-top:16px;letter-spacing:1px;">${h(r.closing.signature)}</div>
    </div>
${SIGNUP_OPEN ? `
    <!-- 报名本期 CTA（有开放报名期次时才显示 · 指向当前着陆页）-->
    <div style="padding:0 22px 36px;">
      <a href="#/landing" style="text-decoration:none;background:linear-gradient(135deg, #5f9140 0%, #3f6b25 100%);padding:16px 18px;border-radius:10px;color:#fffdf4;display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 26px rgba(63,107,37,0.34);position:relative;overflow:hidden;">
        <div style="position:absolute;right:-30px;top:-30px;width:130px;height:130px;border-radius:65px;background:radial-gradient(circle, rgba(237,194,51,0.4), transparent 70%);"></div>
        <div style="position:relative;">
          <div style="font-family:${C.mono};font-size:9.5px;color:${C.goldHi};letter-spacing:2px;">报名本期 · JOIN US</div>
          <div style="font-family:${C.serif};font-size:16.5px;font-weight:800;margin-top:4px;">报名 DCT 本期沙龙</div>
          <div style="font-family:${C.serif};font-style:italic;font-size:10.5px;opacity:0.85;margin-top:3px;">名额有限 · 点此进入本期报名</div>
        </div>
        <div style="width:38px;height:38px;border-radius:19px;background:${C.goldHi};color:${C.greenDeep};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;flex-shrink:0;position:relative;">→</div>
      </a>
    </div>` : ''}
  </div>`;
}

// ===== Router (hash) =====
const ROUTES = ['home', 'landing', 'detail', 'form', 'success', 'about', 'review', 'review-detail'];

function showScreen(name) {
  if (!ROUTES.includes(name)) name = 'home';
  document.querySelectorAll('.screen').forEach(s => {
    s.hidden = s.dataset.screen !== name;
  });
  // 路由专属副作用
  if (name === 'home') { renderHome(); startHomeRotators(); } else stopHomeRotators();
  if (name === 'about') {
    renderAbout(); startAboutVideo();
  } else { stopAboutVideo(); }
  if (name === 'review') renderReview();
  if (name === 'review-detail') renderReviewDetail();
  // 第四期着陆页 / 报名表（内联渲染）
  if (name === 'landing') { renderV04Landing(); v04WireLandingScroll(); } else v04UnwireLandingScroll();
  if (name === 'form') renderV04Form();
  window.scrollTo(0, 0);
}

function routeFromHash() {
  const hash = (location.hash || '').replace(/^#\/?/, '');
  // 支持 review-detail?id=xxx
  const qIdx = hash.indexOf('?');
  const name = (qIdx >= 0 ? hash.slice(0, qIdx) : hash) || 'home';
  showScreen(name);
}

// ===== Toast =====
let toastTimer = null;
function showToast(msg, ms = 2200) {
  const elx = el('toast');
  elx.textContent = msg;
  elx.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { elx.hidden = true; }, ms);
}

// ===== 第四期着陆页 · 内联渲染助手（1:1 还原绿暑期特辑原型） =====
function v04Bullet(size, color) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 20 20" style="flex-shrink:0;vertical-align:middle;"><path d="M0,-9 L1.5,-1.5 L9,0 L1.5,1.5 L0,9 L-1.5,1.5 L-9,0 L-1.5,-1.5 Z" fill="${color}"/></svg>`;
}
function v04Spark(x, y, s, color, o, rot) {
  return `<svg width="${s}" height="${s}" viewBox="-10 -10 20 20" style="position:absolute;left:${x};top:${y}px;opacity:${o};transform:rotate(${rot || 0}deg);"><path d="M0,-9 L1.6,-1.6 L9,0 L1.6,1.6 L0,9 L-1.6,1.6 L-9,0 L-1.6,-1.6 Z" fill="${color}"/></svg>`;
}
function v04Mark(text) {
  return `<span style="background:rgba(237,194,51,0.6);color:#2c451c;font-weight:700;padding:0 3px;border-radius:2px;-webkit-box-decoration-break:clone;box-decoration-break:clone;">${text}</span>`;
}
function v04Washi(x, y, w, h, rot, color) {
  return `<div style="position:absolute;left:${x};top:${y};width:${w}px;height:${h}px;transform:rotate(${rot}deg);opacity:0.9;background:${color};background-image:repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0 5px, transparent 5px 11px);box-shadow:0 1px 4px rgba(60,50,20,0.12);pointer-events:none;"></div>`;
}
function v04Paper() {
  return `<div style="position:absolute;inset:0;pointer-events:none;opacity:0.5;mix-blend-mode:multiply;background-image:repeating-linear-gradient(0deg, rgba(120,95,40,0.05) 0 1px, transparent 1px 4px),repeating-linear-gradient(90deg, rgba(120,95,40,0.035) 0 1px, transparent 1px 3px);"></div>`;
}
function v04Stamp() {
  return `<div style="position:relative;width:96px;height:96px;transform:rotate(-7deg);flex-shrink:0;">
    <svg width="96" height="96" viewBox="0 0 94 94" style="position:absolute;inset:0;">
      <defs><path id="v04arc" d="M 14 47 A 33 33 0 0 1 80 47" /></defs>
      <circle cx="47" cy="47" r="44" fill="#fffdf4" stroke="#4f7d33" stroke-width="1.5" />
      <circle cx="47" cy="47" r="39" fill="none" stroke="#4f7d33" stroke-width="1" stroke-dasharray="2 3" opacity="0.6" />
      <text font-size="8.5" letter-spacing="2" fill="#3a5b20" font-family="'JetBrains Mono', monospace"><textPath href="#v04arc" startOffset="50%" text-anchor="middle">DCT · SUMMER SPECIAL</textPath></text>
      <text x="47" y="75" font-size="8" letter-spacing="2.5" fill="#3a5b20" text-anchor="middle" font-family="'JetBrains Mono', monospace">VOL.04</text>
    </svg>
    <img src="assets/logo.png" alt="DCT" style="position:absolute;top:45%;left:50%;width:34px;height:34px;transform:translate(-50%,-50%);border-radius:17px;" />
  </div>`;
}
function v04Header() {
  return `<div style="position:absolute;top:0;left:0;right:0;z-index:30;padding-top:calc(env(safe-area-inset-top) + 14px);padding-bottom:8px;">
    <div style="min-height:44px;display:flex;align-items:center;justify-content:center;position:relative;padding:0 16px;gap:10px;">
      <img src="assets/logo.png" alt="DCT" style="width:36px;height:36px;border-radius:18px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.22), 0 0 0 1.5px rgba(255,255,255,0.92);" />
      <div style="font-size:16px;font-weight:600;color:${V04.ink};letter-spacing:0.5px;font-family:'Noto Sans SC','PingFang SC',system-ui;">DCT 学术沙龙</div>
    </div>
  </div>`;
}
function v04SecHead(kicker, title) {
  return `<div style="margin-bottom:12px;">
    <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:3px;color:${V04.muted};margin-bottom:7px;">${kicker}</div>
    <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:19px;font-weight:700;color:${V04.ink};line-height:1.35;letter-spacing:0.4px;">${title}</div>
  </div>`;
}
function v04Info(label, value, sub) {
  return `<div style="display:flex;align-items:flex-start;gap:14px;padding:4px 0;">
    <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;color:${V04.muted};letter-spacing:2px;width:34px;padding-top:3px;">${label}</div>
    <div style="flex:1;"><div style="font-size:14.5px;color:${V04.ink};font-weight:500;line-height:1.4;">${value}</div>${sub ? `<div style="font-size:11.5px;color:${V04.mutedSoft};margin-top:2px;line-height:1.5;">${sub}</div>` : ''}</div>
  </div>`;
}
function v04Sep() { return `<div style="height:0.5px;background:${V04.divider};margin:10px 0;"></div>`; }

function v04HeroGreen() {
  const cur = V04_DATA;
  return `<div style="position:relative;overflow:hidden;background:linear-gradient(168deg, #f3e7c6 0%, #efe1bc 50%, #ead8ac 100%);padding-bottom:30px;">
    ${v04Paper()}
    <div style="position:absolute;top:0;left:0;right:0;height:150px;background:linear-gradient(180deg, #4f7d33 0%, #57863a 100%);clip-path:polygon(0 0, 100% 0, 100% 72%, 92% 80%, 80% 73%, 66% 82%, 52% 74%, 38% 83%, 24% 75%, 12% 84%, 0 76%);box-shadow:0 6px 14px rgba(58,91,32,0.22);"></div>
    <div style="position:absolute;top:0;left:0;right:0;height:150px;opacity:0.18;pointer-events:none;clip-path:polygon(0 0, 100% 0, 100% 72%, 92% 80%, 80% 73%, 66% 82%, 52% 74%, 38% 83%, 24% 75%, 12% 84%, 0 76%);background-image:repeating-linear-gradient(115deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 7px);"></div>
    ${v04Header()}
    ${v04Washi('-14px', '166px', 74, 22, -34, 'rgba(237,194,51,0.78)')}
    ${v04Washi('calc(100% - 58px)', '150px', 78, 22, 28, 'rgba(79,125,51,0.34)')}
    ${v04Spark('14%', 172, 14, '#edc233', 0.95, 0)}
    ${v04Spark('84%', 228, 16, '#4f7d33', 0.85, 14)}
    ${v04Spark('73%', 300, 10, '#edc233', 0.7, -12)}
    <div style="position:relative;padding:118px 24px 0;">
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:18px;flex-wrap:wrap;">
        <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#fffdf4;background:#3a5b20;padding:5px 13px;border-radius:6px;transform:rotate(-1.5deg);box-shadow:0 3px 8px rgba(58,91,32,0.28);font-family:'Noto Sans SC','PingFang SC',system-ui;">DCT 暑期特辑</div>
        <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:2px;color:#8a7338;">VOL.04 · ${cur.date}</div>
      </div>
      <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;line-height:1.02;letter-spacing:1px;">
        <div style="font-size:54px;font-weight:900;"><span style="color:#4f7d33;opacity:0.5;font-weight:700;">「</span><span style="display:inline-block;color:#2c451c;background:#edc233;padding:0 8px;border-radius:7px;transform:rotate(-1deg);box-shadow:0 4px 12px rgba(199,158,28,0.35);">毕业</span><span style="color:#4f7d33;opacity:0.5;font-weight:700;">」</span></div>
        <div style="font-size:66px;font-weight:900;color:#43712a;margin-top:6px;text-shadow:2px 2px 0 rgba(58,91,32,0.12);">拍卖会</div>
      </div>
      <div style="margin-top:22px;display:flex;align-items:flex-start;gap:10px;">
        <div style="padding-top:5px;">${v04Bullet(11, '#4f7d33')}</div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:17px;color:#2c451c;font-weight:600;line-height:1.62;">人各奔前路，<br/>物各有归途。</div>
      </div>
      <div style="margin-top:22px;display:flex;align-items:center;gap:16px;">
        ${v04Stamp()}
        <div style="flex:1;min-width:0;position:relative;height:80px;">
          <svg width="120" height="74" viewBox="0 0 120 74" style="position:absolute;right:-6px;top:0;opacity:0.92;" aria-hidden="true">
            <g stroke="#4f7d33" stroke-width="3.4" stroke-linecap="round" opacity="0.85">
              <line x1="34" y1="20" x2="27" y2="11" /><line x1="44" y1="16" x2="42" y2="5" /><line x1="24" y1="28" x2="13" y2="24" />
            </g>
            <rect x="58" y="6" width="58" height="11" rx="5.5" transform="rotate(34 58 6)" fill="#7a4a24" />
            <rect x="40" y="22" width="34" height="22" rx="5" transform="rotate(34 40 22)" fill="#9a6230" />
            <rect x="46" y="20" width="9" height="26" rx="3" transform="rotate(34 46 20)" fill="#c79e1c" />
            <rect x="66" y="32" width="9" height="26" rx="3" transform="rotate(34 66 32)" fill="#c79e1c" />
            <ellipse cx="40" cy="64" rx="30" ry="7" fill="#6b3f1e" />
            <rect x="22" y="54" width="36" height="11" rx="4" fill="#7a4a24" />
          </svg>
          <div style="position:absolute;right:0;bottom:0;transform:rotate(-2deg);background:#edc233;color:#3d2a08;padding:6px 12px;border-radius:4px;font-size:13px;font-weight:700;letter-spacing:0.5px;font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;box-shadow:0 4px 10px rgba(199,158,28,0.3);">新的旅程就要开始了</div>
        </div>
      </div>
    </div>
    <div style="position:absolute;bottom:0;left:0;right:0;height:22px;background:${V04.bg};clip-path:polygon(0 100%, 100% 100%, 100% 38%, 88% 52%, 74% 36%, 60% 54%, 46% 38%, 32% 56%, 18% 40%, 6% 54%, 0 40%);"></div>
  </div>`;
}

function renderV04Landing() {
  const root = el('v04-landing');
  if (!root) return;
  const t = V04, cur = V04_DATA;
  root.innerHTML = `<div style="background:${t.bg};position:relative;color:${t.ink};overflow:hidden;">
    <div id="v04-progress" style="position:sticky;top:0;height:1.5px;z-index:100;pointer-events:none;"><div id="v04-progress-bar" style="width:0%;height:100%;background:linear-gradient(90deg, ${t.accent}, ${t.accentHi});box-shadow:0 0 6px ${t.accentHi};transition:width .05s linear;"></div></div>

    ${v04HeroGreen()}

    <div style="padding:24px 22px 0;">
      <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;color:${t.muted};letter-spacing:3px;margin-bottom:10px;">POSTER · 长按保存转发</div>
      <div style="border-radius:16px;overflow:hidden;padding:7px;background:${t.posterFrame};box-shadow:0 14px 30px rgba(58,91,32,0.22);">
        <img src="${cur.poster}" alt="第四期海报" style="width:100%;display:block;border-radius:10px;" />
      </div>
    </div>

    <div style="padding:30px 22px 0;">
      <div style="position:relative;overflow:hidden;border-radius:18px;padding:24px 22px 22px;background:linear-gradient(150deg, #efe4c4 0%, #e7d7ad 100%);border:0.5px solid ${t.warmLine};box-shadow:0 12px 28px rgba(120,95,40,0.12);">
        <div style="position:absolute;right:-14px;bottom:-26px;font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:168px;font-weight:900;line-height:1;color:rgba(79,125,51,0.10);pointer-events:none;user-select:none;">舟</div>
        <div style="position:relative;">
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:2.5px;color:${t.muted};margin-bottom:11px;">${cur.parable.from}</div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:23px;font-weight:800;color:${t.ink};line-height:1.4;letter-spacing:0.5px;">${cur.parable.title}</div>
          <div style="margin-top:14px;font-size:13px;color:${t.textSoft};line-height:1.95;">${cur.parable.body}</div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;margin-top:18px;padding-top:16px;border-top:0.5px solid ${t.warmLine};font-size:15px;font-weight:700;color:#3a5b20;line-height:1.65;letter-spacing:0.4px;">${cur.parable.punch}</div>
        </div>
      </div>
    </div>

    <div style="padding:26px 22px 0;">
      <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:21px;font-weight:700;color:${t.ink};line-height:1.5;letter-spacing:0.4px;">毕业不一定<br/>只发生在学校。</div>
      <div style="font-size:13.5px;color:${t.textSoft};margin-top:14px;line-height:1.9;">离开一段关系，放下一个爱好，退坑一个执念，结束一段自我消耗的时期——${v04Mark('也都算某种「毕业」')}。</div>
    </div>

    <div style="padding:28px 22px 0;">
      ${v04SecHead('BRING A STORY · 带一个故事来', `带一件，装着${v04Mark('故事')}的旧物`)}
      <div style="font-size:13.5px;color:${t.textSoft};line-height:1.85;margin-bottom:14px;">${cur.bringLead}${cur.bringLead2}</div>
      <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:16px;padding:12px 14px;border-radius:12px;background:rgba(237,194,51,0.14);border-left:2.5px solid ${t.accentHi};">
        <div style="padding-top:3px;">${v04Bullet(10, t.accent)}</div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:14.5px;color:${t.ink};font-weight:700;line-height:1.6;">重要的从来不是那件东西——<br/>是它${v04Mark('装着的那段故事')}。</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        ${cur.bringExamples.map(ex => `<div style="background:${t.card};border-radius:14px;padding:13px 14px;border:0.5px solid ${t.divider};box-shadow:0 3px 10px rgba(120,95,40,0.06);">
          <div style="display:flex;align-items:center;gap:7px;margin-bottom:6px;">${v04Bullet(9, t.accent)}<div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:14.5px;font-weight:700;color:${t.ink};">${ex.k}</div></div>
          <div style="font-size:11.5px;color:${t.mutedSoft};line-height:1.6;">${ex.d}</div>
        </div>`).join('')}
      </div>
      <div style="font-size:12px;color:${t.muted};margin-top:12px;line-height:1.7;font-style:italic;">——也可以是某段人生副本里，掉落在你背包里的装备。</div>
    </div>

    <div style="padding:26px 22px 0;">
      <div style="position:relative;overflow:hidden;border-radius:18px;padding:22px 20px 20px;background:linear-gradient(160deg, ${t.heroFrom} 0%, ${t.heroVia} 60%, ${t.heroTo} 100%);box-shadow:0 16px 34px rgba(58,91,32,0.28);">
        ${v04Paper()}
        ${v04Spark('86%', 16, 14, t.accentHi, 0.9, 0)}
        ${v04Spark('78%', 44, 9, t.accentHi, 0.6, 20)}
        <div style="position:relative;">
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:3px;color:${t.accentHi};margin-bottom:9px;">OR · JUST A STORY</div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:22px;font-weight:800;color:${t.heroInk};line-height:1.35;letter-spacing:0.6px;">不想上台？<br/>也有别的方式。</div>
          <div style="margin-top:14px;font-size:13px;color:${t.heroSub};line-height:1.95;">如果希望匿名，可以把故事交给主理人代为讲述；当然也可以什么都不拍卖，<span style="color:${t.heroInk};font-weight:600;">只来围观、听故事</span>。</div>
          <div style="margin-top:16px;padding:13px 15px;border-radius:12px;background:rgba(255,255,255,0.1);border:0.5px solid rgba(255,255,255,0.2);">
            <div style="font-size:12.5px;color:rgba(255,255,255,0.92);line-height:1.85;">想拍什么、想讲什么，<span style="color:${t.accentHi};font-weight:600;">报名时再说也不迟</span>——空着来，也完全可以。</div>
          </div>
          <div style="margin-top:14px;display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:12px;background:rgba(255,255,255,0.12);border:0.5px solid rgba(255,255,255,0.22);">
            <div style="padding-top:2px;">${v04Bullet(10, t.accentHi)}</div>
            <div style="font-size:12.5px;color:rgba(255,255,255,0.92);line-height:1.8;">想<span style="color:${t.accentHi};font-weight:700;">匿名</span>也行——可以把故事交给主理人，<span style="color:${t.heroInk};font-weight:600;">代你讲出来</span>。</div>
          </div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;margin-top:16px;font-size:13.5px;color:${t.heroInk};font-weight:600;line-height:1.6;opacity:0.95;">本场拍卖不保证回血，<br/>但也许能帮你完成一次精神断舍离。</div>
        </div>
      </div>
    </div>

    <div style="padding:28px 22px 0;">
      ${v04SecHead('HOW IT GOES · 当晚流程', '从一段讲述，到一记落槌')}
      <div style="display:flex;flex-direction:column;gap:9px;">
        ${cur.steps.map(s => `<div style="display:flex;align-items:center;gap:13px;background:${t.card};border-radius:14px;padding:12px 15px;border:0.5px solid ${t.divider};">
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;width:34px;height:34px;border-radius:17px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:${t.tagBg};color:${t.tagInk};font-size:14px;font-weight:800;border:0.5px solid ${t.tagBorder};">${s.n}</div>
          <div style="flex:1;min-width:0;"><div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:15px;font-weight:700;color:${t.ink};">${s.k}</div><div style="font-size:11.5px;color:${t.mutedSoft};margin-top:2px;line-height:1.55;">${s.d}</div></div>
        </div>`).join('')}
      </div>
    </div>

    <div style="padding:30px 22px 0;">
      ${v04SecHead(cur.rules.kicker, cur.rules.title)}
      <div style="font-size:13px;color:${t.textSoft};line-height:1.8;margin-bottom:14px;">${cur.rules.intro}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${cur.rules.items.map((it, i) => `<div style="background:${t.card};border-radius:14px;padding:14px 16px;border:0.5px solid ${t.divider};box-shadow:0 4px 12px rgba(120,95,40,0.06);">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px;">
            <span style="width:26px;height:26px;border-radius:13px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:${t.tagBg};color:${t.tagInk};font-size:13px;font-weight:800;border:0.5px solid ${t.tagBorder};font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;">${i + 1}</span>
            <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:15.5px;font-weight:800;color:${t.ink};flex:1;">${it.k}</div>
            <span style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1px;color:${t.tagInk};background:${t.tagBg};padding:3px 9px;border-radius:10px;">${it.tag}</span>
          </div>
          <div style="font-size:12.5px;color:${t.textSoft};line-height:1.8;">${it.d}</div>
        </div>`).join('')}
      </div>
      <div style="margin-top:12px;display:flex;align-items:flex-start;gap:9px;padding:12px 14px;border-radius:12px;background:rgba(237,194,51,0.14);border-left:2.5px solid ${t.accentHi};">
        <div style="padding-top:3px;">${v04Bullet(10, t.accent)}</div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:13.5px;color:${t.ink};font-weight:700;line-height:1.7;">${cur.rules.prize}</div>
      </div>
    </div>

    <div style="padding:28px 22px 0;">
      ${v04SecHead(cur.schedule.kicker, '一晚的节奏')}
      <div style="background:${t.card};border-radius:16px;padding:6px 16px;border:0.5px solid ${t.divider};">
        ${cur.schedule.rows.map((r, i) => `<div style="display:flex;align-items:flex-start;gap:14px;padding:11px 0;${i < cur.schedule.rows.length - 1 ? `border-bottom:0.5px solid ${t.divider};` : ''}">
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:12px;color:${t.primary};font-weight:700;letter-spacing:0.5px;width:44px;flex-shrink:0;padding-top:1px;">${r.t}</div>
          <div style="font-size:13px;color:${t.text};line-height:1.5;flex:1;">${r.d}</div>
        </div>`).join('')}
      </div>
    </div>

    <div style="padding:40px 22px 0;">
      <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:3px;color:${t.muted};margin-bottom:10px;">SPECIAL GUEST · 本场特邀</div>
      <div style="position:relative;border-radius:16px;overflow:hidden;min-height:208px;background:linear-gradient(165deg, #efe7d4 0%, #e3d7ba 100%);border:1px solid #d2c39c;box-shadow:0 16px 34px rgba(90,70,30,0.2);">
        <div style="position:absolute;inset:0;pointer-events:none;opacity:0.5;mix-blend-mode:multiply;background-image:repeating-linear-gradient(0deg, rgba(120,95,40,0.05) 0 1px, transparent 1px 4px);"></div>
        <div style="position:absolute;inset:0;pointer-events:none;background:repeating-conic-gradient(from 0deg at 78% 60%, rgba(201,162,74,0.08) 0deg 6deg, transparent 6deg 12deg);"></div>
        <div style="position:relative;z-index:3;padding:16px 0 16px 18px;width:54%;">
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:9.5px;letter-spacing:3px;color:#6b6354;">本场拍卖官</div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:38px;font-weight:900;color:#2a2620;letter-spacing:6px;margin-top:4px;line-height:1;">曹叔</div>
          <div style="font-size:12.5px;color:#3f382b;font-weight:700;letter-spacing:0.5px;margin-top:11px;line-height:1.5;">DCT 主创 · 心理治疗师</div>
          <div style="width:26px;height:2px;background:#b09a6a;margin:10px 0 9px;"></div>
          <div style="font-size:13px;color:#7a7060;letter-spacing:0.5px;line-height:1.5;">第13个人格上演</div>
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;display:inline-block;margin-top:8px;font-size:15px;letter-spacing:1.5px;background:#2a2620;color:#f3ecdb;padding:5px 12px;border-radius:100px;transform:rotate(-3deg);box-shadow:0 3px 8px rgba(0,0,0,0.22);white-space:nowrap;">限定拍卖官 · 曹良玲</div>
        </div>
        <img src="${cur.auctioneer.cutout}" alt="曹叔 · 限定拍卖官（人物剪纸卡）" style="position:absolute;z-index:2;right:-14px;bottom:-34px;width:52%;height:auto;transform:rotate(-8deg);transform-origin:center bottom;filter:drop-shadow(0 10px 16px rgba(60,45,20,0.3));" />
      </div>
      <div style="margin-top:12px;padding:12px 14px;border-left:2px solid ${t.accentHi};background:rgba(237,194,51,0.1);border-radius:0 8px 8px 0;">
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:13.5px;color:${t.text};line-height:1.7;"><b style="color:${t.ink};">曹叔</b>，第 13 个人格 <b style="color:${t.ink};">曹良玲</b> 出演本场拍卖官。<br>旧物、旧爱、旧梦，和旧版本的你之间，把故事好好讲完。</div>
      </div>
    </div>

    <div style="padding:26px 22px 0;">
      ${v04SecHead(cur.cert.kicker + ' · CERTIFICATE', cur.cert.title)}
      <div style="border-radius:18px;overflow:hidden;border:0.5px solid ${t.divider};background:${t.card};box-shadow:0 10px 26px rgba(120,95,40,0.1);">
        <div style="position:relative;background:#efe7d0;"><img src="${cur.cert.img}" alt="成交证明" style="width:100%;display:block;" /></div>
        <div style="padding:15px 16px 16px;background:${t.card};">
          <div style="font-size:12.5px;color:${t.textSoft};line-height:1.8;">落槌之后，现场填好<span style="color:${t.ink};font-weight:600;">物品 / 故事、原主人、新主人、成交价、它所告别的是</span><br>——一式两页，左边还能贴一张拍立得合照。</div>
          <div style="margin-top:14px;padding-top:13px;border-top:0.5px dashed ${t.divider};font-size:12.5px;color:${t.mutedSoft};line-height:1.75;">${cur.cert.keepInTouch}</div>
        </div>
      </div>
    </div>

    <div style="padding:28px 22px 0;">
      <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;color:${t.muted};letter-spacing:3px;margin-bottom:10px;">WHEN · WHERE · HOW</div>
      <div style="background:${t.card};border-radius:16px;padding:16px 18px;border:0.5px solid ${t.divider};">
        ${v04Info('时间', cur.dateText, cur.timeDetail)}
        ${v04Sep()}
        ${v04Info('地点', cur.location, cur.locationNote)}
        ${v04Sep()}
        ${v04Info('入场', cur.price, cur.priceNote)}
      </div>
    </div>

    <div style="padding:26px 22px 0;">
      <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;color:${t.muted};letter-spacing:3px;margin-bottom:10px;">DCT MENU · FOR SALON #4</div>
      <div style="border-radius:16px;overflow:hidden;padding:7px;background:linear-gradient(135deg, ${t.warmFrom} 0%, ${t.warmTo} 100%);border:0.5px solid ${t.warmLine};box-shadow:0 10px 26px rgba(120,95,40,0.1);">
        <img src="assets/menu-vol04.jpg" alt="DCT Menu · for salon #4" style="width:100%;display:block;border-radius:10px;" />
      </div>
      <div style="margin-top:10px;display:flex;align-items:center;gap:6px;font-size:11.5px;color:${t.muted};line-height:1.55;font-style:italic;">${v04Bullet(9, t.warmText)} 本期不含正餐 · 建议先吃晚饭再来；更多饮品可在大众点评搜「陌生的朋友」</div>
    </div>

    <div style="padding:28px 22px 0;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <img src="assets/logo.png" alt="DCT" style="width:46px;height:46px;border-radius:23px;flex-shrink:0;" />
        <div><div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;color:${t.muted};letter-spacing:3px;">WHAT IS DCT ?</div><div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:19px;font-weight:700;color:${t.ink};line-height:1.25;margin-top:2px;">认真地胡思乱想</div></div>
      </div>
      <div style="font-size:12.5px;color:${t.textSoft};font-style:italic;line-height:1.65;">——用科学的态度，聊天马行空的奇思妙想</div>
      <div style="font-size:11.5px;color:${t.mutedSoft};margin-top:6px;letter-spacing:0.3px;">Doctors' Crazy Thinking · Dog, Chef &amp; Therapist</div>
      <div style="font-size:13px;color:${t.text};margin-top:14px;line-height:1.8;">一个家庭学术沙龙。这次暑期特辑，我们不请讲者、不设主题，只把客厅借给「告别」这件事——${v04Mark('人各奔前路，物各有归途')}。</div>
      <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:14px;color:${t.primary};margin-top:14px;font-weight:600;letter-spacing:0.5px;">期待和你一起，把过去好好地讲完、轻轻地放下。</div>
    </div>

    <div style="padding:26px 22px 0;">
      <a href="#/detail" style="display:flex;align-items:center;justify-content:space-between;background:${t.card};border:0.5px solid ${t.divider};border-radius:14px;padding:14px 16px;text-decoration:none;">
        <div><div style="font-size:14px;font-weight:700;color:${t.ink};">活动须知与 DCT · 吧规</div><div style="font-size:11.5px;color:${t.mutedSoft};margin-top:3px;">报名前建议先读一下</div></div>
        <span style="color:${t.muted};font-size:18px;">›</span>
      </a>
    </div>

    <div style="padding:26px 18px 92px;">
      <a href="#/form" style="text-decoration:none;width:100%;height:54px;border-radius:27px;background:linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%);color:#fff;font-size:16px;font-weight:700;letter-spacing:3px;font-family:'Noto Sans SC','PingFang SC',system-ui;box-shadow:0 8px 22px ${t.ctaShadow};display:flex;align-items:center;justify-content:center;gap:10px;">${v04Bullet(12, t.accentHi)}报名参加第四期${v04Bullet(12, t.accentHi)}</a>
      <div style="margin-top:10px;text-align:center;font-size:11.5px;color:${t.mutedSoft};line-height:1.6;">带物 / 带故事 / 只来围观都可以 ·<span style="color:${t.primarySoft};"> 报名后可随时补充物品</span></div>
    </div>

    <div id="v04-sticky" style="position:sticky;bottom:0;margin-top:-80px;z-index:80;opacity:0;transform:translateY(20px);transition:all .28s cubic-bezier(.22,1,.36,1);pointer-events:none;padding:10px 16px calc(18px + env(safe-area-inset-bottom));">
      <div style="max-width:480px;margin:0 auto;background:rgba(255,253,244,0.92);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border:0.5px solid ${t.divider};border-radius:30px;padding:8px 8px 8px 18px;display:flex;align-items:center;gap:10px;box-shadow:0 12px 30px rgba(58,91,32,0.2);">
        <div style="flex:1;min-width:0;"><div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:11px;color:${t.muted};letter-spacing:1px;line-height:1.2;">VOL.04 · ${cur.date.slice(5)}</div><div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:15px;color:${t.ink};font-weight:700;line-height:1.2;margin-top:2px;">¥88<span style="font-size:11px;font-weight:400;color:${t.muted};margin-left:6px;">含甜品+饮品</span></div></div>
        <a href="#/form" style="text-decoration:none;height:44px;padding:0 22px;border-radius:22px;background:linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%);color:#fff;font-size:14px;font-weight:700;letter-spacing:2px;font-family:'Noto Sans SC','PingFang SC',system-ui;box-shadow:0 4px 12px ${t.ctaShadow};display:flex;align-items:center;gap:6px;">${v04Bullet(10, t.accentHi)} 立即报名</a>
      </div>
    </div>
  </div>`;
}

// 着陆页滚动联动：顶部进度条 + 吸底 CTA 显隐
let v04ScrollBound = null;
function v04WireLandingScroll() {
  v04UnwireLandingScroll();
  const onScroll = () => {
    const doc = document.documentElement;
    const top = window.scrollY || doc.scrollTop || 0;
    const max = doc.scrollHeight - doc.clientHeight;
    const p = max > 0 ? Math.max(0, Math.min(1, top / max)) : 0;
    const bar = el('v04-progress-bar');
    if (bar) bar.style.width = (p * 100) + '%';
    const sticky = el('v04-sticky');
    if (sticky) {
      const show = top > 340;
      sticky.style.opacity = show ? '1' : '0';
      sticky.style.transform = show ? 'translateY(0)' : 'translateY(20px)';
      sticky.style.pointerEvents = show ? 'auto' : 'none';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  v04ScrollBound = onScroll;
  onScroll();
}
function v04UnwireLandingScroll() {
  if (v04ScrollBound) { window.removeEventListener('scroll', v04ScrollBound); v04ScrollBound = null; }
}

// ===== 第四期报名表 · 结伴报名（主报名人 + 同行的朋友） =====
function v04Blank() { return { name: '', contact: '', mode: 'item', itemName: '', itemDesc: '', selfIntro: '', anon: false }; }
let v04Me = v04Blank();
let v04Friends = [];

function v04InputStyle(extra) {
  return `width:100%;height:44px;border-radius:12px;border:1px solid ${V04.divider};background:${V04.card};padding:0 14px;font-size:14px;color:${V04.ink};font-family:'Noto Sans SC','PingFang SC',system-ui;outline:none;box-sizing:border-box;${extra || ''}`;
}
function v04FieldHtml(label, optional, hint, control, required) {
  return `<div style="margin-bottom:14px;">
    <div style="display:flex;align-items:baseline;gap:8px;margin-bottom:7px;">
      <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:13.5px;font-weight:700;color:${V04.ink};">${label}${required ? `<span style="color:#c0532f;margin-left:3px;">*</span>` : ''}</div>
      ${optional ? `<div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1px;color:${V04.mutedSoft};">选填</div>` : ''}
      ${required ? `<div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1px;color:#c0532f;">必填</div>` : ''}
    </div>
    ${control}
    ${hint ? `<div style="font-size:11px;color:${V04.mutedSoft};margin-top:6px;line-height:1.6;">${hint}</div>` : ''}
  </div>`;
}
function v04ModePicker(p, who) {
  return `<div style="display:flex;gap:7px;">` + V04_MODES.map(m => {
    const on = p.mode === m.id;
    return `<button type="button" data-v04mode="${m.id}" data-v04who="${who}" style="flex:1;padding:9px 4px;border-radius:10px;cursor:pointer;border:1.5px solid ${on ? V04.primary : V04.divider};background:${on ? 'rgba(237,194,51,0.18)' : V04.card};font-family:'Noto Sans SC','PingFang SC',system-ui;"><div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:13px;font-weight:700;color:${on ? V04.primary : V04.ink};pointer-events:none;">${m.k}</div></button>`;
  }).join('') + `</div>`;
}
function v04ItemBlock(p, who) {
  if (p.mode === 'watch') {
    const introCtrl = `<textarea data-v04field="selfIntro" data-v04who="${who}" placeholder="最近刚结束一段关系，想来听听别人怎么告别。" style="${v04InputStyle('height:72px;padding:11px 14px;line-height:1.6;resize:none;')}">${escapeHtml(p.selfIntro || '')}</textarea>`;
    return `<div style="margin-top:4px;">
      ${v04FieldHtml('一句话自我介绍', false, '简单介绍一下自己，或说说为什么想来。一两句就好。', introCtrl, true)}
    </div>`;
  }
  const story = p.mode === 'story';
  const nameLabel = story ? '故事的主角' : '拍品名称';
  const namePh = story ? '一封信 / 一张票根 / 一个人……' : '考研笔记 / 旧吉他 / 前任送的杯子……';
  const nameCtrl = `<input data-v04field="itemName" data-v04who="${who}" value="${escapeHtml(p.itemName)}" placeholder="${namePh}" style="${v04InputStyle()}" />`;
  const descLabel = story ? '故事介绍' : '物品简介';
  const descHint = story ? '这是一段怎样的故事？你想告别的是什么？' : '它是什么？和你之间有过什么故事？三两句就好。';
  const descPh = story ? '那段日子我一直没能好好告别，想在这里讲出来。' : '陪我熬过整个考研那年，现在它该去陪下一个人了。';
  const descCtrl = `<textarea data-v04field="itemDesc" data-v04who="${who}" placeholder="${descPh}" style="${v04InputStyle('height:80px;padding:11px 14px;line-height:1.6;resize:none;')}">${escapeHtml(p.itemDesc)}</textarea>`;
  const anonOn = !!p.anon;
  const anonBtn = `<button type="button" data-v04anon="${who}" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:10px 12px;border-radius:11px;cursor:pointer;margin-bottom:2px;background:${anonOn ? '#eef4e8' : V04.bg};border:1px solid ${anonOn ? V04.primary : V04.divider};font-family:'Noto Sans SC','PingFang SC',system-ui;">
    <span style="width:18px;height:18px;border-radius:5px;flex-shrink:0;border:2px solid ${anonOn ? V04.primary : V04.mutedSoft};background:${anonOn ? V04.primary : 'transparent'};display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:800;line-height:1;pointer-events:none;">${anonOn ? '✓' : ''}</span>
    <span style="font-size:12.5px;color:${V04.text};line-height:1.5;pointer-events:none;">希望<b style="color:${V04.ink};">匿名</b>：不上台，交给主理人代你讲出来</span>
  </button>`;
  return `<div style="margin-top:4px;">
    ${v04FieldHtml(nameLabel, story, '', nameCtrl, !story)}
    ${v04FieldHtml(descLabel, false, descHint, descCtrl, true)}
    ${anonBtn}
  </div>`;
}

function renderV04Form() {
  const root = el('v04-form');
  if (!root) return;
  const t = V04;
  const people = [v04Me, ...v04Friends];
  const total = people.length;
  const fee = total * 88;
  const wantsCount = people.filter(p => p.mode !== 'watch').length;

  const meFields = `
    ${v04FieldHtml('怎么称呼你', false, '', `<input data-v04field="name" data-v04who="me" value="${escapeHtml(v04Me.name)}" placeholder="昵称 / 名字" style="${v04InputStyle()}" />`)}
    ${v04FieldHtml('联系方式', false, '用于报名确认与当晚通知', `<input data-v04field="contact" data-v04who="me" value="${escapeHtml(v04Me.contact)}" placeholder="微信号 / 手机号" style="${v04InputStyle()}" />`)}
    ${v04FieldHtml('你的参与方式', false, '', v04ModePicker(v04Me, 'me'))}
    ${v04ItemBlock(v04Me, 'me')}
  `;

  const friendCards = v04Friends.map((f, i) => `
    <div style="position:relative;border-radius:16px;padding:16px 16px 6px;background:${t.card};border:1px solid ${t.divider};box-shadow:0 4px 14px rgba(120,95,40,0.07);margin-bottom:12px;animation:v04slidein .26s cubic-bezier(.22,1,.36,1);">
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:14px;">
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;width:26px;height:26px;border-radius:13px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:${t.tagBg};color:${t.tagInk};font-size:13px;font-weight:800;border:0.5px solid ${t.tagBorder};">${i + 2}</div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:14.5px;font-weight:800;color:${t.ink};flex:1;">同行的朋友 · 第 ${i + 2} 位</div>
        <button type="button" data-v04remove="${i}" aria-label="移除" style="width:28px;height:28px;border-radius:14px;border:1px solid ${t.divider};background:${t.bg};color:${t.mutedSoft};font-size:16px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;">×</button>
      </div>
      ${v04FieldHtml('TA 怎么称呼', false, '', `<input data-v04field="name" data-v04who="${i}" value="${escapeHtml(f.name)}" placeholder="朋友的昵称 / 名字" style="${v04InputStyle()}" />`)}
      ${v04FieldHtml('TA 的联系方式', false, '', `<input data-v04field="contact" data-v04who="${i}" value="${escapeHtml(f.contact)}" placeholder="微信号 / 手机号" style="${v04InputStyle()}" />`)}
      ${v04FieldHtml('TA 的参与方式', false, '', v04ModePicker(f, String(i)))}
      ${v04ItemBlock(f, String(i))}
    </div>
  `).join('');

  root.innerHTML = `<div style="background:${t.bg};min-height:100%;position:relative;color:${t.ink};">
    <div style="position:relative;overflow:hidden;background:linear-gradient(180deg, #4f7d33 0%, #5f9140 100%);padding-top:calc(env(safe-area-inset-top) + 14px);padding-bottom:24px;">
      ${v04Paper()}
      <a href="#/landing" style="position:absolute;left:14px;top:calc(env(safe-area-inset-top) + 14px);z-index:5;color:rgba(255,253,244,0.92);text-decoration:none;font-size:14px;">‹ 返回</a>
      <div style="position:relative;min-height:32px;display:flex;align-items:center;justify-content:center;padding:0 16px;gap:10px;">
        <img src="assets/logo.png" alt="DCT" style="width:32px;height:32px;border-radius:16px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.2);" />
        <div style="font-size:15px;font-weight:600;color:#fffdf4;letter-spacing:0.5px;">第四期 · 报名</div>
      </div>
      <div style="position:relative;padding:12px 24px 0;">
        <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:2px;color:rgba(255,253,244,0.78);margin-bottom:6px;">SIGN UP · VOL.04 · ${V04_DATA.date}</div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:25px;font-weight:900;color:#fffdf4;letter-spacing:1px;line-height:1.25;">报名「毕业」拍卖会</div>
        <div style="font-size:13px;color:rgba(255,253,244,0.85);margin-top:8px;line-height:1.7;">带物、带故事、只来围观都可以。结伴来也行。</div>
      </div>
    </div>

    <div style="padding:22px 22px 0;">
      <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:3px;color:${t.muted};margin-bottom:14px;">YOUR INFO · 你的信息</div>
      ${meFields}
    </div>

    <div style="padding:14px 22px 0;">
      <div style="height:0.5px;background:${t.divider};margin:4px 0 16px;"></div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:3px;color:${t.muted};">WITH FRIENDS · 同行的朋友</div>
        ${v04Friends.length > 0 ? `<span style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;color:${t.primary};background:${t.tagBg};padding:2px 7px;border-radius:8px;">${v04Friends.length} 位</span>` : ''}
      </div>
      <div style="font-size:11.5px;color:${t.mutedSoft};line-height:1.65;margin-bottom:14px;">结伴来的朋友，每位单独登记称呼和联系方式——TA 也可以自己带东西来拍、来讲。</div>
      <div>${friendCards}</div>
      <button type="button" id="v04-add" ${v04Friends.length >= 5 ? 'disabled' : ''} style="margin-top:12px;width:100%;height:48px;border-radius:14px;cursor:${v04Friends.length >= 5 ? 'default' : 'pointer'};border:1.5px dashed ${v04Friends.length >= 5 ? t.divider : t.primary};background:transparent;color:${v04Friends.length >= 5 ? t.mutedSoft : t.primary};font-size:14px;font-weight:700;font-family:'Noto Sans SC','PingFang SC',system-ui;display:flex;align-items:center;justify-content:center;gap:8px;">${v04Friends.length >= 5 ? '最多 6 人一组' : '<span style="font-size:19px;line-height:1;">＋</span> 添加一位同行的朋友'}</button>
      <div style="margin-top:14px;display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:12px;background:rgba(79,125,51,0.08);border:0.5px solid ${t.divider};">
        <div style="padding-top:2px;">${v04Bullet(10, t.primary)}</div>
        <div style="font-size:12px;color:${t.textSoft};line-height:1.75;">带物来拍 / 只讲故事的朋友，<b style="color:${t.ink};">拍品与介绍请填写完整</b>，方便我们提前筛选。填完后仍可<span style="color:${t.primary};font-weight:600;">登录网页补充或修改</span>——临时改主意也来得及。</div>
      </div>
    </div>

    <div style="padding:20px 18px calc(40px + env(safe-area-inset-bottom));">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:14px;margin-bottom:14px;background:${t.card};border:1px solid ${t.divider};">
        <div>
          <div style="font-family:'JetBrains Mono','SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1.5px;color:${t.muted};">共 ${total} 位报名 · ${wantsCount} 位想带东西</div>
          <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:18px;font-weight:800;color:${t.ink};margin-top:2px;">合计 ¥${fee}<span style="font-size:11px;font-weight:400;color:${t.muted};margin-left:6px;">含甜品 + 饮品</span></div>
        </div>
        <div style="font-family:'Noto Serif SC','Songti SC','STSong','PingFang SC',serif;font-size:13px;color:${t.primary};font-weight:700;">88 / 位</div>
      </div>
      <button type="button" id="v04-submit" style="width:100%;height:54px;border-radius:27px;border:none;background:linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%);color:#fff;font-size:16px;font-weight:700;letter-spacing:3px;font-family:'Noto Sans SC','PingFang SC',system-ui;box-shadow:0 8px 22px ${t.ctaShadow};display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;">${v04Bullet(12, t.accentHi)} 提交报名（${total} 位）${v04Bullet(12, t.accentHi)}</button>
      <div style="margin-top:10px;text-align:center;font-size:11.5px;color:${t.mutedSoft};line-height:1.6;">名额有限，先到先得 · 我们会在<span style="color:${t.primary};font-weight:600;">活动开始前 2 天统一回复报名情况</span></div>
    </div>
  </div>`;
}

let v04FormWired = false;
function v04WireForm() {
  const root = el('v04-form');
  if (!root || v04FormWired) return;
  v04FormWired = true;
  root.addEventListener('input', (e) => {
    const tgt = e.target;
    const field = tgt && tgt.getAttribute && tgt.getAttribute('data-v04field');
    if (!field) return;
    const who = tgt.getAttribute('data-v04who');
    const obj = who === 'me' ? v04Me : v04Friends[Number(who)];
    if (obj) obj[field] = tgt.value;
  });
  root.addEventListener('click', (e) => {
    const tgt = e.target;
    if (!tgt || !tgt.closest) return;
    const modeBtn = tgt.closest('[data-v04mode]');
    if (modeBtn) {
      const who = modeBtn.getAttribute('data-v04who');
      const obj = who === 'me' ? v04Me : v04Friends[Number(who)];
      if (obj) { obj.mode = modeBtn.getAttribute('data-v04mode'); renderV04Form(); }
      return;
    }
    const anonBtn = tgt.closest('[data-v04anon]');
    if (anonBtn) {
      const who = anonBtn.getAttribute('data-v04anon');
      const obj = who === 'me' ? v04Me : v04Friends[Number(who)];
      if (obj) { obj.anon = !obj.anon; renderV04Form(); }
      return;
    }
    if (tgt.closest('#v04-add')) {
      if (v04Friends.length < 5) v04Friends.push(v04Blank());
      renderV04Form();
      return;
    }
    const rm = tgt.closest('[data-v04remove]');
    if (rm) { v04Friends.splice(Number(rm.getAttribute('data-v04remove')), 1); renderV04Form(); return; }
    if (tgt.closest('#v04-submit')) { e.preventDefault(); v04Submit(); return; }
  });
}

async function v04Submit() {
  const people = [v04Me, ...v04Friends];
  for (let i = 0; i < people.length; i++) {
    const p = people[i];
    const who = i === 0 ? '你' : `同行的朋友 · 第 ${i + 1} 位`;
    if (!p.name.trim())    { showToast(`请填写「${who}」的称呼`); return; }
    if (!p.contact.trim()) { showToast(`请填写「${who}」的联系方式`); return; }
    if (p.mode === 'item') {
      if (!p.itemName.trim()) { showToast(`请填写「${who}」的拍品名称`); return; }
      if (!p.itemDesc.trim()) { showToast(`请填写「${who}」的物品简介`); return; }
    } else if (p.mode === 'story') {
      if (!p.itemDesc.trim()) { showToast(`请填写「${who}」的故事介绍`); return; }
    } else if (p.mode === 'watch') {
      if (!(p.selfIntro || '').trim()) { showToast(`请填写「${who}」的一句话自我介绍`); return; }
    }
  }
  const btn = el('v04-submit');
  if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; btn.textContent = '提交中…'; }
  try {
    const payload = {
      issueId: 'vol04',
      name:    v04Me.name.trim(),
      contact: v04Me.contact.trim(),
      wechat:  v04Me.contact.trim(),
      mode:    v04Me.mode,
      itemName: v04Me.mode === 'watch' ? '' : v04Me.itemName.trim(),
      itemDesc: v04Me.mode === 'watch' ? '' : v04Me.itemDesc.trim(),
      selfIntro: v04Me.mode === 'watch' ? (v04Me.selfIntro || '').trim() : '',
      anon: v04Me.mode === 'watch' ? false : !!v04Me.anon,
      companions: v04Friends.map(f => ({
        name: f.name.trim(), contact: f.contact.trim(), mode: f.mode,
        itemName: f.mode === 'watch' ? '' : f.itemName.trim(),
        itemDesc: f.mode === 'watch' ? '' : f.itemDesc.trim(),
        selfIntro: f.mode === 'watch' ? (f.selfIntro || '').trim() : '',
        anon: f.mode === 'watch' ? false : !!f.anon
      })),
      totalCount: people.length,
      fee: people.length * 88
    };
    const app = await ensureAuth();
    const res = await app.callFunction({ name: 'submitSignup', data: payload });
    const r = (res && res.result) || {};
    if (r.ok) {
      location.hash = '#/success';
    } else {
      showToast(r.msg || '提交失败，请稍后再试');
      renderV04Form();
    }
  } catch (e) {
    console.error(e);
    showToast((e && e.message) || '网络异常，请重试');
    renderV04Form();
  }
}

// ===== CloudBase =====
let cloudApp = null;
let authReady = null;

async function waitForSDK(timeoutMs = 8000) {
  if (typeof cloudbase !== 'undefined') return;
  const start = Date.now();
  while (typeof cloudbase === 'undefined') {
    if (Date.now() - start > timeoutMs) {
      throw new Error('云端 SDK 加载失败，请检查网络后刷新重试');
    }
    await new Promise(r => setTimeout(r, 150));
  }
}

function initCloud() {
  if (cloudApp) return cloudApp;
  const env = (window.__DCT_CONFIG__ && window.__DCT_CONFIG__.env) || '';
  if (!env) throw new Error('CloudBase env not configured');
  if (typeof cloudbase === 'undefined') throw new Error('云端 SDK 加载失败，请检查网络后刷新重试');
  cloudApp = cloudbase.init({ env });
  return cloudApp;
}

async function ensureAuth() {
  if (authReady) return authReady;
  authReady = (async () => {
    await waitForSDK();
    const app = initCloud();
    const auth = app.auth({ persistence: 'local' });
    const state = await auth.getLoginState();
    if (!state) {
      try {
        await auth.signInAnonymously();
      } catch (e) {
        throw new Error('匿名登录未开启：请在云开发控制台 → 登录授权 → 匿名登录 开启');
      }
    }
    return app;
  })();
  return authReady;
}

// ===== Wire up =====
document.addEventListener('DOMContentLoaded', () => {
  populateBackgrounds();
  renderFlow();
  renderRules();
  renderChips();
  renderConstellation();
  renderTimeline();

  // 第四期：报名表事件委托（只绑一次）+ 着陆页/报名表首屏渲染
  v04WireForm();
  renderV04Landing();
  renderV04Form();

  routeFromHash();
  window.addEventListener('hashchange', routeFromHash);

  // About 页视频 replay 按钮
  const replayBtn = el('about-video-replay');
  if (replayBtn) replayBtn.addEventListener('click', () => {
    const v = el('about-video');
    if (!v) return;
    v.currentTime = 0;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  });

  // 预热匿名登录
  ensureAuth().catch(() => {});
});
