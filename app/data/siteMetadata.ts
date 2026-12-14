// Site-wide metadata shared by the root layout and the project pages.

export const siteUrl = "https://berke-portfolio-one.vercel.app";
export const siteName = "Berke Tüylek";

export const sharedOpenGraph = {
  siteName,
  locale: "en_US",
  type: "website",
} as const;

export const home = {
  title: "Berke Tüylek | AI & Agentic AI Engineering",
  description:
    "Berke Tüylek builds AI systems you can verify, across applied machine learning, verified RAG and agentic AI. Agentic e-commerce at E-Trink Global, ECE at ITU.",
  ogTitle: "Berke Tüylek · Building AI systems you can verify",
  ogDescription:
    "Applied machine learning, verified RAG and agentic AI work, with case studies that show how each system was built and evaluated.",
  ogImage: {
    url: "/og/home.png",
    width: 1200,
    height: 630,
    alt: "Berke Tüylek · Building AI systems you can verify",
  },
};
