"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Fact } from "@/lib/facts";
import { CATEGORY_LABELS } from "@/lib/facts";
import { FactPortrait } from "./FactPortrait";
import { CategoryBadge } from "./FactCard";
import { ShareButtons } from "./ShareButtons";
import { track } from "./Analytics";

export function FactFlow({ facts, seed }: { facts: Fact[]; seed: number }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0); // 0..facts.length (last index = end screen)
  const [revealMode, setRevealMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const total = facts.length;
  const seenComplete = useRef(false);

  useEffect(() => {
    track("flow_start", { seed, count: total });
  }, [seed, total]);

  useEffect(() => {
    if (active === total && !seenComplete.current) {
      seenComplete.current = true;
      track("flow_complete", { seed, count: total });
    }
    if (active < total) track("card_view", { index: active, id: facts[active]?.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-card-index]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.6) {
            const i = Number((e.target as HTMLElement).dataset.cardIndex);
            setActive(i);
          }
        }
      },
      { root, threshold: [0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [facts]);

  const reveal = (f: Fact) => {
    setRevealed((r) => ({ ...r, [f.id]: true }));
    track("reveal_click", { id: f.id });
  };

  const reshuffle = () => {
    track("cta_click", { location: "end_screen_more" });
    const next = Math.floor(Math.random() * 1_000_000);
    router.push(`/facts?seed=${next}`);
  };

  const scrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const progress = Math.min(active + 1, total);

  return (
    <div className="relative h-dvh w-full bg-black text-white">
      {/* top bar */}
      <div className="fixed top-0 inset-x-0 z-30 px-4 pt-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="headline text-lg shrink-0 hover:text-accent">
            ✕
          </Link>
          <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${(progress / total) * 100}%` }}
            />
          </div>
          <span className="text-xs font-bold tabular-nums shrink-0 w-12 text-right">
            {active >= total ? `${total}/${total}` : `${progress}/${total}`}
          </span>
          <button
            onClick={() => {
              setRevealMode((v) => !v);
              track("reveal_mode_toggle", { on: !revealMode });
            }}
            className={`shrink-0 text-[10px] font-bold uppercase tracking-widest px-2 py-1 border ${
              revealMode ? "bg-accent border-accent" : "border-white/40"
            }`}
            title="Hide the celebrity name until you tap"
          >
            Guess mode
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="h-dvh w-full overflow-y-scroll no-scrollbar snap-y-mandatory"
      >
        {facts.map((f, i) => {
          const isHidden = revealMode && !revealed[f.id];
          return (
            <section
              key={f.id}
              data-card-index={i}
              className="snap-card relative h-dvh w-full flex flex-col justify-end overflow-hidden"
            >
              <FactPortrait celebrity={f.celebrity} category={f.category} />

              {/* swipe hint on first card */}
              {i === 0 && active === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: [8, 0, 8] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none"
                >
                  <div className="text-white/80 text-sm font-bold uppercase tracking-widest">
                    Swipe up
                  </div>
                  <div className="text-white/80 text-2xl">↑</div>
                </motion.div>
              ) : null}

              <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <CategoryBadge category={f.category} />
                  <span className="text-white/60 text-xs font-bold uppercase tracking-widest">
                    #{i + 1}
                  </span>
                </div>

                {isHidden ? (
                  <div>
                    <p className="text-white text-xl sm:text-3xl font-medium leading-snug mb-6">
                      {f.hook ?? `A famous name from ${CATEGORY_LABELS[f.category]}…`}
                    </p>
                    <button
                      onClick={() => reveal(f)}
                      className="bg-white text-black headline text-xl px-6 py-3 hover:scale-105 active:scale-100 transition-transform"
                    >
                      Tap to reveal
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ root: containerRef, amount: 0.6, once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="headline text-white text-3xl sm:text-5xl mb-3">
                      {f.celebrity}
                    </h2>
                    <p className="text-white text-lg sm:text-2xl font-medium leading-snug drop-shadow">
                      {f.fact}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-white/70 text-sm">
                      <span>
                        Source:{" "}
                        <a
                          href={f.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-accent decoration-2 underline-offset-2 hover:text-white"
                        >
                          {f.source.publication}
                        </a>
                      </span>
                      <Link
                        href={`/fact/${f.id}`}
                        className="underline decoration-white/40 underline-offset-2 hover:text-white"
                      >
                        permalink
                      </Link>
                    </div>
                    <div className="mt-4">
                      <ShareButtons
                        compact
                        context="flow_card"
                        url={`/fact/${f.id}`}
                        text={`${f.celebrity}: ${f.fact}`}
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </section>
          );
        })}

        {/* end screen */}
        <section
          data-card-index={total}
          className="snap-card relative h-dvh w-full flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-zinc-900 to-black"
        >
          <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
            That&apos;s 10.
          </p>
          <h2 className="headline text-5xl sm:text-7xl mb-4">Want 10 more?</h2>
          <p className="opacity-70 max-w-md mb-8">
            Fresh batch, same standards — every fact still has a source.
          </p>
          <button
            onClick={reshuffle}
            className="bg-accent text-white headline text-2xl sm:text-3xl px-10 py-5 hover:scale-105 active:scale-100 transition-transform"
          >
            Show me 10 more →
          </button>
          <div className="mt-8">
            <ShareButtons
              context="end_screen"
              url="/"
              text="10 strange (but sourced) celebrity facts:"
            />
          </div>
          <div className="mt-8 flex gap-6 text-xs uppercase tracking-widest font-bold opacity-60">
            <button onClick={scrollToTop} className="hover:opacity-100 hover:text-accent">
              ↑ Start over
            </button>
            <Link href="/today" className="hover:opacity-100 hover:text-accent">
              Fact of the day
            </Link>
            <Link href="/about" className="hover:opacity-100 hover:text-accent">
              About
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
