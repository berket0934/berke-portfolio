// "How I evaluate" principles shown on the home page.
// Every evidence line is backed by the linked project's code, results files or report.

export type EvaluationPrinciple = {
  title: string;
  evidence: string;
  project: { title: string; slug: string };
};

export const evaluationPrinciples: EvaluationPrinciple[] = [
  {
    title: "Tune on one set, report on another",
    evidence:
      "The RAG system reached 100% on its development set. The reported result comes from a separate, held-out test set of 30 questions: 96.67%.",
    project: { title: "Local Verified RAG", slug: "local-verified-rag" },
  },
  {
    title: "Read the errors, not just the score",
    evidence:
      "The one held-out false positive was a claim that was supported by the source but didn't answer the question. That single error defined the next problem to solve: answer relevance.",
    project: { title: "Local Verified RAG", slug: "local-verified-rag" },
  },
  {
    title: "Measure before adding complexity",
    evidence:
      "Adding reasoning logic in V3 and V4 reduced development-set accuracy from 90.91% to 72.73% and 77.27%. I returned to V2 rather than keeping complexity that made the system less reliable.",
    project: { title: "Local Verified RAG", slug: "local-verified-rag" },
  },
  {
    title: "Keep the future out of the features",
    evidence:
      "Rolling statistics are shifted by one match, so no match is evaluated with features that include its own result.",
    project: { title: "Football xG Analytics", slug: "football-xg-analytics" },
  },
  {
    title: "Report what matters, and say what it isn't",
    evidence:
      "HeartRisk reports recall alongside accuracy. Its results are experimental and do not establish clinical validity or make it a medical diagnostic tool.",
    project: { title: "HeartRisk AI", slug: "heart-risk-ai" },
  },
];
