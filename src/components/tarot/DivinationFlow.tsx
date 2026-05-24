"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Sparkles, Save, RotateCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Textarea, Label } from "@/components/ui/Input";
import { ShuffleAnimation } from "./ShuffleAnimation";
import { SpreadLayout } from "./SpreadLayout";
import { TarotCard } from "./TarotCard";
import type { SpreadDefinition } from "@/lib/tarot/spreads";
import type { DrawnCard } from "@/lib/tarot/draw";

type Step = "ask" | "shuffle" | "draw" | "interpret" | "done";

interface Props {
  spread: SpreadDefinition;
}

export function DivinationFlow({ spread }: Props) {
  const { data: session } = useSession();
  const [step, setStep] = useState<Step>("ask");
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [flippedSet, setFlippedSet] = useState<Set<number>>(new Set());
  const [interpretation, setInterpretation] = useState("");
  const [interpreting, setInterpreting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const allFlipped = drawn ? flippedSet.size >= drawn.length : false;

  async function handleStart() {
    if (question.trim().length < 4) {
      setError("请输入更具体的问题（至少 4 个字符）");
      return;
    }
    setError(null);
    setStep("shuffle");

    // 模拟洗牌动画
    setTimeout(async () => {
      try {
        const res = await fetch("/api/divination/draw", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ spreadSlug: spread.slug, question })
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error ?? "抽牌失败");
        }
        const data = await res.json();
        setDrawn(data.drawn);
        setStep("draw");
      } catch (e: any) {
        setError(e.message);
        setStep("ask");
      }
    }, 1800);
  }

  function handleFlip(i: number) {
    setFlippedSet((prev) => new Set(prev).add(i));
  }

  function handleFlipAll() {
    if (!drawn) return;
    setFlippedSet(new Set(drawn.map((_, i) => i)));
  }

  async function handleInterpret() {
    if (!drawn) return;
    setInterpreting(true);
    setStep("interpret");
    setInterpretation("");

    try {
      const res = await fetch("/api/divination/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spreadSlug: spread.slug,
          question,
          drawn: drawn.map((d) => ({
            cardId: d.cardId,
            position: d.position,
            reversed: d.reversed
          }))
        })
      });
      if (!res.ok) throw new Error("AI 解读请求失败");
      if (!res.body) throw new Error("无返回流");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        setInterpretation(buffer);
      }
      setStep("done");
    } catch (e: any) {
      setError(e.message);
      setStep("draw");
    } finally {
      setInterpreting(false);
    }
  }

  async function handleSave() {
    if (!drawn) return;
    if (!session) {
      setError("请先登录后再保存占卜结果");
      return;
    }
    try {
      const res = await fetch("/api/readings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spreadSlug: spread.slug,
          question,
          drawn: drawn.map((d) => ({
            cardId: d.cardId,
            position: d.position,
            reversed: d.reversed
          })),
          aiInterpret: interpretation
        })
      });
      if (!res.ok) throw new Error("保存失败");
      setSaved(true);
    } catch (e: any) {
      setError(e.message);
    }
  }

  function handleReset() {
    setStep("ask");
    setQuestion("");
    setDrawn(null);
    setFlippedSet(new Set());
    setInterpretation("");
    setError(null);
    setSaved(false);
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-900/30 border border-red-700/50 text-red-300 text-sm">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Step 1: 提问 */}
      {step === "ask" && (
        <Card>
          <Label htmlFor="question">请输入你想咨询的问题</Label>
          <Textarea
            id="question"
            placeholder="例如：我和现在的伴侣关系会如何发展？这次跳槽机会是否值得把握？"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={200}
            rows={4}
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-mystic-400/70">{question.length} / 200</span>
            <Button onClick={handleStart} variant="primary" size="lg">
              <Sparkles size={18} />
              开始洗牌
            </Button>
          </div>
          <p className="text-xs text-mystic-400/60 mt-4 leading-relaxed">
            💡 提示：问题越聚焦，解读越精准。请避免「是/否」式提问，多用开放式问题。
          </p>
        </Card>
      )}

      {/* Step 2: 洗牌 */}
      {step === "shuffle" && (
        <Card className="text-center py-16">
          <ShuffleAnimation />
          <p className="mt-8 text-mystic-200/80 font-serif text-lg">
            正在为你洗牌，请保持心境平和...
          </p>
        </Card>
      )}

      {/* Step 3 & 4: 抽牌 + 解读 */}
      {(step === "draw" || step === "interpret" || step === "done") && drawn && (
        <>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-mystic-300/70">你的提问</div>
                <div className="text-mystic-100 font-medium">{question}</div>
              </div>
              {!allFlipped && (
                <Button variant="outline" size="sm" onClick={handleFlipAll}>
                  全部翻开
                </Button>
              )}
            </div>

            <SpreadLayout
              spread={spread}
              drawn={drawn}
              flippedSet={flippedSet}
              onFlip={handleFlip}
            />

            {!allFlipped && (
              <p className="text-center text-sm text-mystic-300/70 mt-4">
                点击牌面或「全部翻开」按钮，开启你的解读
              </p>
            )}

            {allFlipped && step === "draw" && (
              <div className="flex justify-center mt-6">
                <Button variant="primary" size="lg" onClick={handleInterpret}>
                  <Sparkles size={18} />
                  开启 AI 深度解读
                </Button>
              </div>
            )}
          </Card>

          {/* 抽到的牌列表 */}
          {allFlipped && (
            <Card>
              <h3 className="text-lg font-semibold text-mystic-100 mb-4">抽到的牌</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {drawn.map((d, i) => (
                  <div key={i} className="flex gap-3 p-3 rounded-xl bg-ink-950/40">
                    <div className="shrink-0">
                      <TarotCard card={d.card} reversed={d.reversed} flipped size="sm" showName={false} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-mystic-400/70">{spread.positions[i].nameZh}</div>
                      <div className="text-mystic-100 font-medium">
                        {d.card.nameZh}
                        <span
                          className={`ml-1.5 text-xs ${d.reversed ? "text-amber-400" : "text-emerald-400"}`}
                        >
                          {d.reversed ? "逆" : "正"}
                        </span>
                      </div>
                      <div className="text-xs text-mystic-300/70 mt-1 line-clamp-3">
                        {(d.reversed ? d.card.keywordsDown : d.card.keywordsUp).join(" · ")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* AI 解读 */}
          {(step === "interpret" || step === "done") && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-mystic-100 flex items-center gap-2">
                  <Sparkles size={18} className="text-gold-400" />
                  AI 深度解读
                  {interpreting && (
                    <span className="text-xs text-mystic-400/70 animate-pulse">生成中...</span>
                  )}
                </h3>
                {step === "done" && session && !saved && (
                  <Button variant="secondary" size="sm" onClick={handleSave}>
                    <Save size={14} />
                    保存到历史
                  </Button>
                )}
                {saved && (
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    ✓ 已保存
                  </span>
                )}
              </div>

              {interpretation ? (
                <div className="prose-mystic">
                  <MarkdownLite text={interpretation} />
                </div>
              ) : (
                <div className="text-mystic-400/70 text-sm">解读即将开始...</div>
              )}

              {step === "done" && (
                <div className="mt-6 flex flex-wrap gap-3 pt-6 border-t border-mystic-800/40">
                  <Button variant="outline" onClick={handleReset}>
                    <RotateCw size={16} />
                    再来一次
                  </Button>
                  {!session && (
                    <Link href="/login">
                      <Button variant="ghost">
                        登录以保存历史
                      </Button>
                    </Link>
                  )}
                </div>
              )}
            </Card>
          )}
        </>
      )}
    </div>
  );
}

/**
 * 极简 Markdown 渲染器（无第三方依赖）
 * 仅支持 ## h2, ### h3, > 引用, **加粗**, *斜体*, 列表, 段落
 */
function MarkdownLite({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let buffer: string[] = [];
  let inList: "ul" | "ol" | null = null;

  const flushParagraph = () => {
    if (buffer.length) {
      blocks.push(
        <p key={`p-${blocks.length}`} dangerouslySetInnerHTML={{ __html: inline(buffer.join(" ")) }} />
      );
      buffer = [];
    }
  };
  const flushList = (items: string[]) => {
    if (!items.length) return;
    const Tag = inList === "ol" ? "ol" : "ul";
    blocks.push(
      <Tag key={`l-${blocks.length}`}>
        {items.map((it, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: inline(it) }} />
        ))}
      </Tag>
    );
  };

  let listBuf: string[] = [];
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.startsWith("## ")) {
      flushParagraph();
      flushList(listBuf);
      listBuf = [];
      inList = null;
      blocks.push(<h2 key={`h2-${blocks.length}`}>{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      flushParagraph();
      flushList(listBuf);
      listBuf = [];
      inList = null;
      blocks.push(<h3 key={`h3-${blocks.length}`}>{line.slice(4)}</h3>);
    } else if (line.startsWith("> ")) {
      flushParagraph();
      flushList(listBuf);
      listBuf = [];
      inList = null;
      blocks.push(
        <blockquote key={`q-${blocks.length}`} dangerouslySetInnerHTML={{ __html: inline(line.slice(2)) }} />
      );
    } else if (/^\d+\.\s/.test(line)) {
      flushParagraph();
      if (inList !== "ol") {
        flushList(listBuf);
        listBuf = [];
        inList = "ol";
      }
      listBuf.push(line.replace(/^\d+\.\s/, ""));
    } else if (/^[-*]\s/.test(line)) {
      flushParagraph();
      if (inList !== "ul") {
        flushList(listBuf);
        listBuf = [];
        inList = "ul";
      }
      listBuf.push(line.slice(2));
    } else if (line === "---") {
      flushParagraph();
      flushList(listBuf);
      listBuf = [];
      inList = null;
      blocks.push(<hr key={`hr-${blocks.length}`} />);
    } else if (line === "") {
      flushParagraph();
      flushList(listBuf);
      listBuf = [];
      inList = null;
    } else {
      if (inList) {
        flushList(listBuf);
        listBuf = [];
        inList = null;
      }
      buffer.push(line);
    }
  }
  flushParagraph();
  flushList(listBuf);

  return <>{blocks}</>;
}

function inline(s: string): string {
  // 注意：内容来自我方 LLM 输出，按需先简单转义 HTML
  const escaped = s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}
