import React from 'react';
import { Tag, Sparkles } from 'lucide-react';

interface TopicChipsProps {
  topics: string[];
  selectedTopic: string | null;
  onSelectTopic: (topic: string | null) => void;
}

export const TopicChips: React.FC<TopicChipsProps> = ({
  topics,
  selectedTopic,
  onSelectTopic,
}) => {
  if (!topics || topics.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2.5">
        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Important Topics Detected
        </h4>
        <span className="text-[11px] text-slate-400">
          (Click to filter FAQs)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 items-center">
        <button
          type="button"
          onClick={() => onSelectTopic(null)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
            selectedTopic === null
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All Topics
        </button>

        {topics.map((topic) => {
          const isSelected = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => onSelectTopic(isSelected ? null : topic)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
              }`}
            >
              <Tag className={`w-3 h-3 ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`} />
              <span>{topic}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
