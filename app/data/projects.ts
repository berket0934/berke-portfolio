export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** Path under /public. Projects without an image use `pipeline` instead. */
  image?: string;
  imageAlt?: string;
  /** Text-based visual shown when there is no image, e.g. a pipeline. */
  pipeline?: { label: string; steps: string[] };
  /** Verified results only. Leave empty if none. */
  metrics?: ProjectMetric[];
  /** Shown in place of metrics when a project has none. */
  highlight?: string;
  // Optional accent colour for a card that should stand out.
  accent?: "amber";
};

export const projects: Project[] = [
  {
    slug: "human-motion-recognition",
    title: "Human Motion Recognition",
    description:
      "Deep learning-based human activity recognition system using multichannel IMU sensor data and a 1D convolutional neural network.",
    tags: ["1D CNN", "MATLAB", "IMU"],
    image: "/projects/human-motion.png",
    imageAlt: "Human Motion Recognition project",
    metrics: [
      { value: "96.74%", label: "Accuracy" },
      { value: "0.92", label: "F1 Score" },
    ],
  },
  {
    slug: "heart-risk-ai",
    title: "HeartRisk AI",
    description:
      "Deep neural network for heart disease risk prediction using clinical patient data and structured preprocessing techniques.",
    tags: ["TensorFlow", "Keras", "Scikit-learn", "Python"],
    image: "/projects/heart-risk.png",
    imageAlt: "HeartRisk AI project",
    metrics: [
      { value: "87%", label: "Accuracy" },
      { value: "88%", label: "Recall" },
    ],
  },
  {
    slug: "football-xg-analytics",
    title: "Football xG Analytics",
    description:
      "Football analytics project using expected goals, rolling team performance and statistical filtering to identify high-scoring match candidates.",
    tags: ["Python", "Pandas", "Web Scraping", "xG Analytics"],
    image: "/projects/football-xg.png",
    imageAlt: "Football xG Analytics project",
    highlight: "Statistical Modeling · Sports Analytics",
  },
  {
    slug: "local-verified-rag",
    accent: "amber",
    title: "Local Verified RAG",
    description:
      "Fully local Retrieval-Augmented Generation system combining semantic retrieval, structured claim generation, evidence filtering and NLI-based verification to produce grounded answers.",
    tags: ["RAG", "Qwen2.5", "DeBERTa", "Python"],
    pipeline: { label: "RAG Pipeline", steps: ["Retrieve", "Generate", "Verify"] },
    metrics: [
      { value: "96.67%", label: "Held-Out Accuracy" },
      { value: "96.77%", label: "F1 Score" },
    ],
  },
];
