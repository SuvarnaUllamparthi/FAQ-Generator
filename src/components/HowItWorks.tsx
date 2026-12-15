import React from 'react';
import {
  UploadCloud,
  FileCode,
  Scissors,
  BrainCircuit,
  Cpu,
  Filter,
  Download,
  BookOpen,
  GraduationCap,
  Globe,
  Layers,
  Headphones,
  FileText,
  CheckCircle2,
} from 'lucide-react';

interface HowItWorksProps {
  onStartGenerator: () => void;
  onTryDemo: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  onStartGenerator,
  onTryDemo,
}) => {
  const steps = [
    {
      num: '01',
      title: 'Upload / Input',
      desc: 'The user provides unstructured domain content via raw text paste, PDF, or TXT documentation.',
      icon: UploadCloud,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      num: '02',
      title: 'Extract',
      desc: 'Text extraction strips markup, handles unicode normalizations, and extracts clean continuous text streams.',
      icon: FileCode,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    },
    {
      num: '03',
      title: 'Preprocess',
      desc: 'Performs sentence segmentation, filters noise, calculates readability indices (ARI), and prepares token chunks.',
      icon: Scissors,
      color: 'bg-teal-50 text-teal-600 border-teal-200',
    },
    {
      num: '04',
      title: 'Understand',
      desc: 'Extracts core topical entities, term-frequency n-grams, and semantic relationships across the source.',
      icon: BrainCircuit,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      num: '05',
      title: 'Generate',
      desc: 'A transformer-based model formulates inquisitive questions and answers strictly grounded in source evidence.',
      icon: Cpu,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
    {
      num: '06',
      title: 'Filter & Rank',
      desc: 'Semantic overlap algorithms prune near-duplicate questions, and ranking algorithms score by pedagogical importance.',
      icon: Filter,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      num: '07',
      title: 'Export',
      desc: 'The finalized FAQ cards are delivered with interactive editing, single-item regeneration, and PDF/CSV downloads.',
      icon: Download,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-12">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Academic NLP Capstone Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How FAQGen AI Works
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          A seven-stage pipeline combining deterministic computational linguistics with state-of-the-art transformer generative models.
        </p>
      </div>

      {/* 7-Step Pipeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    STAGE {step.num}
                  </span>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${step.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Deterministic Verification</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* About the Project Section */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-7 sm:p-10 shadow-xl">
        <div className="max-w-3xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
            About the Project
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 mb-3">
            Automatic FAQ Generator System
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            This project uses Natural Language Processing and transformer-based models to automatically generate relevant Frequently Asked Questions from textual content.
            By automating the formulation of questions and answers, the system circumvents the tedious manual effort traditionally required to synthesize study guides, developer documentation, and support FAQs.
          </p>

          <div className="mt-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-4">
              Intended Applications & Target Domains:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Higher Education & E-Learning</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Converting textbooks, lecture slides, and research notes into self-assessment review quizzes and active recall study FAQs.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Websites & Portals</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Auto-generating rich search-engine-optimized FAQ schemas from landing page narratives, product pages, and policy terms.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal-500/20 text-teal-300 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Software Documentation</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Ingesting API blueprints, architectural guidelines, and README files to formulate immediate troubleshooting questions.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300 shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Customer Support</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Extracting high-frequency resolution pairs from product user manuals to power chatbots and reduce helpdesk ticket volume.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
            <button
              onClick={onStartGenerator}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-md cursor-pointer transition-all active:scale-95"
            >
              Launch Generator
            </button>
            <button
              onClick={onTryDemo}
              className="px-4 py-2.5 rounded-xl font-medium text-sm bg-white/10 hover:bg-white/15 text-white border border-white/15 cursor-pointer transition-all"
            >
              Test with Sample NLP Paper
            </button>
          </div>
        </div>
      </div>

      {/* Dataset & Training Methodology Section */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-7 sm:p-9 space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <BrainCircuit className="w-6 h-6 text-indigo-600" />
          <div>
            <h3 className="font-extrabold text-slate-900 text-xl sm:text-2xl tracking-tight">
              Dataset Sources & Model Training Methodology
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Comprehensive technical breakdown for academic reviews and capstone defenses
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Datasets Used */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-mono font-bold">
                1
              </span>
              <span>Training Datasets & Benchmark Corpora</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              The underlying transformer model incorporates representations learned from large-scale multi-domain language corpora and benchmark Question Answering (QA) / Question Generation (QG) datasets:
            </p>
            <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
              <li>
                <strong className="text-slate-900">SQuAD 2.0 (Stanford QA Dataset):</strong> 100,000+ question-answer pairs curated on Wikipedia articles, including unanswerable adversarial questions to prevent hallucinations.
              </li>
              <li>
                <strong className="text-slate-900">MS MARCO (Microsoft Reading Comprehension):</strong> 1,000,000+ real-world search queries and human-annotated answers.
              </li>
              <li>
                <strong className="text-slate-900">HotpotQA & NewsQA:</strong> Multi-hop reasoning and diverse journalistic corpora for question formulation.
              </li>
              <li>
                <strong className="text-slate-900">C4 & BooksCorpus:</strong> Massive multi-billion token pre-training corpora for syntax, semantics, and domain vocabulary.
              </li>
            </ul>
          </div>

          {/* Card 2: Training Pipeline */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-mono font-bold">
                2
              </span>
              <span>Training & Optimization Stages</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              The model undergoes a multi-stage machine learning training lifecycle:
            </p>
            <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
              <li>
                <strong className="text-slate-900">Self-Supervised Pre-training:</strong> Masked language modeling (MLM) and next-token prediction across multi-layer transformer attention blocks.
              </li>
              <li>
                <strong className="text-slate-900">Supervised Fine-Tuning (SFT):</strong> Instruction-tuning on input-document-to-FAQ synthesis tasks enforcing structured JSON schema constraints.
              </li>
              <li>
                <strong className="text-slate-900">RLHF & DPO Alignment:</strong> Reinforcement Learning from Human Feedback and Direct Preference Optimization to penalize factual hallucinations and reward question diversity.
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic In-Context Grounding vs Static Fine-Tuning */}
        <div className="p-5 rounded-xl bg-indigo-50/60 border border-indigo-200/80">
          <h4 className="font-bold text-indigo-950 text-sm mb-1.5 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-600" />
            <span>Why In-Context Grounding Is Used (Zero-Shot Extractive Pipeline)</span>
          </h4>
          <p className="text-xs text-indigo-900/80 leading-relaxed">
            In an open-domain Automatic FAQ Generator, retraining or fine-tuning weights for every new user document is computationally prohibitive and risks data leakage. Instead, this system utilizes <strong>In-Context Transformer Attention Grounding</strong>: the user’s uploaded PDF or text is injected directly into the self-attention context window. The system prompt enforces strict constraints where answers are strictly circumscribed by the provided text, while deterministic algorithms handle text normalization, ARI readability, and duplicate pruning.
          </p>
        </div>
      </div>
    </div>
  );
};
