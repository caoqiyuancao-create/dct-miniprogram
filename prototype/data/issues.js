// data/issues.js — 期次数据中心
// 换期只改这一个文件：新增一项 + 把 current 指过去即可。

window.DCT_DATA = {
  // 当前正在报名/进行的期号
  current: 'vol04',

  // DCT 整体信息（跨期）
  brand: {
    name: 'DCT',
    fullName: 'Doctors\' Crazy Thinking · Dog, Chef & Therapist',
    slogan: '认真地胡思乱想',
    tagline: '——用科学的态度，聊天马行空的奇思妙想',
    // 主页轮播的 slogan 集
    slogans: [
      '在学术里保持严谨，在生活中追求热爱',
      '认真地胡思乱想',
      '客厅里的家庭学术沙龙',
      '一块精神自留地',
      '用科学的态度，聊天马行空的奇思妙想',
    ],
    // 主页公告条（最近活动快讯）
    announcements: [
      { type: 'info', text: '第四期 ·「毕业」拍卖会 已圆满结束 · 回顾已上线', date: '2026.06.27' },
      { type: 'info', text: '下一期主题酝酿中 · 欢迎在主页留言推荐话题', date: '' },
    ],
  },

  // 所有期次
  issues: [
    {
      id: 'vol04',
      number: 4,
      status: 'finished',   // 2026.06.27 已办完 → 自动进入「往期回顾」
      special: '暑期特辑',
      kicker: 'DCT 暑期特辑',
      title: '「毕业」拍卖会',
      titleQuote: '毕业',           // 标题里被引号包住的词
      themeLine: '人各奔前路，物各有归途。',
      subtitle: '讲出来，拍卖掉，送它去往下一段旅程。',
      themeSub: '你启你的程，它行它的路。',
      // 主题引子（海报顶段）
      intro: '毕业不一定只发生在学校。\n离开一段关系，放下一个爱好，退坑一个执念，结束一段自我消耗的时期——也都算某种「毕业」。',
      date: '2026.06.27',
      dateText: '2026 年 6 月 27 日（周六）',
      timeDetail: '19:00 开始 · 21:30 结束',
      location: '武侯区棕南正街「陌生的朋友」咖啡厅',
      locationNote: '与「陌生的朋友」共办的公共场',
      price: '88 元 / 位',
      priceNote: '含一份甜品 + 一杯饮品 · 可打包带走',
      poster: 'assets/poster-vol04.png',
      // 没有单一主讲人，本期由曹叔担任拍卖官
      auctioneer: {
        name: '曹叔（曹良玲)',
        role: '本场拍卖官',
        sub: '心理治疗师 · DCT 主创',
        // 搞怪拍卖官海报卡
        posterRole: '限定拍卖官',
        posterName: '曹叔',
        alias: '第 13 个人格 · 曹良玲',
        photo: 'assets/auctioneer-vol04.png',
        cutout: 'assets/auctioneer-cutout-v3.png',
        plates: ['114', '007', '520'],
        line: '在旧物、旧爱、旧梦，和旧版本的你之间——他不急着安慰，只负责让故事被好好讲完。温柔，但不一定温和。',
      },
      // 带什么来（重点是「故事」，不一定是「不想要」）
      bringTitle: '带一件，装着故事的旧物',
      bringLead: '它不一定是你不想要的东西，',
      bringLead2: '也可以只是一段有意义的故事——你想把它讲出来，传给下一个人。',
      bringExamples: [
        { k: '考研遗物',       d: '一整箱笔记、错题，和那年没睡够的觉' },
        { k: '宿舍好物',       d: '陪你熬过四年的杯子、台灯、小家电' },
        { k: '前任周边',       d: '那些还没来得及处理掉的「我们」' },
        { k: '副本掉落的装备', d: '某段人生里，掉落在你背包里的东西' },
      ],
      // 重要：可以只带故事来（来自策划补充）
      storyTitle: '不想上台？也有别的方式',
      storyBody: [
        '如果希望匠名，可以把故事交给主理人代为讲述；',
        '当然也可以什么都不拍卖，',
        '只来围观、听故事。',
      ],
      storyNote: '想拍什么、想讲什么，报名时再说也不迟。本场拍卖不保证回血，但也许能帮你完成一次精神断舍离。',
      // 成交证明预告
      cert: {
        kicker: '拍下之后',
        title: '你会拿到一张「成交证明」',
        lines: ['此物已完成转交。', '此故事已被听见。', '此阶段，准许毕业。'],
        keepInTouch: '留个联系方式——往后这件旧物有了新故事，还能说给彼此听。',
        img: 'assets/cert-vol04.png',
      },
      // 刻舟求剑 · 典故（隐喻与纵深）
      parable: {
        from: '《吕氏春秋》· 刻舟求剑',
        title: '船在走，他却刻舟求剑。',
        body: '楚人渡江，剑坠于水。他在船舷刻下记号：「剑是从这儿掉下去的。」船靠了岸，他循着刻痕下水去找——可船早已驶远，剑还在原地。',
        punch: '我们也常守着旧物上那道刻痕。这一次，把剑留在它落下的地方，让船，载你继续向前。',
      },
      // 当晚流程
      steps: [
        { n: '01', k: '讲述',     d: '上台，讲讲它和你之间那段故事' },
        { n: '02', k: '竞拍',     d: '举牌出价，或为故事投票' },
        { n: '03', k: '落槌',     d: '一锤定音，正式告别' },
        { n: '04', k: '成交证明', d: '签下名字，准许这一阶段毕业' },
      ],
      // 拍卖规则（物品竞拍 / 故事竞拍）
      rules: {
        kicker: 'THE RULES · 拍卖规则',
        title: '两种竞拍，两种告别',
        intro: '本场拍卖分为「物品竞拍」和「故事竞拍」两部分。',
        items: [
          {
            k: '物品竞拍',
            tag: '举牌 +5 元',
            d: '主讲人展示一件拍品、讲述背后的故事，自定起拍价；由观众举牌竞拍，每举一次牌 +5 元，价高者接走。',
          },
          {
            k: '故事竞拍',
            tag: '共鸣投票',
            d: '主讲人讲一段想「告别」的故事，由观众投票——只要你被触动、愿意接住这段故事或情绪，就可以投。场上三分钟互动，互动次数也计入票数。',
          },
        ],
        prize: '最终票数最高的讲者，获得 DCT 精美礼品一份。',
      },
      // 当晚时间表（简写版 · 放入报名系统）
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
          { t: '21:30', d: '散场 · 各自上路' },
        ],
      },
      // 点睛扎心句（贯穿全页）
      hearts: ['过去的你，辛苦了。', '那段故事，谢谢你来过。', '放下过去，轻装上阵。'],
      // 本期菜单（沿用第三期 · 陌生的朋友）
      menu: [
        { name: '柠檬轻乳酪蛋糕',  tag: '甜品' },
        { name: '红茶轻乳酪蛋糕',    tag: '甜品' },
        { name: '椰柠冰茶',          tag: '饮品 · 自选' },
        { name: '黑芝麻脆脆拿铁',    tag: '饮品 · 自选' },
        { name: '粉雾岛屿饮品',      tag: '饮品 · 自选' },
        { name: '好喝的抹茶芭乐椰',  tag: '饮品 · 自选' },
      ],
      menuFootnote: '更多饮品可访问大众点评搜索「陌生的朋友」',
      summary: '第四期 DCT 是关于毕业、告别、断舍离的特辑。大家带着自己的物品、故事、玩笑和遗憾来到「陌生的朋友」，过往凝结的时间，重新开始流动。',
      photos: [
        'assets/vol04-group.jpg',
        'assets/vol04-speakers.jpg',
        'assets/vol04-guitar.jpg',
        'assets/vol04-venue.jpg',
        'assets/vol04-moments.jpg',
      ],
      // ───────── 第四期往期回顾（专属版式 · 毕业拍卖会 · 绿×牛皮纸）─────────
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
          body: '大家带着自己的物品、故事、玩笑和遗憾来到这里——有的想拍卖掉，有的只想讲出来。落槌一响，过往凝结的时间，重新开始流动。',
        },
        // 当晚的告别 · 拍品名录
        lots: {
          kicker: '§ 01 · 当晚的告别 · 拍品名录',
          title: '每一件拍品背后，都是一段告别。',
          items: [
            { no: 'LOT 01', body: '有人分享没有选到真正热爱的专业的遗憾，却仍然用曲线救国的方式，靠近自己想要的生活。', hl: '曲线救国' },
            { no: 'LOT 02', body: '有人带着每一刻都仿佛无法承受的症状，却也在每一刻当中，不断追寻。', hl: '不断追寻' },
            { no: 'LOT 03', body: '包包大人的拍品告诉我们：男人大概都是靠不住的，但幸好——故事还可以靠得住。', hl: '故事还可以靠得住' },
            { no: 'LOT 04', body: '才华横溢的音乐人带来最新创作的《再见》，用音乐诉说时间的意义。', hl: '《再见》' },
          ],
          tail: '还有更多告别，落槌在了当晚。',
        },
        speakersImg: 'assets/vol04-speakers.jpg',
        speakersCaption: '讲述 · 举牌 · 落槌——告别被好好讲完',
        // 《再见》现场
        music: {
          kicker: 'LIVE ·《再见》',
          title: '用音乐，诉说时间的意义。',
          img: 'assets/vol04-guitar.jpg',
          caption: '当晚的现场音乐 · 原创新歌《再见》首唱',
        },
        // 刻舟求剑 · 新解
        parable: {
          kicker: '§ 02 · 刻舟求剑 · 新解',
          lead: '我们重新赋予「刻舟求剑」新的意义——',
          quote: '告别从来不是想象中\n那种干净利落的转身，\n也没有奇迹般的新生。',
          body: '告别发生在每一天重复的循环里，发生在相似日子之间细小的差异里。',
        },
        // 接受与接纳
        accept: {
          kicker: '§ 03 · 我们学到的',
          lines: ['我们接受缺失，', '接受有限的自我，', '接受无限的时间；'],
          hl: '也学习接纳真实的他人，接纳不断的开始。',
        },
        venueImg: 'assets/vol04-venue.jpg',
        venueCaption: '陌生的朋友 · 满座的夜晚',
        // 现场留痕
        gallery: {
          kicker: '现场留痕',
          items: [
            { img: 'assets/vol04-hosts.jpg', cap: '主创与讲者 · 成交证明与拍品交接' },
            { img: 'assets/vol04-moments.jpg', cap: '狗狗、鲜花与一管骰子 · 夜里的小注脚' },
          ],
        },
        // 收尾
        closing: {
          stamp: { en: 'GRADUATED', zh: '准许毕业', meta: 'VOL.04 · 2026.06.27' },
          lead: ['感谢大家的到来与在场，', '让 DCT 又拥有了一个', '幸福而深刻的夜晚。'],
          mission: ['你启你的程，', '它行它的路。'],
          invite: '认真地胡思乱想，欢迎来 DCT 坐坐～',
          signature: 'DCT · 第四期 · 毕业特辑 ·「毕业」拍卖会',
        },
      },
    },
    {
      id: 'vol03',
      number: 3,
      status: 'finished',
      title: '医美热时代的冷思考',
      subtitle: '当“变得更美”成为一种时代命题，它究竟意味着什么？',
      fullTitle: '医美热时代的冷思考',
      subtitle2: '“变得更好”，究竟是谁的命题？',
      date: '2026.05.23',
      dateText: '2026 年 5 月 23 日（周六）',
      timeDetail: '19:00 入场 · 21:30 结束',
      location: '武侯区棕南正街 "陌生的朋友" 咖啡厅',
      locationNote: '本期搬出客厅 · 与「陌生的朋友」共办的公共场 ',
      price: '88 元 / 位',
      priceNote: '含一份甜品 + 一杯饮品 · 可打包带走',
      speaker: {
        name: '皮里士多德',
        title: '博士',
        org: '华西医院 · 皮肤科',
        bio: '45° 的华西皮肤科博士',
        photo: 'assets/speaker-vol03-halfbody.jpg',
        avatar: 'assets/speaker-vol03-halfbody.jpg',
      },
      poster: 'assets/poster-vol03.jpg',
      // 本期四个分享侧面（最终文案 · 精简版）
      points: [
        { num: '01', title: '医学的界限是什么',     sub: '',
          body: '医美是医学技术，也有作用机制、适应证与风险边界。\n\n它能改变什么？又不能承担什么？' },
        { num: '02', title: '能做，该做？',       sub: '',
          body: '当技术越来越普及，问题不只是“能不能做”。\n\n还有：适不适合做？做到什么程度？' },
        { num: '03', title: '谁在定义更好',           sub: '',
          body: '滤镜、平台、流量与广告，正在塑造我们对“更好看”的想象。\n\n“更美”从来不只是个人选择。' },
        { num: '04', title: '改变之前，先问为什么',  sub: '',
          body: '想变美并不浅薄。\n\n但在改变之前，也许可以先问：我想实现什么样的想象？' },
      ],
      // 海报上的四个抛给讲者的问题（CHG-20260518-05：删除 a 注脚，内容下沉至 OPENING PITCH 正文）
      teaserQuestions: [
        { q: '医美的本质，是“医”，还是“美”？', a: '' },
        { q: '人人都适合医美吗？',             a: '' },
        { q: '医美一定会让人变美吗？',         a: '' },
        { q: '当我们谈论“变美”时，究竟是在追求什么？', a: '' },
      ],
      // 本期菜单（来自 "陌生的朋友" 酒水单）
      menu: [
        { name: '黑松露巴斯克蛋糕',  tag: '甜品' },
        { name: '抹茶巴斯克蛋糕',    tag: '甜品' },
        { name: '椰柠冰茶',          tag: '饮品 · 自选' },
        { name: '黑芝麻脆脆拿铁',    tag: '饮品 · 自选' },
        { name: '粉雾岛屿饮品',      tag: '饮品 · 自选' },
        { name: '好喝的抹茶芭乐椰',  tag: '饮品 · 自选' },
      ],
      menuFootnote: '更多饮品可访问大众点评搜索「陌生的朋友」',
      // ───────── 第三期往期回顾（专属版式 · 冷思考）─────────
      recap: {
        variant: 'vol03-cool',
        heroImg: 'assets/vol03-poster-kraft.png',
        heroBadge: '第三期 · 当日留痕',
        heroTitle: ['当我们谈论', '"变美"时，'],
        heroTitleHl: '我们在谈论什么？',
        heroSub: '一场关于医学、审美、凝视与自我的真诚讨论。',
        venue: {
          kicker: '§ 00 · 搬出客厅',
          title: ['这一期，', '我们搬出了客厅。'],
          body: '从家里的客厅，搬到武侯区棕南正街的「陌生的朋友」咖啡厅——一个属于更多人的公共场。',
          thanks: '特别感谢侯哥（店长）和丹姐（主理店员）的大力支持，提供了完美的场地。',
          img: 'assets/vol03-group.jpg',
          caption: 'DCT 第三期 · 陌生的朋友咖啡厅 · 2026.05.23',
        },
        spk: {
          kicker: 'SPEAKER · 本场主讲',
          name: '皮里士多德',
          role: '华西 · 皮肤科博士',
          img: 'assets/vol03-speaker.jpg',
          lead: '我们几乎从未听到，一位皮肤科医生如此坦诚地，谈论自己是如何理解医美的。',
          body: '相比消费者经验、平台种草，或各种理论视角下的批判，他把我们带回了具体的临床与行业现场。',
        },
        s1: {
          kicker: '§ 01 · 回到现场',
          title: ['医美既是一门', '医学技术，'],
          titleHl: '也是一种现实处境',
          body: '——它与身体、欲望、审美，和我们与自我的关系，紧紧相连。',
        },
        quote1: '医美不是简单地把"不美"当成病。\n真正的难点，是判断：\n哪些痛苦来自疾病，\n哪些来自审美\n哪些来自时代',
        slideImg: 'assets/vol03-slides.jpg',
        s2: {
          kicker: '§ 02 · 凝视是双向的',
          body1: '谈论审美时，我们很容易把自己放在"受害者"的位置——追问审美阴谋、标准美，追问资本与算法如何塑造欲望。',
          body2: '但今晚他也提醒我们：事情并不只是"我们被审美绑架了"这么单向。',
          hl: '我们承受凝视，也参与凝视；我们被观看，也借由外部的目光，重新观看自己。',
          aside: '雪崩的时候，每一片雪花其实都爽的批爆～🐂🍺',
        },
        s3: {
          kicker: '§ 03 · 第三者的目光',
          body: '于是我们不得不讨论：在"我"与"我"的关系之间，第三者的目光如何进入？我又如何允许它，拥有定义我的权力？',
          hl: '我们追求的并不只是美，而是"美"所被定义的那层隐喻。',
        },
        poem: {
          title: '《这不是你的职责》',
          orig: 'Non è il tuo lavoro',
          lines: ['如果你不愿意漂亮，', '就不必漂亮。'],
          tail: '这不是你的职责。',
        },
        s4: {
          kicker: '§ 04 · 渐行渐远',
          body: '当缺失、焦虑和渴望，被包装成可以由科学、医学和金钱解决的问题时，我们也可能，与最初的那个自己渐行渐远。',
          note: '这不是只属于医美的问题，而是人一生都要面对的课题。我们不想、也无法给出标准答案——因为那样，又会落入另一种阴谋。',
        },
        quote2: '或许，最好的医美，不是把\n所有人变成同一种脸。\n而是帮助一个人，\n在安全、清醒、有边界的前提下，\n更自在地成为自己。',
        people: {
          kicker: '§ 05 · 现场的人',
          title: '最珍贵的，是大家愿意把感受说出来。',
          body: '有人分享自己的矛盾，有人分享自己的不安，有人分享在"变美"和"接受自己"之间的摇摆，也有人分享，自己如何在他人的目光里，重新理解身体、面孔和自我。',
          hl: '真实的经验、真实的困惑、真实的表达，构成了这场讨论最有价值的部分。',
          imgs: ['assets/vol03-faces1.jpg', 'assets/vol03-faces2.jpg', 'assets/vol03-faces3.jpg'],
        },
        gallery: {
          kicker: '现场留痕',
          items: [
            { img: 'assets/vol03-dessert.jpg', cap: 'Gia 主厨手作甜品 · 抹茶 / 黑松露巴斯克' },
            { img: 'assets/vol03-gift.jpg', cap: '一只手绘瓷盘，送给主讲 · 皮里士多德' },
          ],
        },
        closing: {
          lead: ['我们相信，大家会带着今晚', '被语言化的经验、矛盾与疑惑，', '回到各自的生活与身体里，', '慢慢长出自己的答案。'],
          mission: ['DCT 想做的，正是', '让问题被看见，', '让感受被听见，', '也让我们一起，认真地胡思乱想。'],
          invite: '欢迎来 DCT 坐坐～',
          signature: 'DCT · 第三期 · 医美热时代的冷思考',
        },
      },
    },
    {
      id: 'vol02',
      number: 2,
      status: 'finished',
      title: '六星之路',
      subtitle: '我的目标管理与坚持哲学',
      fullTitle: '六星之路：我的目标管理与坚持哲学',
      subtitle2: '写给学术追梦人的漫谈',
      date: '2026.04.25',
      dateText: '2026 年 4 月 25 日（周六）',
      timeDetail: '18:40 入场 · 19:00 开始',
      location: '武侯区 玉林 DCT 客厅',
      locationNote: '报名通过后微信通知具体地址',
      price: '88 元 / 位',
      priceNote: '含一份甜品 + 一杯酒 · 可打包带走',
      speaker: {
        name: '高晓蓉',
        title: '教授',
        org: '西南交通大学光电工程研究所',
        bio: '马拉松六星跑者 "Six Star Finisher"',
        photo: 'assets/gao-portrait.jpg',
        avatar: 'assets/gao-avatar-poster.png',
      },
      poster: 'assets/poster.png',
      // 三个分享侧面
      points: [
        { num: '01', title: '人生不是单一赛道', sub: '多重身份的平衡与深耕',
          body: '学者的严谨、管理者的务实、公益者的温度、跑者的坚韧——如何在其中探索更完整的自我。' },
        { num: '02', title: '用脚步丈量世界', sub: '坚持的力量',
          body: '从日复一日的训练，到走上世界马拉松大满贯「六星跑者」之路——10000 公里，究竟意味着什么？' },
        { num: '03', title: '笃定前行', sub: '目标与生活的无限可能',
          body: '关于个人年度目标管理，如何让期待落地、让计划发生——她的实践哲学。' },
      ],
      menu: [
        { name: '桑葚巴斯克',        tag: '攀枝花桑葚季' },
        { name: '桑葚酸奶杯',        tag: '攀枝花桑葚季' },
        { name: '红酒 · 有醇 / 无醇', tag: '自选' },
      ],
      summary: '第二期我们请到了西南交大光电工程研究所的高晓蓉教授——一位马拉松「六星跑者」。她讲马拉松、读书会、英语单词打卡、博物馆公益讲解——一件一件都很认真，把每一件放进了无数个普通的一天。',
      photos: [
        'assets/vol02-speaker.jpg',
        'assets/vol02-cake-candle.jpg',
        'assets/vol02-audience.jpg',
        'assets/vol02-bowl.jpg',
        'assets/vol02-cake-slice.jpg',
      ],
      // 用于 review-detail · 烛光与赛道 B 版的结构化字段
      recap: {
        variant: 'candle-track',  // 调度提示：走 Vol02CandleDetail
        topic: '六星之路 · 我的目标管理与坚持哲学',
        attendees: '客厅 · 12 人',
        // 图片
        heroImg:     'assets/poster.png',
        candleImg:   'assets/vol02-cake-candle.jpg',
        speakerImg:  'assets/vol02-speaker.jpg',
        audienceImg: 'assets/vol02-audience.jpg',
        bowlImg:     'assets/vol02-bowl.jpg',
        cakeSliceImg:'assets/vol02-cake-slice.jpg',
        // Hero overlay
        heroBadge: 'SIX · STAR · FINISHER',
        heroTitle: ['白天她在跑道上，', '夜晚她在客厅里。'],
        heroSub: '一场关于理想、现实、坚持、疲惫、热爱与放弃的真诚对谈。',
        // § 1
        sixCities: ['东京', '波士顿', '伦敦', '柏林', '芝加哥', '纽约'],
        stats: [
          { num: '10,000', unit: '公里', label: '累计跑步里程' },
          { num: '1,314',  unit: '次',   label: '记录里的跑步次数' },
        ],
        section1Outro: ['那晚真正打动我们的，不是这六颗星——', '而是她把这六颗星，变成生活的一部分的方式。'],
        // § 2 candle chapter divider
        candleChapter: {
          marker: '§ 02 · 然而那天晚上',
          lines: ['她坐进我们小小的客厅，', '和我们聊起'],
          hl: '"如何安放自己"',
        },
        // Lead
        leadCap: '那',
        leadBody: '天晚上的客厅里，桌上是烛灯、橙玫瑰、莓果蛋糕；投影上是高老师跑过的六座城市。她讲马拉松，讲读书会，讲英语单词打卡，讲博物馆公益讲解——一件一件，都很认真。',
        leadHighlight: '六座城市',
        // Hook
        hook: {
          kicker: '那晚的核心提问',
          q1: '一个跑完',
          q1Hl: '六大满贯',
          q1Tail: '的人，',
          q2: '为什么坐进我们小小的客厅，',
          q3: '聊起',
          q3Hl: '"如何安放自己"',
          q3Tail: '？',
        },
        // § 3 threads
        threadsKicker: '§ 03 · 我们顺着她，慢慢拆开了几条线索',
        threads: [
          '"六星"不是终点，而是一段日常生活的副产物',
          '怎样开始一件事，怎样重复，怎样在做了很多遍之后仍然重新看见它',
          '在不喜欢、甚至厌倦的时候，继续感受事情本身的细节',
          '我们缺的不是想象，是在想象成为现实之前，忍受焦虑的能力',
        ],
        sideCaption: '↑ 莓果碗 + Lotus · 蓝莓黑莓樱桃慕斯 · 那晚的所有甜，都是夜里的颜色',
        // § 4 big quote q2
        bigQuote: '所谓"六星"，是六座城市、六条赛道、六次出发。\n但真正打动我们的，是她怎样把一件事，一点点做成生活的一部分。',
        // § 5 habits
        habitsKicker: '§ 04 · 那些"放进日常"的事',
        habitsTitle: '她"坚持"的，远不止跑步',
        habitsSub: '—— 单独拿出来每一件都不轻，她把它们放进了很多个普通的一天',
        habits: [
          { k: '跑步',          d: '日复一日，跑到 10,000 公里 · 第 1,314 次' },
          { k: '读书会',        d: '带领、组织、出席，不缺席' },
          { k: '英语单词打卡',  d: '每天一打卡，多年未断' },
          { k: '国际会议追踪',  d: '把全球研究节奏装进作息' },
          { k: '博物馆公益讲解',d: '把所学，反复讲给陌生人' },
          { k: '公益',          d: '建图书馆 · 资助学生 · 长期投入' },
        ],
        // § 6 emotional peak
        peakKicker: '§ 05 · 她带来的',
        peakMeta: ['FIELD · 04.25 · 21:08', '讲到第 1,314 次跑步时'],
        peakQuote: ['她带来的不是标准答案。', '而是一份非常具体、非常诚实的——'],
        peakHl: '生命材料',
        peakBody: '她身上有一种动人的生命力——那不是被包装出来的"励志感"，而是一种长期生活之后，仍然保有的敏锐、热情和安静。',
        // § 7 12 majors
        majorsKicker: '§ 06 · 一个不大的客厅',
        majorsTitleLead: '坐下了',
        majorsTitleHl: '12 个不同专业',
        majorsTitleTail: '的思考',
        majors: ['光电', '电气', '医学', '哲学', '文字学', '人类学', '心理', '建筑', '法学', '材料', '历史', '计算机'],
        majorsBody: '每一次观点的碰撞，都让我们重新相信：跨学科交流的意义，不在于大家说同一种语言，而在于不同语言之间，仍然愿意互相翻译、互相靠近。',
        majorsBodyHl: '仍然愿意互相翻译、互相靠近',
        // Audience caption
        audienceCaption: ['那些原本悬浮在空中的想象，', '好像也因此慢慢有了——可以落脚的重量。'],
        // Closing
        thanksKicker: 'FROM · YOUR · HOSTS',
        thanksTitle: ['感谢那天晚上，', '来到 DCT 客厅坐坐的'],
        thanksHl: '每一位',
        thanksTail: '。',
        closingEssay: [
          '现代生活里，我们好像并不缺少想象——',
          '真正缺少的，',
          '是在想象变成现实的时间里，忍受焦虑的能力；',
          '是在树欲静而风不止的现实里，',
          '一次次学习——如何安放自己。',
        ],
        closingEssayHl: '如何安放自己',
        sheepTitle: 'DCT 不是给答案，',
        sheepIntro: '而是 ',
        sheepHl: '一起找一只走丢的羊',
        sheepTail: '。',
        closingP: '如果你也在某件事上长跑过、犹豫过、不喜欢过，又重新开始过——欢迎来 DCT 客厅坐坐 ～',
        signature: '— D · C · T · 2026 春末',
      },
      highlights: [
        { quote: '所谓"六星"，是六座城市、六条赛道、六次出发。但真正打动我们的，是她怎样把一件事，一点点做成生活的一部分。', author: 'DCT 第二期 · 现场金句' },
        { quote: '她带来的不是标准答案。而是一份非常具体、非常诚实的——生命材料。', author: 'DCT 第二期 · 编辑笔记' },
      ],
    },
    {
      id: 'vol01',
      number: 1,
      status: 'finished',
      title: '我们在客厅里聊了成人 ADHD',
      subtitle: '不是一场普通科普，也不是一次严肃讲座',
      date: '2026.03.28',
      speaker: {
        name: '曹叔',
        title: 'DCT 首席心理治疗师',
        org: '',
      },
      poster: 'assets/vol01-hero.jpg',
      photos: [
        'assets/vol01-hero.jpg',
        'assets/vol01-speaker-dogs.jpg',
        'assets/vol01-talk.jpg',
        'assets/vol01-dessert.jpg',
        'assets/vol01-cocktail.jpg',
      ],
      // 用于 review-detail · 客厅夜谈版的结构化字段
      recap: {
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
            { text: '还是被时代塑造出来的诊断？',     accent: '被时代塑造', color: 'ember' },
          ],
        },
        threadsIntro: '我们顺着这个问题，慢慢拆开了几条线索 ——',
        threads: [
          'ADHD 如何从"儿童多动"逐渐走向"成人注意力问题"；',
          '精神、精神医学和药理学如何与人们理解痛苦的方式相互纠缠；',
          '媒体、畅销书和社交平台如何让越来越多人在诊断里认出自己；',
          '当"拖延、混乱、无法完成任务"被医学语言重新解释时——\n我们到底是在治疗疾病，还是在回应一个高绩效时代的焦虑。',
        ],
        bigQuote: '当我们把越来越多生活中的挫败交给医学来解释时，我们治愈的是疾病，还是现代社会对"完美表现"的焦虑？',
        closing: {
          title: '欢迎你也来，\n客厅里坐坐 ～',
          body: '有一点学术，有一点生活，有一点"不太正经"——但真的认真在想问题。',
        },
        keywords: ['成人 ADHD', '精神医学', '医疗化', '表现焦虑', '现代生活'],
      },
      summary: '第一期 DCT 在玉林一间客厅里聊了「成人 ADHD」——主讲人曹叔抛出的问题是：成人 ADHD 究竟是被医学发现的疾病，还是被时代塑造出来的诊断？我们没有急着给答案，而是顺着这个问题拆开了精神医学史、诊断扩张、药物、媒体与高绩效焦虑等几条线索。',
      highlights: [
        { quote: '当我们把越来越多生活中的挫败交给医学来解释时，我们治愈的是疾病，还是现代社会对"完美表现"的焦虑？', author: 'DCT 第一期 · 现场金句' },
      ],
    },
  ],
};

// 快捷选择器
window.DCT_DATA.getCurrent = function() {
  return this.issues.find(i => i.id === this.current);
};
window.DCT_DATA.getPastIssues = function() {
  // 已结束的期次（不含当前期和未来期）
  return this.issues.filter(i => i.status === 'finished');
};
window.DCT_DATA.getById = function(id) {
  return this.issues.find(i => i.id === id);
};
