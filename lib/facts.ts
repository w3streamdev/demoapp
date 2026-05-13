import factsData from "@/data/facts.json";

export type Category = "music" | "film" | "sports" | "classic" | "other";

export type Fact = {
  id: string;
  celebrity: string;
  category: Category;
  fact: string;
  hook?: string;
  source: { url: string; publication: string };
  imageUrl?: string;
};

export const CATEGORY_LABELS: Record<Category, string> = {
  music: "Music",
  film: "Film & TV",
  sports: "Sports",
  classic: "Classic Hollywood",
  other: "Other",
};

export const FACTS: Fact[] = factsData as Fact[];

const TEN = 10;

export function getAllFacts(): Fact[] {
  return FACTS;
}

export function getFactById(id: string): Fact | undefined {
  return FACTS.find((f) => f.id === id);
}

// Deterministic shuffle so server and client agree given the same seed.
function mulberry32(seed: number): () => number {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getTenFacts(seed?: number): { seed: number; facts: Fact[] } {
  const s = seed ?? Math.floor(Math.random() * 1_000_000);
  return { seed: s, facts: shuffle(FACTS, s).slice(0, TEN) };
}

export function getFactOfDay(date = new Date()): Fact {
  const dayNumber = Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) /
      86_400_000,
  );
  return FACTS[dayNumber % FACTS.length];
}

export function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  );
}
