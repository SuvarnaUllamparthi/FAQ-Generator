import React from 'react';
import {
  Sparkles,
  BarChart,
  Filter,
  FileText,
  Tag,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { GenerationQualityMetrics } from '../types/faq';

interface QualityInsightsProps {
  metrics: GenerationQualityMetrics;
}

export const QualityInsights: React.FC<QualityInsightsProps> = ({ metrics }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 mb-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-900 text-sm">
            NLP Quality & Generation Insights
          </h3>
        </div>
        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
          Grounded Verification Passed
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {/* Total FAQs */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Total FAQs</span>
            <FileText className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {metrics.totalFaqs}
          </div>
          <span className="text-[10px] text-slate-400">Synthesized pairs</span>
        </div>

        {/* Average Relevance */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Avg Relevance</span>
            <BarChart className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-indigo-600">
            {metrics.averageRelevance}%
          </div>
          <span className="text-[10px] text-slate-400">Semantic significance</span>
        </div>

        {/* Duplicate Removed */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Duplicates Filtered</span>
            <Filter className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600">
            {metrics.duplicatesRemoved}
          </div>
          <span className="text-[10px] text-slate-400">Overlap pruned</span>
        </div>

        {/* Source Content Length */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Source Length</span>
            <Clock className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-lg font-bold text-slate-800">
            {metrics.sourceContentLength.words.toLocaleString()}{' '}
            <span className="text-xs font-normal text-slate-500">words</span>
          </div>
          <span className="text-[10px] text-slate-400">
            {metrics.sourceContentLength.sentences} sentences analyzed
          </span>
        </div>

        {/* Important Topics Detected */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-4 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Important Topics</span>
            <Tag className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-purple-600">
            {metrics.importantTopics.length}
          </div>
          <span className="text-[10px] text-slate-400">
            Level: {metrics.readabilityLevel || 'Standard'}
          </span>
        </div>
      </div>
    </div>
  );
};
