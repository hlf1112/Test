import Link from "next/link";
import { ALL_CARDS, MAJOR_ARCANA, MINOR_ARCANA } from "@/data/cards";
import { TarotCard } from "@/components/tarot/TarotCard";

export const metadata = {
  title: "牌意百科 - 78 张塔罗牌完整含义"
};

const SUIT_NAME: Record<string, string> = {
  WANDS: "权杖",
  CUPS: "圣杯",
  SWORDS: "宝剑",
  PENTACLES: "星币"
};

export default function EncyclopediaPage() {
  const minorBySuit = (suit: string) =>
    MINOR_ARCANA.filter((c) => c.suit === suit).sort((a, b) => a.number - b.number);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-mystic-50 mb-3">牌意百科</h1>
        <p className="text-mystic-300/80">78 张塔罗牌完整中文释义</p>
      </div>

      {/* 大阿尔卡纳 */}
      <section className="mb-16">
        <div className="flex items-baseline justify-between mb-6 border-b border-mystic-800/40 pb-2">
          <h2 className="text-2xl font-serif text-mystic-100">大阿尔卡纳</h2>
          <span className="text-sm text-mystic-400/70">22 张主牌 · 命运的剧本</span>
        </div>
        <CardGrid cards={MAJOR_ARCANA} />
      </section>

      {/* 小阿尔卡纳分花色 */}
      {(["WANDS", "CUPS", "SWORDS", "PENTACLES"] as const).map((suit) => (
        <section key={suit} className="mb-16">
          <div className="flex items-baseline justify-between mb-6 border-b border-mystic-800/40 pb-2">
            <h2 className="text-2xl font-serif text-mystic-100">{SUIT_NAME[suit]}（{suit}）</h2>
            <span className="text-sm text-mystic-400/70">14 张 · 元素能量</span>
          </div>
          <CardGrid cards={minorBySuit(suit)} />
        </section>
      ))}

      <div className="text-center text-xs text-mystic-400/60 mt-12">
        共 {ALL_CARDS.length} 张牌 · 持续更新中
      </div>
    </div>
  );
}

function CardGrid({ cards }: { cards: typeof ALL_CARDS }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
      {cards.map((card) => (
        <Link
          key={card.id}
          href={`/encyclopedia/${card.id}`}
          className="flex flex-col items-center group"
        >
          <TarotCard card={card} flipped size="sm" showName={false} />
          <div className="mt-2 text-center">
            <div className="text-xs text-mystic-100 group-hover:text-gold-300 font-medium">
              {card.nameZh}
            </div>
            <div className="text-[10px] text-mystic-400/60">{card.nameEn}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
