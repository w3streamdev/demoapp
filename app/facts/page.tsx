import type { Metadata } from "next";
import { FactFlow } from "@/components/FactFlow";
import { getTenFacts } from "@/lib/facts";

export const metadata: Metadata = {
  title: "The 10 facts",
  description: "Swipe through ten strange, sourced celebrity facts.",
};

export default async function FactsPage({
  searchParams,
}: {
  searchParams: Promise<{ seed?: string }>;
}) {
  const { seed: seedParam } = await searchParams;
  const parsed = seedParam ? Number(seedParam) : NaN;
  const { seed, facts } = getTenFacts(Number.isFinite(parsed) ? parsed : undefined);
  return <FactFlow key={seed} facts={facts} seed={seed} />;
}
