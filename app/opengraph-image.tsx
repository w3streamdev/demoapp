import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "10 Strange Celebrity Facts";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#faf7f2",
          color: "#0a0a0a",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#ff2d87",
            fontSize: 28,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 8,
            marginBottom: 24,
          }}
        >
          Tabloid-grade trivia · all sourced
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 130,
            fontWeight: 800,
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          10 Strange Celebrity Facts
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            marginTop: 28,
            opacity: 0.75,
          }}
        >
          Weird, surprising, occasionally unhinged — every one has a receipt.
        </div>
      </div>
    ),
    size,
  );
}
