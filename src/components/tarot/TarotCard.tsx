"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { CardData } from "@/data/cards";
import { cn } from "@/lib/utils";

interface Props {
  card?: CardData;
  reversed?: boolean;
  flipped?: boolean;
  size?: "sm" | "md" | "lg";
  positionName?: string;
  onClick?: () => void;
  showName?: boolean;
}

const SIZE: Record<NonNullable<Props["size"]>, string> = {
  sm: "w-20 h-32",
  md: "w-32 h-52",
  lg: "w-44 h-72"
};

/**
 * 塔罗牌（带翻牌 3D 动画）
 *
 * 由于本骨架不附带 78 张正面图，缺图时会自动展示 CSS 渲染的回退牌面，
 * 确保产品在零素材情况下也能跑通。后续将真实图片放入 /public/cards/ 即可生效。
 */
export function TarotCard({
  card,
  reversed = false,
  flipped = false,
  size = "md",
  positionName,
  onClick,
  showName = true
}: Props) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2">
      {positionName && (
        <span className="text-xs text-mystic-300/70 font-medium tracking-wider">
          {positionName}
        </span>
      )}
      <motion.div
        onClick={onClick}
        className={cn(
          "relative cursor-pointer select-none [perspective:1000px]",
          SIZE[size]
        )}
        whileHover={{ y: -4, scale: 1.02 }}
      >
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* 牌背 */}
          <div
            className={cn(
              "absolute inset-0 [backface-visibility:hidden] rounded-xl",
              "bg-card-back border-2 border-gold-500/40",
              "flex items-center justify-center overflow-hidden shadow-xl"
            )}
          >
            <div className="absolute inset-2 border border-gold-400/30 rounded-lg" />
            <div className="text-gold-400/80 text-3xl font-serif">✦</div>
            <div className="absolute top-2 right-2 text-gold-400/40 text-xs">✧</div>
            <div className="absolute bottom-2 left-2 text-gold-400/40 text-xs">✧</div>
          </div>

          {/* 牌面 */}
          <div
            className={cn(
              "absolute inset-0 [backface-visibility:hidden] rounded-xl overflow-hidden",
              "[transform:rotateY(180deg)]",
              "bg-gradient-to-b from-mystic-900 to-ink-950 border-2 border-mystic-500/40 shadow-xl",
              reversed && "rotate-180"
            )}
          >
            {card && !imgError ? (
              <Image
                src={card.imageUrl}
                alt={card.nameZh}
                fill
                sizes="(max-width: 768px) 30vw, 200px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              card && <CardFallbackArt card={card} />
            )}
            {/* 顶部牌号 */}
            {card && (
              <div className="absolute top-1.5 left-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-ink-950/70 text-gold-400">
                {card.arcana === "MAJOR"
                  ? String(card.number).padStart(2, "0")
                  : `${card.suit?.[0]}${card.number}`}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>

      {flipped && card && showName && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="text-mystic-100 text-sm font-medium">{card.nameZh}</div>
          <div
            className={cn(
              "text-xs mt-0.5",
              reversed ? "text-amber-400" : "text-emerald-400"
            )}
          >
            {reversed ? "逆位" : "正位"}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/**
 * CSS 渲染的牌面回退（无图时使用）
 */
function CardFallbackArt({ card }: { card: CardData }) {
  const symbol =
    card.arcana === "MAJOR"
      ? ["☉", "☽", "★", "✦", "✧", "❋", "✺", "✹", "✸", "❂"][card.number % 10]
      : { WANDS: "🔥", CUPS: "💧", SWORDS: "⚔", PENTACLES: "⭐" }[card.suit ?? "WANDS"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-between p-3 bg-gradient-to-b from-mystic-800 via-mystic-950 to-ink-950">
      <div className="text-gold-400/60 text-xs font-serif tracking-widest">
        {card.arcana === "MAJOR" ? "MAJOR" : card.suit}
      </div>
      <div className="text-gold-300 text-5xl font-serif drop-shadow-lg">{symbol}</div>
      <div className="text-gold-400/80 text-[11px] font-medium text-center leading-tight">
        {card.nameZh}
        <div className="text-gold-400/40 text-[9px] mt-0.5">{card.nameEn}</div>
      </div>
    </div>
  );
}
