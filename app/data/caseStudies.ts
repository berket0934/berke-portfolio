// Central content for the project case study pages (/projects/[slug]).
// Every page is rendered by app/components/CaseStudy.tsx from this data.

export type Accent = "blue" | "amber";

export type Stat = {
  value: string;
  label: string;
};

export type SplitSection = {
  kind: "split";
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  tintHeading?: boolean;
  compact?: boolean;
};

export type StepsSection = {
  kind: "steps";
  eyebrow: string;
  heading: string;
  steps: { number: string; title: string; description: string }[];
  columns: 3 | "2-3";
};

export type StatsSection = {
  kind: "stats";
  eyebrow: string;
  heading: string;
  headingWidth?: "3xl" | "4xl";
  intro?: string;
  tile: "compact" | "name" | "large";
  columns: "2" | "2-4" | "2-5";
  items: Stat[];
  footnote?: string;
  breakdown?: { title: string; items: Stat[] };
};

export type VersionsSection = {
  kind: "versions";
  eyebrow: string;
  heading: string;
  versions: { version: string; result: string; description: string }[];
};

export type PanelSection = {
  kind: "panel";
  eyebrow: string;
  heading: string;
  headingWidth?: "4xl";
  tintHeading?: boolean;
  text?: string;
  chips?: string[];
  specs?: { label: string; value: string }[];
  specColumns?: 3 | 4;
  metricCards?: { kicker: string; value: string; text: string }[];
  textCards?: { kicker: string; title: string; text: string }[];
};

export type CalloutSection = {
  kind: "callout";
  eyebrow: string;
  heading: string;
  text: string;
};

export type ReflectionSection = {
  kind: "reflection";
  eyebrow: string;
  heading: string;
  limitations: string[];
  learnings: string[];
};

export type CaseStudySection =
  | SplitSection
  | StepsSection
  | StatsSection
  | VersionsSection
  | PanelSection
  | CalloutSection
  | ReflectionSection;

export type CaseStudy = {
  slug: string;
  accent: Accent;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  image?: { src: string; alt: string };
  heroMetrics: Stat[];
  heroMetricsLayout?: "row" | "grid";
  sections: CaseStudySection[];
  links: { label: string; href: string; primary?: boolean }[];
  technologies: string[];
  note?: { variant: "plain" | "boxed"; text: string };
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    // Defaults to the hero image when not set.
    ogImage?: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "human-motion-recognition",
    seo: {
      title: "Human Motion Recognition with IMU Sensors",
      description:
        "A 1D CNN that classifies five human activities from multichannel IMU acceleration data, using sliding-window segmentation and per-window normalization.",
      ogTitle: "Human Motion Recognition Using IMU Sensors",
      ogDescription:
        "Case study: segmenting raw IMU signals into windows and classifying lying, sitting, standing, walking and running with a 1D CNN in MATLAB.",
    },
    accent: "blue",
    eyebrow: "Deep Learning · Sensor Analytics",
    title: "Human Motion Recognition",
    subtitle: "Using IMU Sensors",
    intro:
      "A deep learning-based human activity recognition system that classifies motion patterns from multichannel IMU sensor data using a 1D Convolutional Neural Network.",
    image: {
      src: "/projects/human-motion.png",
      alt: "Human Motion Recognition using IMU sensors",
    },
    heroMetrics: [
      { value: "96.74%", label: "Test Accuracy" },
      { value: "0.92", label: "Average F1 Score" },
      { value: "5", label: "Activities" },
    ],
    sections: [
      {
        kind: "split",
        eyebrow: "Project Overview",
        heading: "From raw sensor data to motion classification.",
        paragraphs: [
          "The project uses acceleration data collected from IMU sensors positioned on the lower back and thigh.",
          "Raw time-series signals are segmented into overlapping windows, normalized and processed by a multi-layer 1D CNN to identify human activities.",
        ],
      },
      {
        kind: "steps",
        eyebrow: "Pipeline",
        heading: "How the system works",
        columns: 3,
        steps: [
          { number: "01", title: "IMU Data", description: "Multichannel acceleration data from body-mounted sensors." },
          { number: "02", title: "Windowing", description: "500-sample sliding windows with 50% overlap." },
          { number: "03", title: "Normalization", description: "Z-score normalization applied to each window." },
          { number: "04", title: "1D CNN", description: "Feature extraction using convolutional neural network layers." },
          { number: "05", title: "Classification", description: "Softmax output predicts the human activity class." },
          { number: "06", title: "Evaluation", description: "Performance evaluated using accuracy and F1 score." },
        ],
      },
      {
        kind: "panel",
        eyebrow: "Model Architecture",
        heading: "Multi-layer 1D CNN",
        chips: [
          "Input",
          "Conv1D · 32",
          "Conv1D · 64",
          "Conv1D · 128",
          "Batch Normalization",
          "Max Pooling",
          "Dropout",
          "Global Average Pooling",
          "Softmax",
        ],
      },
      {
        kind: "stats",
        eyebrow: "Results",
        heading: "Strong performance across multiple activities.",
        tile: "compact",
        columns: "2-5",
        items: [
          { value: "100%", label: "Lying" },
          { value: "98.38%", label: "Sitting" },
          { value: "93.75%", label: "Standing" },
          { value: "94.74%", label: "Walking" },
          { value: "97.21%", label: "Running" },
        ],
        footnote:
          "The main classification challenge occurred between walking and standing, while activities such as lying and running achieved particularly strong performance.",
      },
      {
        kind: "reflection",
        eyebrow: "Limitations & Learnings",
        heading: "Where the results stop, and what carried forward.",
        limitations: [
          "The model was trained and tested on a single dataset with two accelerometers, on the lower back and thigh. Other sensor placements and devices were not tested.",
          "Seven activity labels with too little data were excluded, so the model recognises five activities only.",
          "Walking and standing remain the main source of confusion, and the model has only been evaluated offline on recorded files.",
        ],
        learnings: [
          "The saved model was selected by validation F-score rather than accuracy, because the activity classes are imbalanced.",
          "Per-class results showed what a single accuracy figure hides: static postures were classified almost perfectly, while similar upright activities were confused.",
          "Next step: real-time inference on live IMU streams and a larger, more varied dataset.",
        ],
      },
    ],
    links: [
      {
        label: "View Code on GitHub",
        href: "https://github.com/berket0934/human-motion-recognition-cnn",
        primary: true,
      },
    ],
    technologies: [
      "MATLAB",
      "Deep Learning",
      "1D CNN",
      "IMU Sensors",
      "Time-Series Analysis",
      "Signal Processing",
    ],
  },
  {
    slug: "heart-risk-ai",
    seo: {
      title: "HeartRisk AI: Cardiovascular Risk Prediction",
      description:
        "A deep neural network that predicts heart disease from 13 clinical features in the UCI Cleveland dataset. An educational project, not a diagnostic tool.",
      ogTitle: "HeartRisk AI · Cardiovascular Risk Prediction",
      ogDescription:
        "Case study: preprocessing clinical data, training a fully connected network with TensorFlow and Keras, and reporting recall alongside accuracy.",
    },
    accent: "blue",
    eyebrow: "Deep Learning · Healthcare Data",
    title: "HeartRisk AI",
    subtitle: "Cardiovascular Risk Prediction",
    intro:
      "A deep neural network that analyzes structured clinical data to predict the presence of heart disease using preprocessing, feature transformation and binary classification.",
    image: {
      src: "/projects/heart-risk.png",
      alt: "HeartRisk AI cardiovascular risk prediction",
    },
    heroMetrics: [
      { value: "87%", label: "Test Accuracy" },
      { value: "88%", label: "Recall" },
      { value: "13", label: "Clinical Features" },
    ],
    sections: [
      {
        kind: "split",
        eyebrow: "Project Overview",
        heading: "From clinical data to risk prediction.",
        paragraphs: [
          "The project uses the UCI Cleveland Heart Disease dataset, containing clinical features such as age, cholesterol, blood pressure and maximum heart rate.",
          "Numerical and categorical features are processed separately, combined into a single feature representation and passed into a fully connected deep neural network.",
        ],
      },
      {
        kind: "steps",
        eyebrow: "Pipeline",
        heading: "How the model works",
        columns: 3,
        steps: [
          { number: "01", title: "Clinical Data", description: "Patient features are loaded from the Cleveland Heart Disease dataset." },
          { number: "02", title: "Data Cleaning", description: "Rows containing missing values are removed before training." },
          { number: "03", title: "Feature Processing", description: "Numerical variables are standardized and categorical variables are one-hot encoded." },
          { number: "04", title: "Train / Test Split", description: "The processed dataset is divided into training and testing subsets." },
          { number: "05", title: "Deep Neural Network", description: "Fully connected layers learn relationships between clinical features and risk." },
          { number: "06", title: "Evaluation", description: "Performance is measured using accuracy, precision, recall and classification metrics." },
        ],
      },
      {
        kind: "panel",
        eyebrow: "Model Architecture",
        heading: "Fully connected Deep Neural Network",
        chips: [
          "Input Features",
          "Dense · 64",
          "ReLU",
          "Dropout · 0.30",
          "Dense · 32",
          "ReLU",
          "Dropout · 0.20",
          "Sigmoid Output",
        ],
        specColumns: 3,
        specs: [
          { label: "Optimizer", value: "Adam" },
          { label: "Loss Function", value: "Binary Crossentropy" },
          { label: "Training", value: "50 Epochs" },
        ],
      },
      {
        kind: "stats",
        eyebrow: "Results",
        heading: "Reliable classification performance on unseen patient data.",
        headingWidth: "3xl",
        tile: "large",
        columns: "2",
        items: [
          { value: "87%", label: "Accuracy" },
          { value: "88%", label: "Recall" },
        ],
        footnote:
          "The model achieved strong overall classification performance while maintaining high recall, an important metric for identifying positive cases within the dataset.",
      },
      {
        kind: "reflection",
        eyebrow: "Limitations & Learnings",
        heading: "Where the results stop, and what carried forward.",
        limitations: [
          "The model is trained on the UCI Cleveland dataset: 297 patient records after removing rows with missing values.",
          "All results come from a single 80/20 train-test split, about 60 test patients. No cross-validation or external dataset was used, so a different split could change the numbers.",
          "This is an experimental study, not a diagnostic tool. The results do not establish clinical validity.",
        ],
        learnings: [
          "Recall was reported next to accuracy, because missing a patient with heart disease costs more than a false alarm. Precision for the disease class (0.81) stayed below recall (0.88).",
          "The scaler and encoder were fitted on the training split only, so no test data leaked into preprocessing.",
          "Next step: cross-validation instead of a single split, and evaluation on data from other sources.",
        ],
      },
    ],
    links: [
      {
        label: "View Code on GitHub",
        href: "https://github.com/berket0934/heart-risk-ai",
        primary: true,
      },
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Deep Learning",
      "Data Preprocessing",
    ],
    note: {
      variant: "plain",
      text: "This project was developed for educational and machine learning research purposes and is not intended to provide medical diagnosis or clinical advice.",
    },
  },
  {
    slug: "football-xg-analytics",
    seo: {
      title: "Football xG Analytics: Double Pressure Model",
      description:
        "A rule-based statistical model using rolling xG data from five European leagues to flag high-scoring match candidates, built with leakage-safe features.",
      ogTitle: "Football xG Analytics · Double Pressure Model",
      ogDescription:
        "Case study: collecting Understat match data, building rolling team metrics with Pandas, and filtering matches with a two-team threshold rule.",
    },
    accent: "blue",
    eyebrow: "Sports Analytics · Statistical Modeling",
    title: "Football xG Analytics",
    subtitle: "Double Pressure Model",
    intro:
      "A football analytics system that collects match data, analyzes expected goals and recent team performance, and applies a rule-based statistical model to identify high-scoring match candidates.",
    image: {
      src: "/projects/football-xg.png",
      alt: "Football xG Analytics project",
    },
    heroMetrics: [
      { value: "5", label: "European Leagues" },
      { value: "4", label: "Match Rolling Window" },
      { value: "xG", label: "Core Performance Metric" },
    ],
    sections: [
      {
        kind: "split",
        eyebrow: "Project Overview",
        heading: "Turning football data into measurable signals.",
        paragraphs: [
          "The project collects historical football match data from Understat, including goals and expected goals (xG) for both teams.",
          "Team-level rolling statistics are calculated from previous matches to identify situations where both teams show strong attacking production and a meaningful difference between expected and actual goals.",
        ],
      },
      {
        kind: "stats",
        eyebrow: "Dataset",
        heading: "Five major European leagues.",
        tile: "name",
        columns: "2-5",
        items: [
          { value: "Premier League", label: "2023 Season" },
          { value: "La Liga", label: "2023 Season" },
          { value: "Bundesliga", label: "2023 Season" },
          { value: "Serie A", label: "2023 Season" },
          { value: "Ligue 1", label: "2023 Season" },
        ],
      },
      {
        kind: "steps",
        eyebrow: "Pipeline",
        heading: "How the analysis works",
        columns: 3,
        steps: [
          { number: "01", title: "Data Collection", description: "Match results and expected goals are collected from Understat." },
          { number: "02", title: "Match Processing", description: "Home and away goals, xG and total match statistics are structured with Pandas." },
          { number: "03", title: "Team Transformation", description: "Match-level data is converted into individual team performance records." },
          { number: "04", title: "Rolling Metrics", description: "Previous four matches are used to calculate rolling xG, goals and xG-goal difference." },
          { number: "05", title: "Double Pressure Filter", description: "Both teams must satisfy the predefined attacking production and performance thresholds." },
          { number: "06", title: "Outcome Evaluation", description: "Filtered matches are evaluated against the Over 2.5 goals outcome." },
        ],
      },
      {
        kind: "panel",
        eyebrow: "Model Logic",
        heading: "Double Pressure Filter",
        text: "A match is selected only when both teams independently meet the defined rolling-performance conditions based on their previous four matches.",
        metricCards: [
          {
            kicker: "xG − Goals Difference",
            value: "≥ 3.5",
            text: "Required for both the home and away team across their previous four matches.",
          },
          {
            kicker: "Rolling xG Production",
            value: "≥ 10.0",
            text: "Each team must generate at least 10 expected goals across its previous four matches.",
          },
        ],
      },
      {
        kind: "split",
        eyebrow: "Feature Engineering",
        heading: "Preventing future-data leakage.",
        compact: true,
        paragraphs: [
          "Rolling statistics are shifted by one match before being merged back into the dataset. This ensures that the current match does not contribute to the features used to evaluate that same match.",
        ],
      },
      {
        kind: "reflection",
        eyebrow: "Limitations & Learnings",
        heading: "Where the results stop, and what carried forward.",
        limitations: [
          "This is a rule-based statistical filter, not a trained model. Its two thresholds, 3.5 and 10.0, were set by hand.",
          "The thresholds were chosen and evaluated on the same single season, with no out-of-sample test and no comparison against the overall Over 2.5 rate.",
          "Data collection depends on the structure of Understat's pages, so a layout change would break it.",
        ],
        learnings: [
          "Rolling four-match totals are shifted by one match with shift(1) before being merged back, so a match is never evaluated with statistics that include its own result.",
          "Keeping the logic rule-based makes every selected match traceable to two explicit thresholds.",
          "Next step: test the thresholds on other seasons and report the overall Over 2.5 rate next to the filter's hit rate.",
        ],
      },
    ],
    links: [
      {
        label: "View Code on GitHub",
        href: "https://github.com/berket0934/football-xg-analytics",
        primary: true,
      },
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "BeautifulSoup",
      "Requests",
      "Web Scraping",
      "Data Analysis",
      "Feature Engineering",
      "Sports Analytics",
      "xG Analytics",
    ],
    note: {
      variant: "boxed",
      text: "This project is a rule-based statistical analytics model rather than a machine learning prediction model. Its focus is data collection, feature engineering, rolling statistical analysis and rule-based filtering.",
    },
  },
  {
    slug: "local-verified-rag",
    seo: {
      title: "Local Verified RAG: Grounded AI Answering",
      description:
        "A fully local RAG pipeline that checks each generated claim against retrieved evidence with NLI and refuses to answer when the evidence is insufficient.",
      ogTitle: "Local Verified RAG · Grounded AI Answering System",
      ogDescription:
        "Case study: retrieval, structured claim generation and DeBERTa-based verification with open-source models. Reached 96.67% accuracy on a separate 30-question held-out test set.",
      ogImage: "/og/local-verified-rag.png",
    },
    accent: "amber",
    eyebrow: "RAG · Local LLM · Verification",
    title: "Local Verified RAG",
    subtitle: "Grounded AI Answering System",
    intro:
      "A fully local and open-source Retrieval-Augmented Generation pipeline designed to retrieve relevant knowledge, generate structured answers and verify factual claims before presenting them to the user.",
    heroMetricsLayout: "grid",
    heroMetrics: [
      { value: "96.67%", label: "Held-Out Accuracy" },
      { value: "96.77%", label: "Held-Out F1 Score" },
      { value: "100%", label: "Recall" },
      { value: "30", label: "Held-Out Questions" },
    ],
    sections: [
      {
        kind: "split",
        eyebrow: "Project Overview",
        heading: "Building a RAG system that verifies its own answers.",
        tintHeading: true,
        paragraphs: [
          "The project started as a semantic retrieval experiment and evolved into a complete local RAG pipeline combining retrieval, structured generation, evidence filtering and Natural Language Inference based verification.",
          "Instead of accepting every generated answer, the system breaks responses into factual claims and verifies each claim against retrieved evidence before deciding whether the answer is safe enough to return.",
          "The complete system runs locally using open-source models, without depending on a paid LLM API.",
        ],
      },
      {
        kind: "panel",
        eyebrow: "The Problem",
        heading: "Semantic similarity alone does not mean a question is answerable.",
        headingWidth: "4xl",
        tintHeading: true,
        textCards: [
          {
            kicker: "Traditional Retrieval",
            title: "Relevant does not always mean supported.",
            text: "A question can be highly similar to a document while still asking for information that the document never provides.",
          },
          {
            kicker: "Generation Risk",
            title: "A fluent answer can still be incorrect.",
            text: "Local language models can produce plausible but unsupported information even when relevant context is available.",
          },
        ],
      },
      {
        kind: "steps",
        eyebrow: "Pipeline",
        heading: "From user question to verified answer",
        columns: "2-3",
        steps: [
          { number: "01", title: "Semantic Retrieval", description: "The user question is embedded with all-MiniLM-L6-v2 and matched against document chunks using cosine similarity." },
          { number: "02", title: "Retrieval Gate", description: "Low-confidence retrieval results are rejected before the language model is allowed to generate an answer." },
          { number: "03", title: "Structured Generation", description: "Qwen2.5-0.5B-Instruct generates a user-facing answer together with standalone factual claims in JSON format." },
          { number: "04", title: "Evidence Relevance", description: "Candidate evidence is filtered using semantic similarity so unrelated text is not passed directly into the verifier." },
          { number: "05", title: "NLI Verification", description: "DeBERTa verifies whether each generated claim is entailed by the retrieved evidence." },
          { number: "06", title: "Claim-Level Decision", description: "Every factual claim must be individually supported before the complete response can be accepted." },
          { number: "07", title: "Repair Pass", description: "When verification fails, the model receives verifier feedback and gets one controlled opportunity to repair its answer." },
          { number: "08", title: "Deterministic Rescue", description: "Narrow deterministic rules handle selected reasoning cases such as return-window calculations and product-condition logic." },
          { number: "09", title: "Final Decision", description: "The system either returns the verified answer or refuses to answer when the available evidence is insufficient." },
        ],
      },
      {
        kind: "panel",
        eyebrow: "System Architecture",
        heading: "Retrieval, generation and verification working together.",
        chips: [
          "User Question",
          "Embedding",
          "Semantic Retrieval",
          "Top-K Context",
          "Qwen Generator",
          "Structured Claims",
          "Evidence Filter",
          "DeBERTa NLI",
          "Repair",
          "Deterministic Rescue",
          "Verified Answer",
        ],
        specColumns: 4,
        specs: [
          { label: "Retrieval Threshold", value: "0.50" },
          { label: "Evidence Threshold", value: "0.35" },
          { label: "Entailment Threshold", value: "0.70" },
          { label: "Retrieval", value: "Top-3 Chunks" },
        ],
      },
      {
        kind: "versions",
        eyebrow: "Engineering Process",
        heading:
          "Improving the system through evaluation, failure analysis and regression testing.",
        versions: [
          { version: "V1", result: "86.36%", description: "Initial full RAG pipeline with retrieval and claim verification." },
          { version: "V2", result: "90.91%", description: "Structured standalone claims improved verification reliability." },
          { version: "V3 / V4", result: "Regression", description: "More complex reasoning logic reduced recall and revealed the cost of overengineering." },
          { version: "Final", result: "100% Dev", description: "V2 was restored and selective deterministic rescue solved the remaining development failures." },
        ],
      },
      {
        kind: "stats",
        eyebrow: "Evaluation",
        heading: "Tested beyond the development set.",
        headingWidth: "4xl",
        intro:
          "After the development pipeline reached 100% on its 22-question tuning set, a completely new 30-question held-out evaluation set was created and committed before running the final evaluation.",
        tile: "large",
        columns: "2-4",
        items: [
          { value: "96.67%", label: "Accuracy" },
          { value: "93.75%", label: "Precision" },
          { value: "100%", label: "Recall" },
          { value: "96.77%", label: "F1 Score" },
        ],
        breakdown: {
          title: "Held-Out Result",
          items: [
            { value: "15", label: "True Positive" },
            { value: "14", label: "True Negative" },
            { value: "1", label: "False Positive" },
            { value: "0", label: "False Negative" },
          ],
        },
      },
      {
        kind: "split",
        eyebrow: "Failure Analysis",
        heading: "The remaining error revealed the next research problem.",
        paragraphs: [
          "The single held-out false positive occurred when the user asked for the price of premium membership. The document did not contain pricing information.",
          "The model instead generated a fact about free standard shipping. That statement was correctly supported by the source, so the NLI verifier accepted it even though it did not answer the actual question.",
          "This identified question-to-answer relevance as a future improvement area while keeping the successful baseline frozen.",
        ],
      },
      {
        kind: "callout",
        eyebrow: "Key Engineering Lesson",
        heading: "A stronger system is not always a more complicated system.",
        text: "Several experimental versions introduced additional verification logic but caused measurable regressions. The final architecture returned to the strongest V2 baseline and added only narrow, isolated deterministic fallbacks. This preserved existing behavior while solving specific reasoning failures.",
      },
      {
        kind: "reflection",
        eyebrow: "Limitations & Learnings",
        heading: "Where the results stop, and what carried forward.",
        limitations: [
          "Both evaluation sets use one short knowledge document, a 112-word e-commerce policy. Performance on longer or multi-document sources has not been measured.",
          "The 96.67% result comes from a 30-question held-out set (15 answerable, 15 unanswerable) written for this project. It is not a public benchmark.",
          "The verifier checks whether a claim is supported, not whether it answers the question. This gap caused the one held-out error.",
        ],
        learnings: [
          "Development and test results are kept separate. The 100% score is a tuning result on the 22-question development set; only the held-out set measures performance on unseen questions.",
          "V3 and V4 lowered development-set accuracy from 90.91% (V2) to 72.73% and 77.27%. These are development results, not independent test scores, and they led back to the V2 baseline.",
          "Next step: a dedicated question-to-answer relevance check and larger, multi-domain evaluation sets.",
        ],
      },
    ],
    links: [
      {
        label: "View Code on GitHub",
        href: "https://github.com/berket0934/ai-agent-project",
        primary: true,
      },
      {
        label: "Technical Report",
        href: "https://github.com/berket0934/ai-agent-project/blob/main/AI_Agent_Local_RAG_Teknik_Gelistirme_Raporu_Duzeltilmis.pdf",
      },
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "Sentence Transformers",
      "Qwen2.5",
      "DeBERTa",
      "Scikit-learn",
      "NumPy",
      "RAG",
      "Semantic Search",
      "Natural Language Inference",
      "Prompt Engineering",
      "Evaluation",
      "Git",
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
