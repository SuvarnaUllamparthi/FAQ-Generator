import React from 'react';
import {
  Sparkles,
  ArrowRight,
  FileText,
  Cpu,
  Layers,
  Filter,
  Download,
  CheckCircle2,
  BrainCircuit,
  Bot
} from 'lucide-react';

interface HeroProps {
  onStartGenerating: () => void;
  onExploreHowItWorks: () => void;
  onTryDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onStartGenerating,
  onExploreHowItWorks,
  onTryDemo,
}) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-100/60 via-indigo-50/40 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Capstone Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-800 border border-indigo-200/80 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
            <span>Academic NLP Capstone: Automatic FAQ Generator System</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Turn Any Document Into{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Smart FAQs
            </span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Upload a document or paste your content and let AI automatically generate meaningful questions and answers in seconds.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={onStartGenerating}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/25 transition-all text-base active:scale-[0.98]"
            >
              <Sparkles className="w-5 h-5 text-blue-200" />
              <span>Generate FAQs</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={onExploreHowItWorks}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all text-base"
            >
              <BrainCircuit className="w-5 h-5 text-indigo-600" />
              <span>How It Works</span>
            </button>
            <button
              onClick={onTryDemo}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/80 border border-indigo-200/60 transition-all text-sm"
            >
              <span>Explore NLP Demo</span>
            </button>
          </div>
        </div>

        {/* Visual Illustration: Document → AI Processing → FAQ Cards */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="relative rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-200/50 p-5 sm:p-8 backdrop-blur-sm">
            <div className="text-center mb-6">
              <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                End-to-End Generative Pipeline
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Step 1: Input Document */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-center hover:border-blue-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Source Document</h3>
                <p className="text-xs text-slate-500 mt-1">
                  PDF, TXT, or Raw Text (Articles, Docs, Study Notes)
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3 text-blue-600" />
                  <span>Text Preprocessed</span>
                </div>
              </div>

              {/* Step 2: Transformer / Gemini AI Engine */}
              <div className="p-4 rounded-xl bg-gradient-to-b from-indigo-50/70 to-purple-50/70 border border-indigo-200/80 text-center relative shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">AI Transformer & NLP</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Concept Extraction • QG • Grounded QA • Deduplication
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-700 bg-white/80 px-2 py-0.5 rounded border border-indigo-200">
                  <Bot className="w-3 h-3 text-indigo-600" />
                  <span>Gemini Model</span>
                </div>
              </div>

              {/* Step 3: Generated FAQ Cards */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-center hover:border-emerald-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Ranked FAQ Cards</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Relevance Ranked • Expandable • Editable • Grounded
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  <Download className="w-3 h-3 text-emerald-600" />
                  <span>Export PDF / CSV</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:shadow-md hover:border-blue-200 transition-all">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">AI-Powered Generation</h4>
            <p className="text-xs text-slate-500 mt-1">
              Automated Question Formulation using transformer architectures.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">NLP-Based Analysis</h4>
            <p className="text-xs text-slate-500 mt-1">
              Sentence segmentation, topic extraction, and readability scoring.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:shadow-md hover:border-purple-200 transition-all">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Context-Aware Answers</h4>
            <p className="text-xs text-slate-500 mt-1">
              Strictly grounded answers derived exclusively from provided content.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:shadow-md hover:border-amber-200 transition-all">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
              <Filter className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Duplicate Filtering</h4>
            <p className="text-xs text-slate-500 mt-1">
              Semantic & lexical similarity analysis to eliminate redundant questions.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <Download className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Export to PDF / CSV</h4>
            <p className="text-xs text-slate-500 mt-1">
              One-click professional reports and spreadsheets for LMS and docs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
