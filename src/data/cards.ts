/**
 * 78 张塔罗牌完整数据集（中文版）
 *
 * 结构：
 *  - 大阿尔卡纳 (Major Arcana) 22 张：0 ~ 21
 *  - 小阿尔卡纳 (Minor Arcana) 56 张：4 花色 × 14 张
 *      花色：权杖 Wands / 圣杯 Cups / 宝剑 Swords / 星币 Pentacles
 *      点数：Ace(1) ~ 10、侍从 Page、骑士 Knight、皇后 Queen、国王 King
 */

export type Arcana = "MAJOR" | "MINOR";
export type Suit = "WANDS" | "CUPS" | "SWORDS" | "PENTACLES";

export interface CardData {
  id: string;
  number: number;
  arcana: Arcana;
  suit?: Suit;
  nameZh: string;
  nameEn: string;
  imageUrl: string;
  element?: string;
  keywordsUp: string[];
  keywordsDown: string[];
  meaningUp: string;
  meaningDown: string;
  loveUp?: string;
  loveDown?: string;
  careerUp?: string;
  careerDown?: string;
  healthUp?: string;
  healthDown?: string;
}

// ========== 大阿尔卡纳 22 张 ==========
export const MAJOR_ARCANA: CardData[] = [
  {
    id: "major-00-fool",
    number: 0,
    arcana: "MAJOR",
    nameZh: "愚者",
    nameEn: "The Fool",
    imageUrl: "/cards/major-00-fool.jpg",
    element: "风",
    keywordsUp: ["新开始", "自由", "冒险", "纯真", "无限可能"],
    keywordsDown: ["鲁莽", "犹豫", "幼稚", "冲动", "错失机会"],
    meaningUp: "愚者代表崭新的开始与未知的旅程。你正站在人生的十字路口，怀着无限的热情与天真投入到全新的篇章。这是一张鼓励你跳脱框架、相信直觉的牌。",
    meaningDown: "可能因过于鲁莽而做出错误判断，或是因恐惧而停滞不前。建议在行动前多做思考，避免冲动决策造成的损失。",
    loveUp: "新恋情萌芽，可能是一段奇妙的邂逅。已有伴侣关系会迎来新阶段。",
    loveDown: "感情中存在不切实际的幻想，或一方过于幼稚，导致关系不稳。",
    careerUp: "适合开启新项目或转换跑道，跟随热情会有意外收获。",
    careerDown: "缺乏计划与经验导致进展不顺，需谨慎评估风险。"
  },
  {
    id: "major-01-magician",
    number: 1,
    arcana: "MAJOR",
    nameZh: "魔术师",
    nameEn: "The Magician",
    imageUrl: "/cards/major-01-magician.jpg",
    element: "水星",
    keywordsUp: ["创造力", "意志力", "技能", "显化", "主动"],
    keywordsDown: ["欺骗", "操纵", "潜力未发挥", "缺乏方向"],
    meaningUp: "魔术师象征你已具备实现目标的所有资源与能力。这是显化梦想的最佳时机，相信自己的力量并采取主动。",
    meaningDown: "可能存在自我欺骗或被他人操纵，能力被误用，或是潜力尚未被发掘。",
    loveUp: "充满魅力与吸引力，是主动追求或表白的好时机。",
    loveDown: "感情中存在花言巧语或不真诚，警惕欺骗。",
    careerUp: "凭借专业能力获得认可与机会，是展示才华的时刻。",
    careerDown: "技能未被善用，或被同事利用，进展缓慢。"
  },
  {
    id: "major-02-high-priestess",
    number: 2,
    arcana: "MAJOR",
    nameZh: "女祭司",
    nameEn: "The High Priestess",
    imageUrl: "/cards/major-02-high-priestess.jpg",
    element: "月亮",
    keywordsUp: ["直觉", "潜意识", "神秘", "内省", "智慧"],
    keywordsDown: ["秘密", "压抑", "信息隐藏", "脱离现实"],
    meaningUp: "女祭司提醒你倾听内在声音，重视直觉的指引。当下不宜张扬，沉静观察会带来深层的智慧。",
    meaningDown: "你可能忽略内心声音，或他人对你隐瞒重要信息。压抑的情绪需要被释放。",
    loveUp: "默契的精神连结，柏拉图式的吸引。需耐心等待感情发展。",
    loveDown: "对方有不愿透露的秘密，或感情过于隐晦不明朗。",
    careerUp: "适合研究、咨询、学术类工作，直觉判断准确。",
    careerDown: "信息被隐瞒导致判断失误，团队沟通不畅。"
  },
  {
    id: "major-03-empress",
    number: 3,
    arcana: "MAJOR",
    nameZh: "皇后",
    nameEn: "The Empress",
    imageUrl: "/cards/major-03-empress.jpg",
    element: "金星",
    keywordsUp: ["丰盛", "母性", "创造", "感性", "自然"],
    keywordsDown: ["依赖", "占有欲", "停滞", "过度保护"],
    meaningUp: "皇后象征丰收与孕育，无论是事业、感情还是创造力都进入丰盛期。是滋养自我与他人的好时机。",
    meaningDown: "可能过度依赖他人，或在感情中过分占有。创造力受阻，进展停滞。",
    loveUp: "感情甜蜜稳定，可能有怀孕或结婚的好消息。",
    loveDown: "对伴侣过度控制，或一方过于依赖让关系失衡。",
    careerUp: "项目顺利推进，团队协作融洽，收入增长。",
    careerDown: "工作进度迟缓，过度安逸导致缺乏进取心。"
  },
  {
    id: "major-04-emperor",
    number: 4,
    arcana: "MAJOR",
    nameZh: "皇帝",
    nameEn: "The Emperor",
    imageUrl: "/cards/major-04-emperor.jpg",
    element: "白羊座",
    keywordsUp: ["权威", "结构", "稳定", "领导力", "纪律"],
    keywordsDown: ["专制", "僵化", "控制欲", "缺乏弹性"],
    meaningUp: "皇帝代表秩序与权威，是建立稳固基础的时机。需要展现领导力，以理性与纪律推动事务。",
    meaningDown: "过于专制或控制，缺乏弹性导致关系紧张。也可能反映对权威的反抗。",
    loveUp: "稳定可靠的伴侣，关系务实而长久。",
    loveDown: "强势的另一半让人窒息，或与父辈产生冲突。",
    careerUp: "升职、获得权威认可，适合担任领导职位。",
    careerDown: "上司专制独裁，工作缺乏自由发挥的空间。"
  },
  {
    id: "major-05-hierophant",
    number: 5,
    arcana: "MAJOR",
    nameZh: "教皇",
    nameEn: "The Hierophant",
    imageUrl: "/cards/major-05-hierophant.jpg",
    element: "金牛座",
    keywordsUp: ["传统", "信仰", "教导", "婚姻", "精神导师"],
    keywordsDown: ["反传统", "教条", "僵化", "误导"],
    meaningUp: "教皇象征传统价值与精神指引，是寻求导师建议或遵循既定规范的时机。婚姻、师生关系受祝福。",
    meaningDown: "对传统规范的反抗，或被错误的导师误导。需打破僵化的思维框架。",
    loveUp: "适合考虑婚姻或长期承诺，得到家人祝福。",
    loveDown: "因家庭或宗教差异产生阻碍，反对传统结合。",
    careerUp: "进入大型机构、教育、宗教领域可获认可。",
    careerDown: "公司制度僵化，与上司价值观不合。"
  },
  {
    id: "major-06-lovers",
    number: 6,
    arcana: "MAJOR",
    nameZh: "恋人",
    nameEn: "The Lovers",
    imageUrl: "/cards/major-06-lovers.jpg",
    element: "双子座",
    keywordsUp: ["爱情", "选择", "和谐", "结合", "价值观"],
    keywordsDown: ["分离", "犹豫", "价值冲突", "诱惑"],
    meaningUp: "恋人代表深刻的连结与重要的选择。这是关于价值观的抉择，跟随内心的声音做出决定。",
    meaningDown: "面临分离或重大分歧，需重新审视彼此的价值观。可能受外界诱惑动摇。",
    loveUp: "灵魂伴侣的相遇，关系深化进入新阶段。",
    loveDown: "三角关系或异地阻隔，感情面临考验。",
    careerUp: "重要的合作机会，团队默契推动项目成功。",
    careerDown: "合伙关系破裂，工作中遇到价值观冲突。"
  },
  {
    id: "major-07-chariot",
    number: 7,
    arcana: "MAJOR",
    nameZh: "战车",
    nameEn: "The Chariot",
    imageUrl: "/cards/major-07-chariot.jpg",
    element: "巨蟹座",
    keywordsUp: ["胜利", "决心", "前进", "意志力", "掌控"],
    keywordsDown: ["失控", "方向不明", "受阻", "被动"],
    meaningUp: "战车象征通过坚定意志获得胜利。你已掌握方向，凭借决心冲破障碍前进。",
    meaningDown: "失去方向或控制力，目标难以达成。可能因急躁导致受挫。",
    loveUp: "主动追求获得回应，感情有突破性进展。",
    loveDown: "感情陷入僵局，难以推进或方向不明。",
    careerUp: "克服竞争脱颖而出，事业大步向前。",
    careerDown: "项目受阻或失控，需要重新评估方向。"
  },
  {
    id: "major-08-strength",
    number: 8,
    arcana: "MAJOR",
    nameZh: "力量",
    nameEn: "Strength",
    imageUrl: "/cards/major-08-strength.jpg",
    element: "狮子座",
    keywordsUp: ["勇气", "耐心", "内在力量", "自制", "慈悲"],
    keywordsDown: ["软弱", "自我怀疑", "情绪失控", "暴躁"],
    meaningUp: "力量并非蛮力，而是温柔的坚持。以耐心与慈悲驯服内在的猛兽，无所畏惧。",
    meaningDown: "缺乏自信或情绪失控，被恐惧所困。需重建内在的勇气。",
    loveUp: "用温柔包容化解矛盾，关系更深一层。",
    loveDown: "情绪化引发冲突，缺乏耐心相处。",
    careerUp: "在压力下保持冷静，赢得他人信赖。",
    careerDown: "面对挑战易退缩，自我怀疑影响表现。"
  },
  {
    id: "major-09-hermit",
    number: 9,
    arcana: "MAJOR",
    nameZh: "隐者",
    nameEn: "The Hermit",
    imageUrl: "/cards/major-09-hermit.jpg",
    element: "处女座",
    keywordsUp: ["内省", "智慧", "独处", "指引", "灵魂探索"],
    keywordsDown: ["孤立", "迷失", "拒绝建议", "封闭"],
    meaningUp: "隐者鼓励你向内探索，独处中获得智慧。这是寻求精神导师或自我反省的时刻。",
    meaningDown: "过度孤立自己，与世隔绝。或拒绝接受他人的善意建议。",
    loveUp: "需要独处时间审视感情，或精神层面的连结。",
    loveDown: "刻意疏远伴侣，感情陷入冷淡。",
    careerUp: "适合独立研究或深度学习，专注带来突破。",
    careerDown: "脱离团队闭门造车，错失合作良机。"
  },
  {
    id: "major-10-wheel",
    number: 10,
    arcana: "MAJOR",
    nameZh: "命运之轮",
    nameEn: "Wheel of Fortune",
    imageUrl: "/cards/major-10-wheel.jpg",
    element: "木星",
    keywordsUp: ["转机", "命运", "周期", "好运", "改变"],
    keywordsDown: ["厄运", "停滞", "失控", "重复模式"],
    meaningUp: "命运之轮转动，重大转机即将到来。把握时机顺势而为，好运将至。",
    meaningDown: "运势低谷，事情不如预期。需要打破重复的负面循环。",
    loveUp: "感情迎来转折点，旧关系复合或新缘分到来。",
    loveDown: "感情陷入低潮，或重复同样的错误模式。",
    careerUp: "意外机遇出现，事业进入上升期。",
    careerDown: "工作变动带来不确定，计划受外力影响。"
  },
  {
    id: "major-11-justice",
    number: 11,
    arcana: "MAJOR",
    nameZh: "正义",
    nameEn: "Justice",
    imageUrl: "/cards/major-11-justice.jpg",
    element: "天秤座",
    keywordsUp: ["公正", "真相", "因果", "决断", "法律"],
    keywordsDown: ["不公", "偏见", "逃避责任", "失衡"],
    meaningUp: "正义牌强调因果与公平。诚实面对真相，做出理性判断，付出与回报平衡。",
    meaningDown: "遭遇不公或自身行为不正。逃避责任会带来更糟的后果。",
    loveUp: "感情中保持公平与坦诚，关系健康发展。",
    loveDown: "付出与回报失衡，存在欺骗或逃避。",
    careerUp: "凭实力获得应得的回报，法律事务有利。",
    careerDown: "工作不公或合同纠纷，需谨慎签字。"
  },
  {
    id: "major-12-hanged-man",
    number: 12,
    arcana: "MAJOR",
    nameZh: "倒吊人",
    nameEn: "The Hanged Man",
    imageUrl: "/cards/major-12-hanged-man.jpg",
    element: "海王星",
    keywordsUp: ["牺牲", "新视角", "暂停", "顿悟", "放下"],
    keywordsDown: ["拖延", "无谓牺牲", "受困", "拒绝改变"],
    meaningUp: "倒吊人象征以全新角度看待问题。暂停脚步，放下执念，往往能获得意想不到的洞见。",
    meaningDown: "无谓的拖延或牺牲，陷入受害者心态。需要主动改变。",
    loveUp: "需放下执念才能看清感情真相。",
    loveDown: "为不值得的人牺牲，关系停滞不前。",
    careerUp: "转换思维方式，瓶颈期蕴含机会。",
    careerDown: "项目被搁置，付出未获回报。"
  },
  {
    id: "major-13-death",
    number: 13,
    arcana: "MAJOR",
    nameZh: "死神",
    nameEn: "Death",
    imageUrl: "/cards/major-13-death.jpg",
    element: "天蝎座",
    keywordsUp: ["结束", "蜕变", "转化", "重生", "释放"],
    keywordsDown: ["抗拒改变", "停滞", "执着", "缓慢的结束"],
    meaningUp: "死神并不可怕，象征旧阶段的结束与新生命的诞生。勇敢告别才能迎来重生。",
    meaningDown: "抗拒必要的改变，紧握过去不放，反而拖延了重生进程。",
    loveUp: "结束错的关系，迎来真正合适的人。",
    loveDown: "无法接受分手或感情已逝的事实。",
    careerUp: "彻底转型迎来事业新生，旧项目结束。",
    careerDown: "拒绝改变让事业停滞，被时代淘汰。"
  },
  {
    id: "major-14-temperance",
    number: 14,
    arcana: "MAJOR",
    nameZh: "节制",
    nameEn: "Temperance",
    imageUrl: "/cards/major-14-temperance.jpg",
    element: "射手座",
    keywordsUp: ["平衡", "和谐", "调和", "耐心", "中庸"],
    keywordsDown: ["失衡", "极端", "冲突", "缺乏耐心"],
    meaningUp: "节制象征恰到好处的调和。不疾不徐，找到生活各个面向的平衡点。",
    meaningDown: "走极端或失去平衡，需要回归中庸之道。",
    loveUp: "感情和谐稳定，懂得相互调和。",
    loveDown: "感情失衡，一方付出过多或过少。",
    careerUp: "工作生活平衡，团队协作融洽。",
    careerDown: "工作过度或敷衍了事，缺乏节奏。"
  },
  {
    id: "major-15-devil",
    number: 15,
    arcana: "MAJOR",
    nameZh: "恶魔",
    nameEn: "The Devil",
    imageUrl: "/cards/major-15-devil.jpg",
    element: "摩羯座",
    keywordsUp: ["欲望", "束缚", "诱惑", "执着", "成瘾"],
    keywordsDown: ["挣脱", "觉醒", "释放", "解放"],
    meaningUp: "恶魔代表被欲望、执念或成瘾所困。意识到束缚的本质，才能选择是否继续。",
    meaningDown: "意识到束缚并主动挣脱，从负面模式中解放。",
    loveUp: "强烈的肉体吸引，但需警惕不健康的依恋。",
    loveDown: "终于走出有毒关系，重获自由。",
    careerUp: "为利益所驱动，可能为钱违心做事。",
    careerDown: "脱离剥削环境，重新掌控职业方向。"
  },
  {
    id: "major-16-tower",
    number: 16,
    arcana: "MAJOR",
    nameZh: "塔",
    nameEn: "The Tower",
    imageUrl: "/cards/major-16-tower.jpg",
    element: "火星",
    keywordsUp: ["剧变", "崩塌", "突发", "觉醒", "破除幻想"],
    keywordsDown: ["延迟的灾难", "抗拒改变", "余波"],
    meaningUp: "塔的崩塌虽痛苦，却是真相浮现的必经之路。错误的根基必须摧毁，才能重建。",
    meaningDown: "灾难被推迟但未消失，或正在缓慢瓦解。抗拒只会延长痛苦。",
    loveUp: "感情突遇巨变，可能分手或揭穿谎言。",
    loveDown: "勉强维持的关系仍在恶化，迟早爆发。",
    careerUp: "突如其来的失业、项目崩盘，但破后有立。",
    careerDown: "潜伏的危机仍未解决，余震不断。"
  },
  {
    id: "major-17-star",
    number: 17,
    arcana: "MAJOR",
    nameZh: "星星",
    nameEn: "The Star",
    imageUrl: "/cards/major-17-star.jpg",
    element: "水瓶座",
    keywordsUp: ["希望", "灵感", "疗愈", "宁静", "信念"],
    keywordsDown: ["失望", "悲观", "信心动摇", "迷失方向"],
    meaningUp: "星星象征雨过天晴的希望。在黑暗后看见曙光，相信美好的未来。",
    meaningDown: "失去信心或方向，沉浸在失望情绪中。需重燃希望。",
    loveUp: "感情充满希望与温柔，关系疗愈进展。",
    loveDown: "对感情失去信心，难以走出过往伤害。",
    careerUp: "灵感涌现，理想实现的曙光显现。",
    careerDown: "对前途感到迷茫，缺乏动力。"
  },
  {
    id: "major-18-moon",
    number: 18,
    arcana: "MAJOR",
    nameZh: "月亮",
    nameEn: "The Moon",
    imageUrl: "/cards/major-18-moon.jpg",
    element: "双鱼座",
    keywordsUp: ["幻象", "潜意识", "焦虑", "直觉", "未明"],
    keywordsDown: ["真相浮现", "释放恐惧", "误会消除"],
    meaningUp: "月亮揭示隐藏的恐惧与幻象。当前状况扑朔迷离，需依靠直觉穿越迷雾。",
    meaningDown: "迷雾散去，真相浮现。压抑的情绪得以释放。",
    loveUp: "感情中存在不确定与误会，对方不够坦诚。",
    loveDown: "误会消除，感情回归清明。",
    careerUp: "工作中存在不为人知的内情，需小心判断。",
    careerDown: "之前的疑惑得到解答，方向逐渐清晰。"
  },
  {
    id: "major-19-sun",
    number: 19,
    arcana: "MAJOR",
    nameZh: "太阳",
    nameEn: "The Sun",
    imageUrl: "/cards/major-19-sun.jpg",
    element: "太阳",
    keywordsUp: ["快乐", "成功", "活力", "光明", "丰盛"],
    keywordsDown: ["短暂的成功", "过度乐观", "傲慢"],
    meaningUp: "太阳是塔罗中最光明的牌。象征全方位的成功与喜悦，万事顺遂。",
    meaningDown: "成功来得短暂，或因过度自信招致挫折。",
    loveUp: "感情甜蜜美满，可能有婚讯或孩子。",
    loveDown: "热度消退，或因傲慢伤害对方。",
    careerUp: "事业蒸蒸日上，获得高度认可。",
    careerDown: "成功表象下隐藏隐忧，需保持谦虚。"
  },
  {
    id: "major-20-judgement",
    number: 20,
    arcana: "MAJOR",
    nameZh: "审判",
    nameEn: "Judgement",
    imageUrl: "/cards/major-20-judgement.jpg",
    element: "冥王星",
    keywordsUp: ["觉醒", "重生", "宽恕", "召唤", "复活"],
    keywordsDown: ["自我批判", "拒绝召唤", "悔恨"],
    meaningUp: "审判是灵魂的觉醒。原谅过去的自己，接受内在的呼唤，迈向更高层次。",
    meaningDown: "陷入自我批判，无法原谅过去。错失重生的契机。",
    loveUp: "旧情复燃，或感情得到升华。",
    loveDown: "无法放下旧怨，错失复合机会。",
    careerUp: "重大决定带来事业新生，重新出发。",
    careerDown: "因悔恨而错失良机，自我怀疑。"
  },
  {
    id: "major-21-world",
    number: 21,
    arcana: "MAJOR",
    nameZh: "世界",
    nameEn: "The World",
    imageUrl: "/cards/major-21-world.jpg",
    element: "土星",
    keywordsUp: ["完成", "圆满", "成就", "整合", "新旅程"],
    keywordsDown: ["未完成", "停滞", "拖延", "缺乏圆满"],
    meaningUp: "世界象征旅程的圆满完成。所有努力得到回报，准备开启新的循环。",
    meaningDown: "事情接近终点却卡关，或缺乏圆满感。需要做最后的努力。",
    loveUp: "感情进入终极承诺，圆满美满。",
    loveDown: "差临门一脚，关系迟迟无法定下。",
    careerUp: "重大目标达成，事业达到巅峰。",
    careerDown: "项目尾声拖延，需推动最后阶段。"
  }
];

// ========== 小阿尔卡纳 ==========
// 工具函数：批量生成花色 14 张牌

interface MinorEntry {
  number: number;
  ranks: string;          // Ace / Two ... King
  rankZh: string;
  meaningUp: string;
  meaningDown: string;
  keywordsUp: string[];
  keywordsDown: string[];
}

const RANKS: MinorEntry[] = [
  { number: 1, ranks: "Ace", rankZh: "一", meaningUp: "新机遇与开端", meaningDown: "机会错失", keywordsUp: ["开始", "潜能", "礼物"], keywordsDown: ["错失", "延迟", "潜能未发挥"] },
  { number: 2, ranks: "Two", rankZh: "二", meaningUp: "选择与平衡", meaningDown: "失衡与犹豫", keywordsUp: ["选择", "伙伴", "决定"], keywordsDown: ["失衡", "分歧", "犹豫"] },
  { number: 3, ranks: "Three", rankZh: "三", meaningUp: "成长与扩展", meaningDown: "受阻", keywordsUp: ["成长", "合作", "扩张"], keywordsDown: ["瓦解", "倒退", "孤立"] },
  { number: 4, ranks: "Four", rankZh: "四", meaningUp: "稳定与休整", meaningDown: "停滞或不安", keywordsUp: ["稳定", "保守", "休整"], keywordsDown: ["停滞", "动荡", "焦虑"] },
  { number: 5, ranks: "Five", rankZh: "五", meaningUp: "挑战与冲突", meaningDown: "和解或更深的痛苦", keywordsUp: ["冲突", "挫折", "考验"], keywordsDown: ["和解", "释然", "持续痛苦"] },
  { number: 6, ranks: "Six", rankZh: "六", meaningUp: "和谐与回馈", meaningDown: "失衡或回忆", keywordsUp: ["和谐", "给予", "进展"], keywordsDown: ["不公", "怀旧", "停滞"] },
  { number: 7, ranks: "Seven", rankZh: "七", meaningUp: "评估与选择", meaningDown: "拖延或欺瞒", keywordsUp: ["评估", "策略", "等待"], keywordsDown: ["拖延", "欺瞒", "幻想"] },
  { number: 8, ranks: "Eight", rankZh: "八", meaningUp: "进步与精进", meaningDown: "停滞或失误", keywordsUp: ["精进", "前进", "专注"], keywordsDown: ["拖延", "倦怠", "停滞"] },
  { number: 9, ranks: "Nine", rankZh: "九", meaningUp: "近乎圆满", meaningDown: "失望或受限", keywordsUp: ["接近完成", "成就", "独立"], keywordsDown: ["失望", "孤独", "限制"] },
  { number: 10, ranks: "Ten", rankZh: "十", meaningUp: "完成与顶峰", meaningDown: "重负或终结", keywordsUp: ["圆满", "总结", "继承"], keywordsDown: ["负担", "破裂", "结束"] },
  { number: 11, ranks: "Page", rankZh: "侍从", meaningUp: "新讯息或学习", meaningDown: "幼稚或拖延", keywordsUp: ["学习", "讯息", "好奇"], keywordsDown: ["幼稚", "迟钝", "坏消息"] },
  { number: 12, ranks: "Knight", rankZh: "骑士", meaningUp: "行动与追求", meaningDown: "鲁莽或停滞", keywordsUp: ["行动", "追求", "热情"], keywordsDown: ["鲁莽", "停滞", "极端"] },
  { number: 13, ranks: "Queen", rankZh: "皇后", meaningUp: "成熟与影响力", meaningDown: "情绪化或控制", keywordsUp: ["成熟", "包容", "影响"], keywordsDown: ["情绪", "控制", "嫉妒"] },
  { number: 14, ranks: "King", rankZh: "国王", meaningUp: "权威与掌控", meaningDown: "专制或滥权", keywordsUp: ["权威", "掌控", "成就"], keywordsDown: ["专制", "滥权", "冷漠"] }
];

interface SuitMeta {
  suit: Suit;
  suitZh: string;
  element: string;
  themeUp: string;
  themeDown: string;
}

const SUITS: SuitMeta[] = [
  { suit: "WANDS", suitZh: "权杖", element: "火", themeUp: "热情与行动", themeDown: "动力受阻" },
  { suit: "CUPS", suitZh: "圣杯", element: "水", themeUp: "情感与关系", themeDown: "情感失衡" },
  { suit: "SWORDS", suitZh: "宝剑", element: "风", themeUp: "思想与挑战", themeDown: "思绪混乱" },
  { suit: "PENTACLES", suitZh: "星币", element: "土", themeUp: "物质与现实", themeDown: "财务受困" }
];

function buildMinor(): CardData[] {
  const cards: CardData[] = [];
  for (const s of SUITS) {
    for (const r of RANKS) {
      const idSlug = `minor-${s.suit.toLowerCase()}-${String(r.number).padStart(2, "0")}-${r.ranks.toLowerCase()}`;
      const nameZh = `${s.suitZh}${r.rankZh}`;
      const nameEn = `${r.ranks} of ${s.suit.charAt(0) + s.suit.slice(1).toLowerCase()}`;
      cards.push({
        id: idSlug,
        number: r.number,
        arcana: "MINOR",
        suit: s.suit,
        nameZh,
        nameEn,
        imageUrl: `/cards/${idSlug}.jpg`,
        element: s.element,
        keywordsUp: r.keywordsUp.map((k) => `${s.suitZh}·${k}`),
        keywordsDown: r.keywordsDown.map((k) => `${s.suitZh}·${k}`),
        meaningUp: `${nameZh}：${r.meaningUp}。这张牌承载了${s.suitZh}花色（${s.element}元素）${s.themeUp}的能量，提示你在相关领域可以采取相应的态度。`,
        meaningDown: `${nameZh}（逆位）：${r.meaningDown}。${s.suitZh}的能量呈现${s.themeDown}的状态，需要调整方向或心态。`,
        loveUp: `感情中体现"${r.meaningUp}"的特质，结合${s.suitZh}元素影响。`,
        loveDown: `感情中出现"${r.meaningDown}"，需要留心调整。`,
        careerUp: `事业中适合"${r.meaningUp}"的策略，与${s.suitZh}主题契合。`,
        careerDown: `事业上呈现"${r.meaningDown}"的迹象，需谨慎应对。`
      });
    }
  }
  return cards;
}

export const MINOR_ARCANA: CardData[] = buildMinor();

// ========== 全部 78 张 ==========
export const ALL_CARDS: CardData[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

export function getCardById(id: string): CardData | undefined {
  return ALL_CARDS.find((c) => c.id === id);
}
