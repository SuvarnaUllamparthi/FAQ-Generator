export const SAMPLE_NLP_DOCUMENT = `Introduction to Natural Language Processing and Modern Transformer Architectures

Natural Language Processing (NLP) is a multidisciplinary field of Artificial Intelligence (AI) and computational linguistics that focuses on the interactions between computers and human natural language. The primary objective of NLP is to program computational systems to process, analyze, understand, and generate large amounts of natural language data effectively.

1. Historical Evolution of NLP
Historically, NLP systems were developed using rule-based approaches, where expert computational linguists manually crafted grammatical rules, lexicon dictionaries, and parsing trees. While rigorous, these systems proved fragile when encountering vernacular syntax, idioms, or ambiguous colloquial phrasing. During the 1990s, the paradigm shifted toward statistical NLP, leveraging probabilistic models like Hidden Markov Models (HMM) and n-gram language models trained on annotated corpora.

The modern era began with deep learning architectures. Recurrent Neural Networks (RNNs) and Long Short-Term Memory networks (LSTMs) introduced recurrent feedback loops to model sequential context. However, RNNs suffered from fundamental computational bottlenecks: sequential processing prevented parallelized GPU training, and vanishing gradients limited their ability to capture long-range semantic dependencies.

2. The Transformer Architecture and Attention Mechanisms
In 2017, the seminal paper "Attention Is All You Need" introduced the Transformer architecture, replacing recurrent layers entirely with self-attention mechanisms. In a self-attention layer, every token computes an attention score with all other tokens simultaneously using Query, Key, and Value vector matrices:

Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V

Multi-head attention enables the network to jointly attend to information from different representation subspaces at different positions. By decoupling computation from sequence position and incorporating sinusoidal or learned positional encodings, Transformers allowed massive parallelization and set the foundation for contemporary Large Language Models (LLMs).

3. Automatic Question Generation and Question Answering Pipelines
Automatic Question Generation (AQG) and Automated Question Answering (AQA) are vital subfields of NLP. The generation of Frequently Asked Questions (FAQs) from unstructured text involves several continuous phases:
- Document Parsing & Text Preprocessing: Ingestion, noise reduction, and sentence segmentation.
- Key Information Extraction: Identification of salient concepts, named entities, and focal semantic units.
- Question Formulation: Synthesizing inquisitive prompts targeting the extracted focal points while varying syntactic forms (e.g., conceptual "why/how" vs. direct "what/when").
- Grounded Answer Generation: Generating answers strictly circumscribed by the source document's evidence to prevent hallucinations.
- Post-Processing & Deduplication: Evaluating semantic similarity to prune repetitive queries and ranking candidates by pedagogical or informative value.

4. Applications and Real-World Impact
Automated FAQ generation systems dramatically reduce manual editorial overhead across diverse domains:
- Higher Education: Transforming syllabi, academic textbooks, and research papers into interactive study guides and review question banks.
- Software Engineering & DevOps: Parsing technical documentation, API specifications, and architectural blueprints into dynamic developer FAQs.
- Enterprise Customer Support: Ingesting product knowledge bases and policy manuals to equip conversational agents with verified response pairs.

By combining deterministic text preprocessing with transformer-based generative capabilities, modern systems achieve high precision, topic coverage, and factual reliability.`;

export const DEMO_PREGENERATED_FAQS = [
  {
    id: "demo-faq-1",
    question: "What is Natural Language Processing (NLP) and what is its primary objective?",
    answer: "Natural Language Processing (NLP) is a multidisciplinary field of Artificial Intelligence and computational linguistics focused on the interactions between computers and human language. Its primary objective is to program computational systems to process, analyze, understand, and generate natural language data effectively.",
    importance: 0.98,
    category: "Concepts",
    difficulty: "Beginner" as const,
    questionStyle: "Conceptual" as const,
    sourceSnippet: "Natural Language Processing (NLP) is a multidisciplinary field of Artificial Intelligence (AI) and computational linguistics..."
  },
  {
    id: "demo-faq-2",
    question: "Why did early rule-based NLP systems struggle with real-world language?",
    answer: "Early rule-based NLP systems relied on manually crafted grammatical rules and dictionaries. They proved fragile when encountering vernacular syntax, idioms, or ambiguous colloquial phrasing common in real-world human communication.",
    importance: 0.88,
    category: "Historical Evolution",
    difficulty: "Intermediate" as const,
    questionStyle: "Conceptual" as const,
    sourceSnippet: "While rigorous, these systems proved fragile when encountering vernacular syntax, idioms, or ambiguous colloquial phrasing."
  },
  {
    id: "demo-faq-3",
    question: "What were the primary limitations of RNNs and LSTMs that led to the Transformer architecture?",
    answer: "Recurrent Neural Networks (RNNs) and LSTMs suffered from two major bottlenecks: their sequential nature prevented parallelized GPU computation, and vanishing gradients severely limited their ability to retain long-range semantic dependencies.",
    importance: 0.94,
    category: "Deep Learning",
    difficulty: "Intermediate" as const,
    questionStyle: "Direct" as const,
    sourceSnippet: "However, RNNs suffered from fundamental computational bottlenecks: sequential processing prevented parallelized GPU training, and vanishing gradients limited their ability to capture long-range semantic dependencies."
  },
  {
    id: "demo-faq-4",
    question: "How does the Self-Attention mechanism in Transformers compute relationships between tokens?",
    answer: "Self-attention computes dynamic attention scores across all tokens simultaneously by projecting token vectors into Query (Q), Key (K), and Value (V) matrices, calculating scaled dot-product attention as softmax(Q * K^T / sqrt(d_k)) * V.",
    importance: 0.96,
    category: "Architecture",
    difficulty: "Advanced" as const,
    questionStyle: "Direct" as const,
    sourceSnippet: "In a self-attention layer, every token computes an attention score with all other tokens simultaneously using Query, Key, and Value vector matrices."
  },
  {
    id: "demo-faq-5",
    question: "What are the core stages of an Automatic FAQ Generation pipeline?",
    answer: "The pipeline consists of: Document Parsing & Text Preprocessing, Key Information Extraction, Question Formulation, Grounded Answer Generation based strictly on source evidence, and Post-Processing & Deduplication to filter similar queries and rank candidate pairs.",
    importance: 0.97,
    category: "NLP Pipeline",
    difficulty: "Intermediate" as const,
    questionStyle: "Practical" as const,
    sourceSnippet: "The generation of Frequently Asked Questions (FAQs) from unstructured text involves several continuous phases..."
  },
  {
    id: "demo-faq-6",
    question: "Why must answer generation be strictly grounded in the source text?",
    answer: "Strict grounding ensures that generated answers are solely circumscribed by verifiable evidence found in the document, preventing hallucinations or unsupported claims from entering the FAQ set.",
    importance: 0.91,
    category: "Factuality & Quality",
    difficulty: "Intermediate" as const,
    questionStyle: "Conceptual" as const,
    sourceSnippet: "Grounded Answer Generation: Generating answers strictly circumscribed by the source document's evidence to prevent hallucinations."
  },
  {
    id: "demo-faq-7",
    question: "What real-world domains benefit most from automated FAQ generation?",
    answer: "Major application domains include Higher Education (turning textbooks and syllabi into study guides), Software Engineering & DevOps (converting technical specs and blueprints into developer FAQs), and Enterprise Customer Support (ingesting manuals for verified support response pairs).",
    importance: 0.89,
    category: "Applications",
    difficulty: "Beginner" as const,
    questionStyle: "Practical" as const,
    sourceSnippet: "Automated FAQ generation systems dramatically reduce manual editorial overhead across diverse domains: Higher Education, Software Engineering, and Enterprise Customer Support."
  }
];
