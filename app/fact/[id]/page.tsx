import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FactCard } from "@/components/FactCard";
import { ShareButtons } from "@/components/ShareButtons";
import { getAllFacts, getFactById } from "@/lib/facts";

export function generateStaticParams() {
  return getAllFacts().map((f) => ({ id: f.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const fact = getFactById(id);
  if (!fact) return { title: "Fact not found" };
  const title = `${fact.celebrity} — strange but true`;
  return {
    title,
    description: fact.fact,
    openGraph: { title, description: fact.fact, type: "article" },
    twitter: { card: "summary_large_image", title, description: fact.fact },
  };
}

export default async function FactPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fact = getFactById(id);
  if (!fact) notFound();

  return (
    <main className="min-h-dvh flex flex-col">
      <div className="px-4 pt-3">
        <Link href="/" className="text-accent font-bold uppercase tracking-widest text-xs">
          ← Home
        </Link>
      </div>
      <div className="relative flex-1 min-h-[70dvh]">
        <FactCard fact={fact} eyebrow="One strange fact" showSourceLink={false} />
      </div>
      <div className="px-6 sm:px-10 py-6 flex flex-wrap items-center gap-4 justify-between">
        <ShareButtons
          context="fact_permalink"
          url={`/fact/${fact.id}`}
          text={`${fact.celebrity}: ${fact.fact}`}
        />
        <Link
          href="/facts"
          className="headline text-xl bg-accent text-white px-6 py-3 hover:scale-105 transition-transform"
        >
          Show me 10 more →
        </Link>
      </div>
    </main>
  );
}
