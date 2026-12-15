import React, { useEffect, useState } from 'react';
import {
  FileText,
  Scissors,
  BrainCircuit,
  HelpCircle,
  MessageSquare,
  Filter,
  BarChart3,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

export interface PipelineStep {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const STEPS: PipelineStep[] = [
  {
    id: 'parsing',
    title: 'Document Parsing & Normalization',
    subtitle: 'Extracting readable text, stripping noise & artifacts',
    icon: FileText,
  },
  {
    id: 'preprocessing',
    title: 'Sentence Segmentation & Tokenization',
    subtitle: 'Segmenting syntactical units & computing text density',
    icon: Scissors,
  },
  {
    id: 'extraction',
    title: 'Information & Concept Extraction',
    subtitle: 'Identifying key themes, entities & core assertions',
    icon: BrainCircuit,
  },
  {
    id: 'question_gen',
    title: 'Transformer Question Generation (QG)',
    subtitle: 'Formulating diverse inquisitive prompts targeting key concepts',
    icon: HelpCircle,
  },
  {
    id: 'answer_gen',
    title: 'Grounded Answer Synthesis (QA)',
    subtitle: 'Verifying factual ground truth solely within source context',
    icon: MessageSquare,
  },
  {
    id: 'post_processing',
    title: 'Deduplication & Semantic Pruning',
    subtitle: 'Calculating Jaccard token overlap & eliminating redundant queries',
    icon: Filter,
  },
  {
    id: 'ranking',
    title: 'Relevance Scoring & Ranking',
    subtitle: 'Sorting FAQs by pedagogical & information importance',
    icon: BarChart3,
  },
];

interface ProcessingPipelineProps {
  currentStageIndex: number;
  totalTimeElapsed: number;
}

export const ProcessingPipeline: React.FC<ProcessingPipelineProps> = ({
  currentStageIndex,
  totalTimeElapsed,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-indigo-100 shadow-xl p-6 max-w-xl mx-auto my-6 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              NLP Processing Pipeline Active
            </h3>
            <p className="text-xs text-slate-500">
              Transforming document via Automatic FAQ Generator System
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
            {totalTimeElapsed.toFixed(1)}s elapsed
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 mb-6">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
          <span>Overall Pipeline Progress</span>
          <span className="font-bold text-indigo-600">
            {Math.min(Math.round(((currentStageIndex + 1) / (STEPS.length + 1)) * 100), 98)}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${Math.min(Math.round(((currentStageIndex + 1) / (STEPS.length + 1)) * 100), 98)}%`,
            }}
          />
        </div>
      </div>

      {/* Pipeline Steps List */}
      <div className="space-y-3">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isUpcoming = idx > currentStageIndex;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className={`p-3 rounded-xl border transition-all flex items-center gap-3.5 ${
                isCurrent
                  ? 'bg-blue-50/70 border-blue-300 shadow-xs ring-1 ring-blue-400/30'
                  : isDone
                  ? 'bg-slate-50/60 border-slate-200/60 opacity-80'
                  : 'bg-white border-slate-100 opacity-40'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isDone
                    ? 'bg-emerald-100 text-emerald-700'
                    : isCurrent
                    ? 'bg-blue-600 text-white shadow-xs animate-pulse'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4
                    className={`text-xs font-bold truncate ${
                      isCurrent
                        ? 'text-blue-900'
                        : isDone
                        ? 'text-slate-800'
                        : 'text-slate-400'
                    }`}
                  >
                    {idx + 1}. {step.title}
                  </h4>
                  {isCurrent && (
                    <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider bg-blue-100/80 px-2 py-0.5 rounded">
                      In Progress
                    </span>
                  )}
                  {isDone && (
                    <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      Done
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {step.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-center text-xs text-slate-500">
        Strict Grounding Rule: Transformer generates answers solely using source facts without external speculation.
      </div>
    </div>
  );
};
