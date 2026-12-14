import { renderOgImage } from "../renderOgImage";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    accent: "amber",
    eyebrow: "RAG · Local LLM · Verification",
    topRight: "Case Study · Berke Tüylek",
    title: [[["Local ", false], ["Verified", true], [" RAG", false]]],
    subtitle: "Grounded AI Answering System",
    chips: ["Retrieve", "Generate", "Verify"],
    chipArrows: true,
    metric: {
      value: "96.67%",
      label: "accuracy · 30-question held-out test set",
    },
  });
}
