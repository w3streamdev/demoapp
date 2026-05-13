import { ImageResponse } from "next/og";
import { CATEGORY_LABELS, getAllFacts, getFactById } from "@/lib/facts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "A strange but true celebrity fact";

export function generateStaticParams() {
  return getAllFacts().map((f) => ({ id: f.id }));
}

const GRADIENTS: Record<string, string> = {
  music: "linear-gradient(135deg, #ff2d87, #7b2ff7)",
  film: "linear-gradient(135deg, #1f1c2c, #928dab)",
  sports: "linear-gradient(135deg, #0f9b8e, #0b3866)",
  classic: "linear-gradient(135deg, #3a2c1a, #b06a2c)",
  other: "linear-gradient(135deg, #2b2b2b, #5c5c5c)",
};

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fact = getFactById(id);

  if (!fact) {
    return new ImageResponse(
      (
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            background: "#0a0a0a",
            color: "white",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
          }}
        >
          10 Strange Celebrity Facts
        </div>
      ),
      size,
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          width: "100%",
          height: "100%",
          backgroundImage: GRADIENTS[fact.category] ?? GRADIENTS.other,
          padding: 70,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              background: "#ff2d87",
              color: "white",
              fontSize: 24,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 4,
              padding: "8px 16px",
            }}
          >
            {CATEGORY_LABELS[fact.category]}
          </div>
          <div
            style={{
              display: "flex",
              color: "rgba(255,255,255,0.8)",
              fontSize: 24,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 4,
            }}
          >
            Strange but true
          </div>
        </div>
        <div
          style={{
            display: "flex",
            color: "white",
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.05,
            marginTop: 18,
          }}
        >
          {fact.celebrity}
        </div>
        <div
          style={{
            display: "flex",
            color: "white",
            fontSize: 40,
            fontWeight: 600,
            lineHeight: 1.25,
            marginTop: 18,
            maxWidth: 1000,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {fact.fact.length > 200 ? fact.fact.slice(0, 197) + "…" : fact.fact}
        </div>
        <div
          style={{
            display: "flex",
            color: "rgba(255,255,255,0.85)",
            fontSize: 24,
            marginTop: 24,
          }}
        >
          10 Strange Celebrity Facts · source: {fact.source.publication}
        </div>
      </div>
    ),
    size,
  );
}
