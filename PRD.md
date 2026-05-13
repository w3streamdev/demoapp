# PRD: 10 Strange Celebrity Facts

**Owner:** TD
**Status:** Draft
**Target ship:** ~1 weekend

---

## 1. Summary

A single-page Next.js app that serves up 10 weird, surprising, or genuinely odd facts about celebrities. Lightweight, fast, shareable. Users land, scroll/swipe through 10 facts, and either bounce or hit "Show me 10 more."

## 2. Goals

- Ship in a weekend. No backend headaches.
- Be genuinely entertaining — facts should make people screenshot and share, not yawn.
- Optimize for mobile-first scroll/swipe consumption.
- Built-in virality loop (share buttons, "guess the celeb" tease).

## 3. Non-goals

- User accounts / auth
- Comments or social feed
- Editorial CMS (facts are seeded or AI-generated, not human-curated through a dashboard)
- Real-time data, news, anything time-sensitive

## 4. Target user

Anyone bored on their phone in a checkout line. Skews casual, ages 16–45. Probably arrived via TikTok, Reddit, or a shared link.

## 5. Core experience

**The 10 facts flow:**

1. Land on hero — bold title, "Show me 10 strange facts" CTA.
2. Tap CTA → reveals card stack (one fact per card, swipeable on mobile, vertical scroll on desktop).
3. Each card shows: celebrity name, photo, the fact, a source link or citation.
4. After card 10, end screen: "Want 10 more?" + share buttons (X, copy link, Instagram story image).

**Optional twist (consider for v1):** Each card starts hidden — "A famous singer once ___" — tap to reveal the celeb. Adds guessing-game stickiness.

## 6. Requirements

### Must have

- 10-card flow rendered as the primary experience
- Mobile-first responsive design (swipe gestures on touch, click/scroll on desktop)
- At least 50 facts in the seed pool so reloading feels fresh
- Share-to-social with auto-generated OG image per fact (Next.js `@vercel/og` or `next/og`)
- Source citation on each fact (URL + publication name)
- Basic analytics (PostHog or Plausible) — track CTA clicks, completions, shares

### Nice to have

- Categories (musicians / actors / athletes / classic Hollywood)
- "Tap to reveal" guessing mode toggle
- Daily-rotating "fact of the day" route at `/today`
- Light/dark theme

### Out of scope (v1)

- Auth, profiles, saved facts
- User submissions
- Native mobile app

## 7. Content / data

**Source options — pick one:**

| Option | Pros | Cons |
|---|---|---|
| Hand-curated JSON seed (50–100 facts) | Quality control, no API cost, ships fastest | Static; needs manual refills |
| LLM-generated on-demand (Claude/GPT API) | Infinite content, dynamic | Hallucination risk on celeb facts — needs source verification step |
| Hybrid: LLM drafts → manual review → static JSON | Best quality | Slower content pipeline |

**Recommendation:** Start with hybrid. Have an LLM draft 100 candidates with sources, manually verify, ship as `/data/facts.json`. Iterate to dynamic later if traffic warrants it.

**Fact schema:**
```ts
type Fact = {
  id: string;
  celebrity: string;
  category: 'music' | 'film' | 'sports' | 'classic' | 'other';
  fact: string;           // the strange fact, 1–2 sentences
  hook?: string;          // optional "guess who" version
  source: { url: string; publication: string };
  imageUrl: string;       // celeb photo, licensed or public domain
}
```

## 8. Tech stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind
- **Animation:** Framer Motion for card transitions / swipe
- **OG images:** `next/og`
- **Hosting:** Vercel
- **Analytics:** PostHog (free tier) or Plausible
- **Image source:** Unsplash / Wikimedia Commons (avoid licensing landmines)

## 9. Pages / routes

- `/` — landing + CTA
- `/facts` — the 10-card flow (or render in modal on `/`)
- `/today` — single rotating daily fact (nice-to-have)
- `/fact/[id]` — individual fact page for share links (OG image lives here)
- `/about` — one-paragraph "what is this" + source policy

## 10. Design notes

- Bold, almost tabloid-y typography on hero. Think *People Magazine* meets a Twitter screenshot.
- Cards: full-bleed celeb photo with the fact overlaid in heavy type. High contrast.
- One color accent (something punchy — hot pink or electric yellow) against neutral background.
- Swipe indicator on first card so users learn the gesture.

## 11. Risks

- **Defamation / accuracy:** "Strange facts" must be sourced. No urban legends presented as fact. Every fact links to a reputable publication.
- **Image rights:** Stick to Wikimedia/public domain or properly licensed sources. No random Google Image scrapes.
- **AI hallucination:** If using LLM-generated content, every fact gets human review before shipping. Non-negotiable.

## 12. Success metrics (v1)

- 10-card completion rate > 40% of CTA clicks
- Share rate > 5% of completions
- Time on site > 90 seconds median
- Return visitors > 15% within 7 days

## 13. Milestones

| Day | Deliverable |
|---|---|
| 1 | Scaffold, fact JSON seeded (~30 facts), basic card UI |
| 2 | Swipe gestures, OG image generation, share buttons, polish, deploy |

---

**Open questions:**
- Tap-to-reveal vs straight reveal — A/B or pick one?
- Categories at launch, or come back to it?
- Do we want a "submit a fact" form even in v1, just for engagement?
