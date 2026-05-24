import { notFound } from "next/navigation";
import { getSpreadBySlug, SPREADS } from "@/lib/tarot/spreads";
import { DivinationFlow } from "@/components/tarot/DivinationFlow";

export function generateStaticParams() {
  return SPREADS.map((s) => ({ spread: s.slug }));
}

export function generateMetadata({ params }: { params: { spread: string } }) {
  const spread = getSpreadBySlug(params.spread);
  return { title: spread?.nameZh ?? "占卜" };
}

export default function DivinationSpreadPage({ params }: { params: { spread: string } }) {
  const spread = getSpreadBySlug(params.spread);
  if (!spread) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-mystic-50 mb-2">
          {spread.nameZh}
        </h1>
        <p className="text-mystic-300/80 max-w-xl mx-auto">{spread.description}</p>
      </div>

      <DivinationFlow spread={spread} />
    </div>
  );
}
