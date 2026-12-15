import React from 'react';
import { Sliders, Sparkles, Filter, Check, HelpCircle } from 'lucide-react';
import {
  GenerationOptions,
  FAQDifficulty,
  FAQStyle,
  FAQAnswerLength,
  FAQQuestionStyle,
} from '../types/faq';

interface GenerationSettingsProps {
  options: GenerationOptions;
  onChange: (updated: GenerationOptions) => void;
  disabled?: boolean;
}

export const GenerationSettings: React.FC<GenerationSettingsProps> = ({
  options,
  onChange,
  disabled = false,
}) => {
  const numOptions = [5, 10, 15, 20];
  const difficultyOptions: FAQDifficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
  const styleOptions: FAQStyle[] = [
    'General',
    'Educational',
    'Technical',
    'Customer Support',
    'Documentation',
  ];
  const lengthOptions: FAQAnswerLength[] = ['Short', 'Medium', 'Detailed'];
  const questionStyleOptions: FAQQuestionStyle[] = ['Direct', 'Conceptual', 'Practical'];

  return (
    <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/70">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-blue-600" />
          <h3 className="font-bold text-sm text-slate-800">Generation Settings</h3>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">NLP Tuning Config</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Number of FAQs */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Number of FAQs
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {numOptions.map((n) => (
              <button
                key={n}
                type="button"
                disabled={disabled}
                onClick={() => onChange({ ...options, numFaqs: n })}
                className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  options.numFaqs === n
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                } disabled:opacity-50`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Target Difficulty
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {difficultyOptions.map((d) => (
              <button
                key={d}
                type="button"
                disabled={disabled}
                onClick={() => onChange({ ...options, difficulty: d })}
                className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  options.difficulty === d
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                } disabled:opacity-50`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Style */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Domain FAQ Style
          </label>
          <select
            value={options.faqStyle}
            disabled={disabled}
            onChange={(e) => onChange({ ...options, faqStyle: e.target.value as FAQStyle })}
            className="w-full text-xs font-medium bg-white text-slate-800 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none cursor-pointer"
          >
            {styleOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Answer Length */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Answer Length
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {lengthOptions.map((l) => (
              <button
                key={l}
                type="button"
                disabled={disabled}
                onClick={() => onChange({ ...options, answerLength: l })}
                className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  options.answerLength === l
                    ? 'bg-slate-800 text-white border-slate-800 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                } disabled:opacity-50`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Question Style */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Question Formulation
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {questionStyleOptions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={disabled}
                onClick={() => onChange({ ...options, questionStyle: q })}
                className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  options.questionStyle === q
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                } disabled:opacity-50`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Optimization Toggles */}
        <div className="flex flex-col justify-end gap-2">
          {/* Toggle: Prioritize Important Information */}
          <label className="flex items-center justify-between p-1.5 px-2 bg-white rounded-lg border border-slate-200/80 cursor-pointer hover:bg-slate-50 transition-colors">
            <span className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Prioritize Key Info</span>
            </span>
            <input
              type="checkbox"
              checked={options.prioritizeImportant}
              disabled={disabled}
              onChange={(e) =>
                onChange({ ...options, prioritizeImportant: e.target.checked })
              }
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
          </label>

          {/* Toggle: Avoid Duplicate Questions */}
          <label className="flex items-center justify-between p-1.5 px-2 bg-white rounded-lg border border-slate-200/80 cursor-pointer hover:bg-slate-50 transition-colors">
            <span className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-indigo-500" />
              <span>Filter Duplicates</span>
            </span>
            <input
              type="checkbox"
              checked={options.avoidDuplicates}
              disabled={disabled}
              onChange={(e) =>
                onChange({ ...options, avoidDuplicates: e.target.checked })
              }
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
