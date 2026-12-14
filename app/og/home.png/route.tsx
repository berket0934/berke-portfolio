import { renderOgImage } from "../renderOgImage";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    accent: "blue",
    eyebrow: "AI · Agentic AI · Engineering",
    topRight: "berke-portfolio-one.vercel.app",
    title: [
      [["Building AI systems", false]],
      [["you can ", false], ["verify.", true]],
    ],
    footerLeft: "Berke Tüylek",
    chips: ["Applied ML", "Verified RAG", "Agentic AI"],
  });
}
