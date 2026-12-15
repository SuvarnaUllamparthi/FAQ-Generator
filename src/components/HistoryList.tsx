import React from 'react';
import { Clock, FileText, ArrowRight, Trash2, Calendar, FileDown, Layers, Sparkles } from 'lucide-react';
import { GenerationSession } from '../types/faq';
import { exportToPDF } from '../services/exportService';

interface HistoryListProps {
  sessions: GenerationSession[];
  onSelectSession: (session: GenerationSession) => void;
  onDeleteSession: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({
  sessions,
  onSelectSession,
  onDeleteSession,
  onClearAll,
}) => {
  if (sessions.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-10 text-center max-w-lg mx-auto my-8">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-7 h-7" />
        </div>
        <h3 className="font-bold text-slate-900 text-lg">No Generation History Yet</h3>
        <p className="text-slate-500 text-sm mt-1.5 max-w-sm mx-auto">
          Generated FAQ sessions will automatically be cached here so you can revisit, edit, and export them anytime.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div>
          <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            <span>Generation History</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Locally saved FAQ sessions ({sessions.length} total)
          </p>
        </div>

        {sessions.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-semibold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            Clear All History
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sessions.map((session) => {
          const formattedDate = new Date(session.createdAt).toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={session.id}
              className="p-4 sm:p-5 rounded-xl border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between bg-slate-50/50 hover:bg-white group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm truncate">
                      {session.documentName || session.title || 'Untitled Document'}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-rose-50 transition-colors"
                    title="Delete session"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{formattedDate}</span>
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-indigo-600">
                    {session.faqs.length} FAQs
                  </span>
                  <span>•</span>
                  <span>{session.metrics.averageRelevance}% Relevance</span>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 italic mb-3 font-serif">
                  "{session.sourceSnippet.slice(0, 160)}..."
                </p>

                {/* Important topic tags */}
                {session.metrics.importantTopics && session.metrics.importantTopics.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {session.metrics.importantTopics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => exportToPDF(session.faqs, session.documentName || session.title, session.metrics)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  title="Download PDF"
                >
                  <FileDown className="w-3.5 h-3.5 text-rose-500" />
                  <span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectSession(session)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Reopen Session</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
