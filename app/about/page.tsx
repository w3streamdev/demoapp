import type { Metadata } from "next";
import Link from "next/link";
import { getAllFacts } from "@/lib/facts";

export const metadata: Metadata = {
  title: "About",
  description: "What this is, and where the facts come from.",
};

export default function AboutPage() {
  const count = getAllFacts().length;
  return (
    <main className="min-h-dvh px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-accent font-bold uppercase tracking-widest text-xs">
        ← Back
      </Link>
      <h1 className="headline text-5xl sm:text-7xl mt-6 mb-8">About</h1>
      <div className="space-y-5 text-lg leading-relaxed opacity-90">
        <p>
          <strong>10 Strange Celebrity Facts</strong> is exactly what it sounds
          like: a small pile of weird, surprising, occasionally unhinged facts
          about famous people — served ten at a time, built for a phone, made to
          be screenshotted.
        </p>
        <p>
          <strong>Source policy:</strong> every fact links to a reputable
          publication. No urban legends presented as fact, no &ldquo;I read it
          somewhere.&rdquo; If we can&apos;t source it, it doesn&apos;t ship. The
          seed pool currently holds {count}+ facts, and you get a fresh shuffle
          every time you ask for more.
        </p>
        <p>
          <strong>Images:</strong> the card art is generated, not scraped — we
          don&apos;t ship random photos with murky rights. Licensed portraits
          may come later.
        </p>
        <p>
          Spotted something wrong? That&apos;s a bug. The whole point is that
          these are <em>true</em>.
        </p>
      </div>
      <div className="mt-10 flex gap-6 text-sm uppercase tracking-widest font-bold opacity-60">
        <Link href="/facts" className="hover:opacity-100 hover:text-accent">
          Show me 10 facts
        </Link>
        <Link href="/today" className="hover:opacity-100 hover:text-accent">
          Fact of the day
        </Link>
      </div>
    </main>
  );
}
