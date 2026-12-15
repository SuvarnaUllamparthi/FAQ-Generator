import React from 'react';
import { FileText, Sparkles, Trash2, AlignLeft } from 'lucide-react';
import { analyzeTextStatistics } from '../utils/textProcessing';

interface TextInputProps {
  value: string;
  onChange: (val: string) => void;
  onLoadSample: () => void;
  disabled?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  onLoadSample,
  disabled = false,
}) => {
  const stats = analyzeTextStatistics(value);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor="content-textarea" className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <AlignLeft className="w-3.5 h-3.5 text-blue-600" />
          <span>Paste Text Document</span>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            disabled={disabled}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50/80 hover:bg-indigo-100/90 px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 border border-indigo-200/50 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>Try Sample Content</span>
          </button>
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange('')}
              disabled={disabled}
              className="text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-2 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
              title="Clear text"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative flex-1 min-h-[220px]">
        <textarea
          id="content-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Paste educational text, research papers, software documentation, technical articles, or customer knowledge base articles here..."
          className="w-full h-full p-3.5 text-sm leading-relaxed text-slate-800 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-y placeholder:text-slate-400 font-sans"
          rows={11}
        />
      </div>

      {/* Real-time NLP Preprocessing Statistics Bar */}
      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-y-1">
        <div className="flex items-center gap-3">
          <span>
            <strong className="text-slate-700 font-semibold">{stats.wordCount.toLocaleString()}</strong> words
          </span>
          <span>•</span>
          <span>
            <strong className="text-slate-700 font-semibold">{stats.characterCount.toLocaleString()}</strong> chars
          </span>
          <span>•</span>
          <span>
            <strong className="text-slate-700 font-semibold">{stats.sentenceCount}</strong> sentences
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200/60">
            Readability: <strong className="text-slate-700 font-medium">{stats.readabilityGrade}</strong>
          </span>
          <span className="text-[11px] text-slate-400">
            ~{stats.estimatedReadTimeMinutes} min read
          </span>
        </div>
      </div>
    </div>
  );
};
