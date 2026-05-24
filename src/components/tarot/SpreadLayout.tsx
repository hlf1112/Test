"use client";

import { motion } from "framer-motion";
import { TarotCard } from "./TarotCard";
import type { DrawnCard } from "@/lib/tarot/draw";
import type { SpreadDefinition } from "@/lib/tarot/spreads";

interface Props {
  spread: SpreadDefinition;
  drawn: DrawnCard[];
  flippedSet: Set<number>;
  onFlip?: (index: number) => void;
}

/**
 * 牌阵布局：根据 spread.layout 中的相对坐标定位卡牌
 */
export function SpreadLayout({ spread, drawn, flippedSet, onFlip }: Props) {
  const cardSize = spread.cardCount > 8 ? "sm" : spread.cardCount > 5 ? "md" : "md";

  return (
    <div className="relative w-full aspect-[4/3] max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-mystic-950/60 to-ink-950/60 border border-mystic-700/30 overflow-hidden">
      {/* 装饰背景 */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-400/20 text-9xl font-serif">
          ✦
        </div>
      </div>

      {drawn.map((d, i) => {
        const layout = spread.layout[i] ?? { x: 0.5, y: 0.5 };
        const flipped = flippedSet.has(i);
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${layout.x * 100}%`,
              top: `${layout.y * 100}%`,
              transform: `translate(-50%, -50%) rotate(${layout.rotate ?? 0}deg)`
            }}
          >
            <TarotCard
              card={d.card}
              reversed={d.reversed}
              flipped={flipped}
              size={cardSize}
              positionName={spread.positions[i].nameZh}
              onClick={() => onFlip?.(i)}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
