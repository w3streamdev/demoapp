import Link from "next/link";
import type { Fact } from "@/lib/facts";
import { CATEGORY_LABELS } from "@/lib/facts";
import { FactPortrait } from "./FactPortrait";

export function CategoryBadge({ category }: { category: Fact["category"] }) {
  return (
    <span className="inline-block bg-accent text-white text-xs font-bold uppercase tracking-widest px-2.5 py-1">
      {CATEGORY_LABELS[category]}
    </span>
  );
}

export function FactCard({
  fact,
  eyebrow,
  showSourceLink = true,
}: {
  fact: Fact;
  eyebrow?: string;
  showSourceLink?: boolean;
}) {
  return (
    <article className="relative w-full h-full overflow-hidden flex flex-col justify-end">
      <FactPortrait celebrity={fact.celebrity} category={fact.category} />
      <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
        <div className="flex items-center gap-3 mb-4">
          <CategoryBadge category={fact.category} />
          {eyebrow ? (
            <span className="text-white/70 text-xs font-bold uppercase tracking-widest">
              {eyebrow}
            </span>
          ) : null}
        </div>
        <h2 className="headline text-white text-3xl sm:text-5xl mb-3">
          {fact.celebrity}
        </h2>
        <p className="text-white text-lg sm:text-2xl font-medium leading-snug drop-shadow">
          {fact.fact}
        </p>
        <div className="mt-5 text-white/70 text-sm">
          Source:{" "}
          <a
            href={fact.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent decoration-2 underline-offset-2 hover:text-white"
          >
            {fact.source.publication}
          </a>
          {showSourceLink ? (
            <>
              {" · "}
              <Link
                href={`/fact/${fact.id}`}
                className="underline decoration-white/40 underline-offset-2 hover:text-white"
              >
                permalink
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}
