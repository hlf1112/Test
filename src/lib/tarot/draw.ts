/**
 * 抽牌引擎
 *
 * 安全设计：
 *  - 抽牌结果只在服务端生成，前端只负责展示
 *  - 使用 crypto.getRandomValues 保证随机性
 *  - 30% 概率逆位
 */

import { ALL_CARDS, type CardData } from "@/data/cards";
import type { SpreadDefinition } from "./spreads";

export interface DrawnCard {
  cardId: string;
  position: number;     // 牌阵中的位置索引
  positionName: string; // 牌位中文名（如"过去"）
  reversed: boolean;
  card: CardData;       // 完整牌数据（前端展示用）
}

const REVERSAL_PROBABILITY = 0.3;

/**
 * 加密随机数: 0 ~ 1
 */
function secureRandom(): number {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] / 0xffffffff;
  }
  // SSR 后备
  return Math.random();
}

/**
 * Fisher-Yates 洗牌（不修改原数组）
 */
function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(secureRandom() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 根据牌阵抽牌
 */
export function drawForSpread(spread: SpreadDefinition): DrawnCard[] {
  const deck = shuffle(ALL_CARDS);
  return spread.positions.map((pos, i) => {
    const card = deck[i];
    return {
      cardId: card.id,
      position: pos.index,
      positionName: pos.nameZh,
      reversed: secureRandom() < REVERSAL_PROBABILITY,
      card
    };
  });
}

/**
 * 单张抽牌（每日一牌用）
 */
export function drawSingle(): DrawnCard {
  const deck = shuffle(ALL_CARDS);
  const card = deck[0];
  return {
    cardId: card.id,
    position: 0,
    positionName: "今日指引",
    reversed: secureRandom() < REVERSAL_PROBABILITY,
    card
  };
}
