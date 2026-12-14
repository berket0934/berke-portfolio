import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared look for the generated Open Graph images (1200 × 630).
export const ogSize = { width: 1200, height: 630 };

const palettes = {
  blue: {
    dot: "#3b82f6",
    eyebrow: "#3b82f6",
    gradient: "linear-gradient(90deg, #60a5fa, #a855f7)",
    glowTop: "rgba(37, 99, 235, 0.32)",
    glowBottom: "rgba(147, 51, 234, 0.22)",
  },
  amber: {
    dot: "#fbbf24",
    eyebrow: "#fbbf24",
    gradient: "linear-gradient(90deg, #fcd34d, #f59e0b)",
    glowTop: "rgba(245, 158, 11, 0.22)",
    glowBottom: "rgba(217, 119, 6, 0.14)",
  },
};

type OgImageProps = {
  accent: keyof typeof palettes;
  eyebrow: string;
  topRight: string;
  // Title split into lines; [text, highlighted] pieces per line.
  title: [string, boolean][][];
  subtitle?: string;
  footerLeft?: string;
  chips: string[];
  chipArrows?: boolean;
  metric?: { value: string; label: string };
};

export async function renderOgImage(props: OgImageProps) {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Geist-Bold.ttf")),
  ]);
  const p = palettes[props.accent];

  const chips = (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {props.chips.map((chip, i) => (
        <div key={chip} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {props.chipArrows && i > 0 && (
            <div style={{ color: "#4b5563", fontSize: 20 }}>→</div>
          )}
          <div
            style={{
              display: "flex",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 20,
              color: "#d1d5db",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {chip}
          </div>
        </div>
      ))}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#fff",
          fontFamily: "Geist",
          backgroundColor: "#000",
          backgroundImage: `radial-gradient(circle at 12% 0%, ${p.glowTop}, transparent 55%), radial-gradient(circle at 100% 100%, ${p.glowBottom}, transparent 50%)`,
        }}
      >
        <div style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            BT<span style={{ color: p.dot, marginLeft: -3 }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#6b7280" }}>
            {props.topRight}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 6, color: p.eyebrow }}>
            {props.eyebrow.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 22 }}>
            {props.title.map((line, li) => (
              <div
                key={li}
                style={{
                  display: "flex",
                  fontSize: 76,
                  fontWeight: 700,
                  letterSpacing: -2,
                  lineHeight: 1.05,
                }}
              >
                {line.map(([text, highlighted], ti) => (
                  <span
                    key={ti}
                    style={
                      highlighted
                        ? {
                            backgroundImage: p.gradient,
                            backgroundClip: "text",
                            color: "transparent",
                            whiteSpace: "pre",
                          }
                        : { whiteSpace: "pre" }
                    }
                  >
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
          {props.subtitle && (
            <div style={{ display: "flex", fontSize: 30, color: "#9ca3af", marginTop: 18 }}>
              {props.subtitle}
            </div>
          )}
        </div>

        <div style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "flex-end" }}>
          {props.footerLeft ? (
            <div style={{ display: "flex", fontSize: 24, color: "#e5e7eb" }}>
              {props.footerLeft}
            </div>
          ) : (
            chips
          )}
          {props.footerLeft ? (
            chips
          ) : props.metric ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <div style={{ display: "flex", fontSize: 52, fontWeight: 700 }}>
                {props.metric.value}
              </div>
              <div style={{ display: "flex", fontSize: 18, color: "#6b7280" }}>
                {props.metric.label}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
