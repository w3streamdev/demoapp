import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { getAllFacts } from "@/lib/facts";

export default function HomePage() {
  const count = getAllFacts().length;
  return (
    <main className="min-h-dvh flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs sm:text-sm mb-6">
          Tabloid-grade trivia · all sourced
        </p>
        <h1 className="headline text-6xl sm:text-8xl md:text-9xl max-w-5xl">
          10 Strange
          <br />
          Celebrity Facts
        </h1>
        <p className="mt-6 text-lg sm:text-xl max-w-xl opacity-80">
          Weird, surprising, occasionally unhinged — but every single one has a
          receipt. Pulled fresh from a pool of {count}+.
        </p>
        <CtaButton
          href="/facts"
          event="cta_click"
          props={{ location: "home_hero" }}
          className="mt-10 inline-block bg-accent text-white headline text-2xl sm:text-3xl px-10 py-5 hover:scale-[1.03] active:scale-100 transition-transform"
        >
          Show me 10 strange facts →
        </CtaButton>
        <div className="mt-8 flex gap-6 text-sm uppercase tracking-widest font-bold opacity-60">
          <Link href="/today" className="hover:opacity-100 hover:text-accent">
            Fact of the day
          </Link>
          <Link href="/about" className="hover:opacity-100 hover:text-accent">
            About
          </Link>
        </div>
      </div>
      <footer className="px-6 py-6 text-center text-xs opacity-50">
        Made for boredom in checkout lines. Facts cite reputable publications —
        no urban legends.
      </footer>
    </main>
  );
}
