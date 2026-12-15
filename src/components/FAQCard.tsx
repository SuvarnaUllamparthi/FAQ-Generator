import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Edit2,
  Trash2,
  RefreshCw,
  Check,
  Tag,
  BookOpen,
  Sparkles,
  Quote,
} from 'lucide-react';
import { FAQItem } from '../types/faq';
import { copyToClipboard } from '../services/exportService';

interface FAQCardProps {
  faq: FAQItem;
  index: number;
  onUpdate: (updated: FAQItem) => void;
  onDelete: (id: string) => void;
  onRegenerate: (id: string) => Promise<void>;
  isRegenerating?: boolean;
}

export const FAQCard: React.FC<FAQCardProps> = ({
  faq,
  index,
  onUpdate,
  onDelete,
  onRegenerate,
  isRegenerating = false,
}) => {
  const [isOpen, setIsOpen] = useState(index < 4); // open first 4 by default
  const [isEditing, setIsEditing] = useState(false);
  const [editQuestion, setEditQuestion] = useState(faq.question);
  const [editAnswer, setEditAnswer] = useState(faq.answer);
  const [editCategory, setEditCategory] = useState(faq.category);
  const [copiedType, setCopiedType] = useState<'q' | 'a' | null>(null);

  const handleCopy = async (text: string, type: 'q' | 'a', e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editQuestion.trim() || !editAnswer.trim()) return;

    onUpdate({
      ...faq,
      question: editQuestion.trim(),
      answer: editAnswer.trim(),
      category: editCategory.trim() || 'General',
      isEdited: true,
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditQuestion(faq.question);
    setEditAnswer(faq.answer);
    setEditCategory(faq.category);
    setIsEditing(false);
  };

  // Importance rating color
  const importanceScore = Math.round(faq.importance * 100);
  let importanceBadgeClass = 'bg-blue-50 text-blue-700 border-blue-200';
  let importanceLabel = 'Normal';
  if (faq.importance >= 0.85) {
    importanceBadgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
    importanceLabel = 'High';
  } else if (faq.importance >= 0.7) {
    importanceBadgeClass = 'bg-indigo-50 text-indigo-700 border-indigo-200';
    importanceLabel = 'Medium';
  }

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
        isOpen
          ? 'border-indigo-200/90 shadow-md shadow-slate-100 ring-1 ring-indigo-500/10'
          : 'border-slate-200/80 hover:border-slate-300 shadow-xs'
      } ${faq.isEdited ? 'ring-1 ring-amber-400/40' : ''}`}
    >
      {/* Header / Question Accordion Row */}
      <div
        onClick={() => !isEditing && setIsOpen(!isOpen)}
        className="p-4 sm:p-5 cursor-pointer flex items-start justify-between gap-4 select-none hover:bg-slate-50/50 transition-colors"
      >
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          <div className="flex flex-col items-center shrink-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-xs">
              Q{index + 1}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Question Text
                  </label>
                  <input
                    type="text"
                    value={editQuestion}
                    onChange={(e) => setEditQuestion(e.target.value)}
                    className="w-full text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Answer Text
                  </label>
                  <textarea
                    value={editAnswer}
                    onChange={(e) => setEditAnswer(e.target.value)}
                    rows={4}
                    className="w-full text-sm text-slate-700 bg-white border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="text-xs text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500/20 outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 self-end pb-0.5">
                    <button
                      type="button"
                      onClick={handleSaveEdit}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-xs cursor-pointer"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug">
                  {faq.question}
                </h3>

                {/* Subtitle Badges */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${importanceBadgeClass}`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Importance: {importanceLabel} ({importanceScore}%)</span>
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                    <Tag className="w-3 h-3 text-slate-400" />
                    <span>{faq.category}</span>
                  </span>

                  {faq.difficulty && (
                    <span className="text-[11px] font-medium text-slate-500 px-2 py-0.5 rounded bg-slate-50 border border-slate-200">
                      Level: {faq.difficulty}
                    </span>
                  )}

                  {faq.isEdited && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Edited
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Toggle chevron */}
        {!isEditing && (
          <button
            type="button"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
            aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
          >
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        )}
      </div>

      {/* Expanded Answer Section */}
      {isOpen && !isEditing && (
        <div className="px-4 pb-4 sm:px-6 sm:pb-5 pt-0">
          <div className="pt-3 border-t border-slate-100">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Grounded Answer</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-wrap">
              {faq.answer}
            </p>

            {/* Source grounding snippet if provided */}
            {faq.sourceSnippet && (
              <div className="mt-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/70 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 text-slate-500 font-semibold mb-1">
                  <Quote className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Grounding Source Evidence:</span>
                </div>
                <p className="italic text-slate-500 font-serif">
                  "{faq.sourceSnippet}"
                </p>
              </div>
            )}

            {/* Bottom Actions Toolbar */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleCopy(faq.question, 'q', e)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  title="Copy question text"
                >
                  {copiedType === 'q' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{copiedType === 'q' ? 'Copied Q' : 'Copy Question'}</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleCopy(faq.answer, 'a', e)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  title="Copy answer text"
                >
                  {copiedType === 'a' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{copiedType === 'a' ? 'Copied A' : 'Copy Answer'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  disabled={isRegenerating}
                  onClick={() => onRegenerate(faq.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  title="Regenerate this specific question from source content"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                  <span>Regenerate</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(faq.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  title="Delete this FAQ"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
