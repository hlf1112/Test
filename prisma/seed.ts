/**
 * Prisma 种子脚本
 *
 * 写入：
 *  - 78 张塔罗牌
 *  - 7 种牌阵
 *
 * 运行: npm run db:seed
 */

import { PrismaClient } from "@prisma/client";
import { ALL_CARDS } from "../src/data/cards";
import { SPREADS } from "../src/lib/tarot/spreads";

const prisma = new PrismaClient();

async function main() {
  console.log("[seed] 开始注入数据...");

  // 卡牌
  let cardCount = 0;
  for (const c of ALL_CARDS) {
    await prisma.card.upsert({
      where: { id: c.id },
      update: {
        nameZh: c.nameZh,
        nameEn: c.nameEn,
        imageUrl: c.imageUrl,
        element: c.element ?? null,
        keywordsUp: c.keywordsUp,
        keywordsDown: c.keywordsDown,
        meaningUp: c.meaningUp,
        meaningDown: c.meaningDown,
        loveUp: c.loveUp ?? null,
        loveDown: c.loveDown ?? null,
        careerUp: c.careerUp ?? null,
        careerDown: c.careerDown ?? null,
        healthUp: c.healthUp ?? null,
        healthDown: c.healthDown ?? null
      },
      create: {
        id: c.id,
        number: c.number,
        arcana: c.arcana,
        suit: c.suit ?? null,
        nameZh: c.nameZh,
        nameEn: c.nameEn,
        imageUrl: c.imageUrl,
        element: c.element ?? null,
        keywordsUp: c.keywordsUp,
        keywordsDown: c.keywordsDown,
        meaningUp: c.meaningUp,
        meaningDown: c.meaningDown,
        loveUp: c.loveUp ?? null,
        loveDown: c.loveDown ?? null,
        careerUp: c.careerUp ?? null,
        careerDown: c.careerDown ?? null,
        healthUp: c.healthUp ?? null,
        healthDown: c.healthDown ?? null
      }
    });
    cardCount++;
  }
  console.log(`[seed] 卡牌注入完成: ${cardCount} 张`);

  // 牌阵
  let spreadCount = 0;
  for (let i = 0; i < SPREADS.length; i++) {
    const s = SPREADS[i];
    await prisma.spread.upsert({
      where: { slug: s.slug },
      update: {
        nameZh: s.nameZh,
        description: s.description,
        positions: s.positions as any,
        cardCount: s.cardCount,
        isPremium: s.isPremium,
        sortOrder: i
      },
      create: {
        slug: s.slug,
        nameZh: s.nameZh,
        description: s.description,
        positions: s.positions as any,
        cardCount: s.cardCount,
        isPremium: s.isPremium,
        sortOrder: i
      }
    });
    spreadCount++;
  }
  console.log(`[seed] 牌阵注入完成: ${spreadCount} 种`);

  console.log("[seed] 全部完成 ✦");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
