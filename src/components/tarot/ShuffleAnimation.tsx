"use client";

import { motion } from "framer-motion";

/**
 * 洗牌动画：5 张交叠的牌背在原地飘动
 */
export function ShuffleAnimation() {
  return (
    <div className="relative w-32 h-52 mx-auto">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-xl bg-card-back border-2 border-gold-500/40 flex items-center justify-center"
          animate={{
            x: [0, (i - 2) * 14, 0],
            y: [0, Math.sin(i) * 10, 0],
            rotate: [0, (i - 2) * 8, 0]
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut"
          }}
        >
          <div className="text-gold-400/70 text-3xl font-serif">✦</div>
        </motion.div>
      ))}
    </div>
  );
}
