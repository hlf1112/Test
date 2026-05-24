"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TarotCard } from "@/components/tarot/TarotCard";
import { ShuffleAnimation } from "@/components/tarot/ShuffleAnimation";
import type { CardData } from "@/data/cards";

interface DailyResult {
  card: CardData;
  reversed: boolean;
  date: string;
}

export default function DailyPage() {
  const { data: session, status } = useSession();
  const [data, setData] = useState<DailyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (status === "authenticated") fetchToday();
  }, [status]);

  async function fetchToday() {
    setLoading(true);
    const res = await fetch("/api/daily");
    if (res.ok) {
      const d = await res.json();
      if (d.card) {
        setData(d);
        setFlipped(true);
      }
    }
    setLoading(false);
  }

  async function drawToday() {
    setLoading(true);
    setFlipped(false);
    setTimeout(async () => {
      const res = await fetch("/api/daily", { method: "POST" });
      if (res.ok) {
        const d = await res.json();
        setData(d);
        setTimeout(() => setFlipped(true), 200);
      }
      setLoading(false);
    }, 1500);
  }

  if (status === "loading") {
    return <div className="text-center py-20 text-mystic-300/70">加载中...</div>;
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <Calendar className="mx-auto text-gold-400 mb-4" size={36} />
        <h1 className="text-2xl font-serif text-mystic-50 mb-3">每日一牌</h1>
        <p className="text-mystic-300/80 mb-6">登录后即可获取每日专属指引</p>
        <Link href="/login?callbackUrl=/daily">
          <Button variant="primary" size="lg">
            <Sparkles size={18} />
            登录开启每日指引
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-mystic-50 mb-2 flex items-center justify-center gap-2">
          <Calendar className="text-gold-400" />
          每日一牌
        </h1>
        <p className="text-mystic-300/80 text-sm">
          {new Date().toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long"
          })}
        </p>
      </div>

      <Card className="text-center py-12">
        {loading ? (
          <ShuffleAnimation />
        ) : data ? (
          <>
            <div className="flex justify-center mb-6">
              <TarotCard
                card={data.card}
                reversed={data.reversed}
                flipped={flipped}
                size="lg"
                onClick={() => setFlipped(true)}
              />
            </div>
            {flipped && (
              <div className="max-w-md mx-auto">
                <h2 className="text-xl font-semibold text-mystic-100 mb-1">
                  {data.card.nameZh}
                  <span
                    className={`ml-2 text-sm ${data.reversed ? "text-amber-400" : "text-emerald-400"}`}
                  >
                    {data.reversed ? "逆位" : "正位"}
                  </span>
                </h2>
                <p className="text-mystic-300/80 text-sm leading-relaxed">
                  {data.reversed ? data.card.meaningDown : data.card.meaningUp}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {(data.reversed ? data.card.keywordsDown : data.card.keywordsUp).map(
                    (k, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-full bg-mystic-900/60 border border-mystic-700/40 text-xs text-mystic-200"
                      >
                        {k}
                      </span>
                    )
                  )}
                </div>
                <Link href={`/encyclopedia/${data.card.id}`}>
                  <Button variant="ghost" size="sm" className="mt-6">
                    查看牌意详情
                  </Button>
                </Link>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="text-mystic-300/80 mb-6">点击下方按钮，获取今日专属指引</p>
            <Button variant="primary" size="lg" onClick={drawToday}>
              <Sparkles size={18} />
              抽取今日之牌
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
