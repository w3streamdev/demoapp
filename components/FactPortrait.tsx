import type { Category } from "@/lib/facts";

const PALETTES: Record<Category, [string, string]> = {
  music: ["#ff2d87", "#7b2ff7"],
  film: ["#1f1c2c", "#928dab"],
  sports: ["#0f9b8e", "#0b3866"],
  classic: ["#3a2c1a", "#b06a2c"],
  other: ["#2b2b2b", "#5c5c5c"],
};

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * A full-bleed "portrait" tile. We don't ship scraped celeb photos in the seed
 * data, so this renders a deterministic tabloid-style gradient with the
 * celebrity's initials. Swap in licensed images via `imageUrl` later.
 */
export function FactPortrait({
  celebrity,
  category,
  className = "",
}: {
  celebrity: string;
  category: Category;
  className?: string;
}) {
  const [a, b] = PALETTES[category] ?? PALETTES.other;
  const angle = hash(celebrity) % 360;
  return (
    <div
      aria-hidden
      className={`absolute inset-0 ${className}`}
      style={{ background: `linear-gradient(${angle}deg, ${a}, ${b})` }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="headline text-white/15 text-[42vw] sm:text-[22rem] leading-none select-none">
          {initials(celebrity)}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
    </div>
  );
}
