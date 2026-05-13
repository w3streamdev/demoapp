import type { Metadata } from "next";
import Link from "next/link";
import { FactCard } from "@/components/FactCard";
import { ShareButtons } from "@/components/ShareButtons";
import { getFactOfDay } from "@/lib/facts";

// Re-evaluate the "day" at most once an hour.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const f = getFactOfDay();
  return {
    title: "Fact of the day",
    description: `${f.celebrity}: ${f.fact}`,
    openGraph: {
      title: `Fact of the day — ${f.celebrity}`,
      description: f.fact,
    },
  };
}

export default function TodayPage() {
  const fact = getFactOfDay();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return (
    <main className="min-h-dvh flex flex-col">
      <div className="px-4 pt-3">
        <Link href="/" className="text-accent font-bold uppercase tracking-widest text-xs">
          ← Home
        </Link>
      </div>
      <div className="relative flex-1 min-h-[70dvh]">
        <FactCard fact={fact} eyebrow={`Fact of the day · ${today}`} />
      </div>
      <div className="px-6 sm:px-10 py-6 flex flex-wrap items-center gap-4 justify-between">
        <ShareButtons
          context="today"
          url={`/fact/${fact.id}`}
          text={`Today's strange celebrity fact — ${fact.celebrity}: ${fact.fact}`}
        />
        <Link
          href="/facts"
          className="headline text-xl bg-accent text-white px-6 py-3 hover:scale-105 transition-transform"
        >
          Want 10 more? →
        </Link>
      </div>
    </main>
  );
}
