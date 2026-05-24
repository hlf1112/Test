/**
 * 7 种牌阵定义
 *
 * 每个 position 描述一个牌位的语义，AI 解读时会用作上下文。
 */

export interface SpreadPosition {
  index: number;
  nameZh: string;
  meaning: string;
}

export interface SpreadDefinition {
  slug: string;
  nameZh: string;
  description: string;
  cardCount: number;
  isPremium: boolean;
  positions: SpreadPosition[];
  // 前端展示用：每张牌在画布中的相对位置 (0~1)
  layout: { x: number; y: number; rotate?: number }[];
}

export const SPREADS: SpreadDefinition[] = [
  {
    slug: "single",
    nameZh: "单张牌指引",
    description: "最简洁的占卜方式，针对一个具体问题给出当下指引。适合每日参考、灵感启发。",
    cardCount: 1,
    isPremium: false,
    positions: [{ index: 0, nameZh: "指引", meaning: "当下针对你问题的核心指引" }],
    layout: [{ x: 0.5, y: 0.5 }]
  },
  {
    slug: "three-card",
    nameZh: "三张牌阵",
    description: "经典的过去-现在-未来牌阵，揭示事件的来龙去脉与发展走向。",
    cardCount: 3,
    isPremium: false,
    positions: [
      { index: 0, nameZh: "过去", meaning: "影响当前局势的过去因素" },
      { index: 1, nameZh: "现在", meaning: "你目前所处的状态" },
      { index: 2, nameZh: "未来", meaning: "若延续当前趋势可能的发展" }
    ],
    layout: [
      { x: 0.25, y: 0.5 },
      { x: 0.5, y: 0.5 },
      { x: 0.75, y: 0.5 }
    ]
  },
  {
    slug: "love",
    nameZh: "爱情牌阵",
    description: "深度探索两人关系的现状、对方心意以及未来可能性。",
    cardCount: 5,
    isPremium: false,
    positions: [
      { index: 0, nameZh: "你的状态", meaning: "你在感情中的内在状态" },
      { index: 1, nameZh: "对方状态", meaning: "对方目前的内心状态" },
      { index: 2, nameZh: "关系基础", meaning: "你们关系的根本动力" },
      { index: 3, nameZh: "障碍", meaning: "目前阻碍你们的因素" },
      { index: 4, nameZh: "未来走向", meaning: "若不做改变的发展" }
    ],
    layout: [
      { x: 0.2, y: 0.4 },
      { x: 0.8, y: 0.4 },
      { x: 0.5, y: 0.4 },
      { x: 0.5, y: 0.7 },
      { x: 0.5, y: 0.15 }
    ]
  },
  {
    slug: "career",
    nameZh: "事业牌阵",
    description: "聚焦事业发展，从优势、挑战到行动建议给出全方位剖析。",
    cardCount: 5,
    isPremium: false,
    positions: [
      { index: 0, nameZh: "现状", meaning: "你目前的事业状况" },
      { index: 1, nameZh: "优势", meaning: "你拥有的资源与能力" },
      { index: 2, nameZh: "挑战", meaning: "需要克服的困难" },
      { index: 3, nameZh: "建议", meaning: "牌阵给出的行动指引" },
      { index: 4, nameZh: "结果", meaning: "若采纳建议的可能结果" }
    ],
    layout: [
      { x: 0.5, y: 0.5 },
      { x: 0.2, y: 0.5 },
      { x: 0.8, y: 0.5 },
      { x: 0.5, y: 0.2 },
      { x: 0.5, y: 0.8 }
    ]
  },
  {
    slug: "yes-no",
    nameZh: "是非占卜",
    description: "针对一个明确的二元问题，给出倾向性答案。",
    cardCount: 3,
    isPremium: false,
    positions: [
      { index: 0, nameZh: "倾向一", meaning: "支持/反对的能量之一" },
      { index: 1, nameZh: "倾向二", meaning: "支持/反对的能量之二" },
      { index: 2, nameZh: "倾向三", meaning: "支持/反对的能量之三" }
    ],
    layout: [
      { x: 0.3, y: 0.5 },
      { x: 0.5, y: 0.5 },
      { x: 0.7, y: 0.5 }
    ]
  },
  {
    slug: "year",
    nameZh: "年运牌阵",
    description: "以 12 张牌对应未来 12 个月，预览全年运势走向。",
    cardCount: 12,
    isPremium: true,
    positions: Array.from({ length: 12 }, (_, i) => ({
      index: i,
      nameZh: `第${i + 1}月`,
      meaning: `未来第 ${i + 1} 个月的运势主题`
    })),
    // 圆形分布
    layout: Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
      return {
        x: 0.5 + Math.cos(angle) * 0.35,
        y: 0.5 + Math.sin(angle) * 0.4
      };
    })
  },
  {
    slug: "celtic-cross",
    nameZh: "凯尔特十字",
    description: "塔罗最经典的牌阵，10 张牌深度剖析问题的全貌。适合复杂、重要的问题。",
    cardCount: 10,
    isPremium: true,
    positions: [
      { index: 0, nameZh: "现状", meaning: "你目前的核心处境" },
      { index: 1, nameZh: "挑战", meaning: "横亘在你面前的阻碍" },
      { index: 2, nameZh: "潜意识", meaning: "事情的根基与潜在动力" },
      { index: 3, nameZh: "过去", meaning: "近期影响的过去因素" },
      { index: 4, nameZh: "意识", meaning: "你显意识中的目标" },
      { index: 5, nameZh: "近未来", meaning: "即将发生的事件" },
      { index: 6, nameZh: "你自己", meaning: "你在情境中的角色" },
      { index: 7, nameZh: "外在影响", meaning: "环境与他人的影响" },
      { index: 8, nameZh: "希望与恐惧", meaning: "你的期盼与隐忧" },
      { index: 9, nameZh: "最终结果", meaning: "事件的最终走向" }
    ],
    layout: [
      { x: 0.35, y: 0.5 },
      { x: 0.35, y: 0.5, rotate: 90 },
      { x: 0.35, y: 0.78 },
      { x: 0.15, y: 0.5 },
      { x: 0.35, y: 0.22 },
      { x: 0.55, y: 0.5 },
      { x: 0.85, y: 0.8 },
      { x: 0.85, y: 0.6 },
      { x: 0.85, y: 0.4 },
      { x: 0.85, y: 0.2 }
    ]
  }
];

export function getSpreadBySlug(slug: string): SpreadDefinition | undefined {
  return SPREADS.find((s) => s.slug === slug);
}
