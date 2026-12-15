import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Search,
  Filter,
  ArrowUpDown,
  FileText,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import {
  FAQItem,
  GenerationOptions,
  GenerationQualityMetrics,
  GenerationSession,
} from '../types/faq';
import { TextInput } from './TextInput';
import { FileUploader } from './FileUploader';
import { GenerationSettings } from './GenerationSettings';
import { ProcessingPipeline } from './ProcessingPipeline';
import { QualityInsights } from './QualityInsights';
import { TopicChips } from './TopicChips';
import { FAQCard } from './FAQCard';
import { ExportButtons } from './ExportButtons';
import { generateFAQsFromAPI, regenerateSingleFAQFromAPI } from '../services/geminiService';
import { SAMPLE_NLP_DOCUMENT } from '../data/sampleContent';

interface GeneratorDashboardProps {
  onSessionGenerated: (session: GenerationSession) => void;
  activeSession: GenerationSession | null;
  setActiveSession: React.Dispatch<React.SetStateAction<GenerationSession | null>>;
  onTryDemo: () => void;
}

export const GeneratorDashboard: React.FC<GeneratorDashboardProps> = ({
  onSessionGenerated,
  activeSession,
  setActiveSession,
  onTryDemo,
}) => {
  // Input states
  const [activeTab, setActiveTab] = useState<'text' | 'file'>('text');
  const [textContent, setTextContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{
    fileName: string;
    fileSize: number;
    fileType: string;
    textContent: string;
    pdfBase64?: string;
  } | null>(null);

  // Settings
  const [options, setOptions] = useState<GenerationOptions>({
    numFaqs: 10,
    difficulty: 'Intermediate',
    faqStyle: 'General',
    answerLength: 'Medium',
    questionStyle: 'Direct',
    prioritizeImportant: true,
    avoidDuplicates: true,
  });

  // Processing state
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterCategory, setSelectedFilterCategory] = useState<string>('All');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<'relevance' | 'alpha' | 'newest'>('relevance');

  // Handle file load
  const handleFileLoaded = (payload: {
    fileName: string;
    fileSize: number;
    fileType: string;
    textContent: string;
    pdfBase64?: string;
  }) => {
    setUploadedFile(payload);
    setTextContent(payload.textContent);
    setErrorMessage(null);
  };

  const handleClearFile = () => {
    setUploadedFile(null);
    setTextContent('');
  };

  const handleLoadSample = () => {
    setActiveTab('text');
    setTextContent(SAMPLE_NLP_DOCUMENT);
    setUploadedFile(null);
    setErrorMessage(null);
  };

  // Generate FAQs action
  const handleGenerate = async () => {
    setErrorMessage(null);

    const effectiveText = textContent.trim();
    const effectivePdfBase64 = uploadedFile?.pdfBase64;

    if (!effectiveText && !effectivePdfBase64) {
      setErrorMessage('Please paste text content or upload a document to generate FAQs.');
      return;
    }

    if (!effectivePdfBase64 && effectiveText.length < 50) {
      setErrorMessage('Source text is too short. Please provide at least 50 characters of substantive content.');
      return;
    }

    setIsGenerating(true);
    setCurrentStageIndex(0);
    setElapsedSeconds(0);

    // Dynamic timer for elapsed time and natural pipeline stage progression
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 0.2);
    }, 200);

    const stageInterval = setInterval(() => {
      setCurrentStageIndex((prev) => (prev < 5 ? prev + 1 : prev));
    }, 1100);

    try {
      const response = await generateFAQsFromAPI(
        effectiveText,
        effectivePdfBase64,
        options
      );

      clearInterval(stageInterval);
      setCurrentStageIndex(6); // Final stage

      const documentTitle = uploadedFile?.fileName || 'Extracted Knowledge Document';
      const newSession: GenerationSession = {
        id: `session-${Date.now()}`,
        title: documentTitle,
        documentName: uploadedFile?.fileName,
        createdAt: new Date().toISOString(),
        sourceSnippet: effectiveText.slice(0, 300),
        fullSourceText: effectiveText,
        faqs: response.faqs,
        metrics: response.metrics,
        options: options,
      };

      setActiveSession(newSession);
      onSessionGenerated(newSession);
    } catch (err: any) {
      console.error('Generation failure:', err);
      setErrorMessage(
        err?.message ||
          "We couldn't generate FAQs from this content. Please try again or provide more detailed text."
      );
    } finally {
      clearInterval(timer);
      clearInterval(stageInterval);
      setIsGenerating(false);
    }
  };

  // FAQ Card actions
  const handleUpdateFAQ = (updated: FAQItem) => {
    if (!activeSession) return;
    const updatedFaqs = activeSession.faqs.map((f) => (f.id === updated.id ? updated : f));
    setActiveSession({
      ...activeSession,
      faqs: updatedFaqs,
    });
  };

  const handleDeleteFAQ = (id: string) => {
    if (!activeSession) return;
    const remainingFaqs = activeSession.faqs.filter((f) => f.id !== id);
    setActiveSession({
      ...activeSession,
      faqs: remainingFaqs,
      metrics: {
        ...activeSession.metrics,
        totalFaqs: remainingFaqs.length,
      },
    });
  };

  const handleRegenerateFAQ = async (id: string) => {
    if (!activeSession) return;
    const targetFaq = activeSession.faqs.find((f) => f.id === id);
    if (!targetFaq) return;

    setRegeneratingId(id);
    try {
      const replacement = await regenerateSingleFAQFromAPI(
        activeSession.fullSourceText || SAMPLE_NLP_DOCUMENT,
        targetFaq.question,
        targetFaq.category,
        targetFaq.difficulty,
        activeSession.faqs.map((f) => f.question)
      );

      const updatedFaqs = activeSession.faqs.map((f) =>
        f.id === id ? { ...replacement, id: `faq-repl-${Date.now()}` } : f
      );

      setActiveSession({
        ...activeSession,
        faqs: updatedFaqs,
      });
    } catch (err: any) {
      console.error('Failed to regenerate FAQ:', err);
      alert('Could not regenerate this FAQ: ' + (err?.message || 'Server error'));
    } finally {
      setRegeneratingId(null);
    }
  };

  // Filter & Search Logic
  const filteredAndSortedFAQs = useMemo(() => {
    if (!activeSession?.faqs) return [];

    let list = [...activeSession.faqs];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (faq) =>
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q) ||
          faq.category.toLowerCase().includes(q)
      );
    }

    // Filter Category / Type
    if (selectedFilterCategory !== 'All') {
      if (selectedFilterCategory === 'Important') {
        list = list.filter((f) => f.importance >= 0.85);
      } else if (['Technical', 'Conceptual', 'Practical'].includes(selectedFilterCategory)) {
        list = list.filter(
          (f) =>
            f.category.toLowerCase().includes(selectedFilterCategory.toLowerCase()) ||
            f.questionStyle === selectedFilterCategory
        );
      } else {
        list = list.filter((f) => f.category === selectedFilterCategory);
      }
    }

    // Topic Filter
    if (selectedTopic) {
      const t = selectedTopic.toLowerCase();
      list = list.filter(
        (faq) =>
          faq.question.toLowerCase().includes(t) ||
          faq.answer.toLowerCase().includes(t) ||
          faq.category.toLowerCase().includes(t)
      );
    }

    // Sort
    if (sortOption === 'relevance') {
      list.sort((a, b) => b.importance - a.importance);
    } else if (sortOption === 'alpha') {
      list.sort((a, b) => a.question.localeCompare(b.question));
    } else if (sortOption === 'newest') {
      list.reverse();
    }

    return list;
  }, [activeSession?.faqs, searchQuery, selectedFilterCategory, selectedTopic, sortOption]);

  // Categories list for filter pills
  const availableCategories = useMemo(() => {
    if (!activeSession?.faqs) return ['All', 'Important'];
    const cats = new Set<string>();
    activeSession.faqs.forEach((f) => {
      if (f.category) cats.add(f.category);
    });
    return ['All', 'Important', 'Technical', 'Conceptual', 'Practical', ...Array.from(cats)];
  }, [activeSession?.faqs]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              FAQ Generator Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Extract semantic entities, synthesize questions, and verify grounded answers with NLP
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onTryDemo}
              className="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Load Full NLP Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT / INPUT PANEL (5 Cols on LG) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Your Content</span>
              </h2>

              {/* Tabs */}
              <div className="flex p-0.5 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('text')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    activeTab === 'text'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Paste Text
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('file')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    activeTab === 'file'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Upload Document
                </button>
              </div>
            </div>

            {/* Tab 1: Paste Text */}
            {activeTab === 'text' && (
              <TextInput
                value={textContent}
                onChange={setTextContent}
                onLoadSample={handleLoadSample}
                disabled={isGenerating}
              />
            )}

            {/* Tab 2: Upload Document */}
            {activeTab === 'file' && (
              <FileUploader
                onFileLoaded={handleFileLoaded}
                onClearFile={handleClearFile}
                uploadedFileInfo={
                  uploadedFile
                    ? {
                        fileName: uploadedFile.fileName,
                        fileSize: uploadedFile.fileSize,
                        fileType: uploadedFile.fileType,
                        previewSnippet: uploadedFile.textContent.slice(0, 200),
                      }
                    : null
                }
                disabled={isGenerating}
              />
            )}

            {/* Generation Settings */}
            <div className="mt-5">
              <GenerationSettings
                options={options}
                onChange={setOptions}
                disabled={isGenerating}
              />
            </div>

            {/* Generate Button */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 shadow-md shadow-indigo-500/20 hover:shadow-lg transition-all text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-5 h-5 text-blue-200" />
                <span>{isGenerating ? 'Synthesizing FAQs with AI...' : '✨ Generate FAQs'}</span>
              </button>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT / RESULTS PANEL (7 Cols on LG) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Generation State */}
          {isGenerating && (
            <ProcessingPipeline
              currentStageIndex={currentStageIndex}
              totalTimeElapsed={elapsedSeconds}
            />
          )}

          {/* Results State */}
          {!isGenerating && activeSession ? (
            <div className="space-y-6">
              {/* Quality Insights Dashboard Section */}
              <QualityInsights metrics={activeSession.metrics} />

              {/* Important Topics Section */}
              <TopicChips
                topics={activeSession.metrics.importantTopics}
                selectedTopic={selectedTopic}
                onSelectTopic={setSelectedTopic}
              />

              {/* Controls bar: Results Count & Export */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-black text-slate-900 tracking-tight">
                      Generated FAQs
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      <strong className="text-indigo-600 font-bold">
                        {activeSession.faqs.length} FAQs
                      </strong>{' '}
                      generated from{' '}
                      <span className="font-semibold text-slate-700">
                        {activeSession.documentName || activeSession.title}
                      </span>
                    </p>
                  </div>

                  <ExportButtons
                    faqs={filteredAndSortedFAQs}
                    documentTitle={activeSession.documentName || activeSession.title}
                    metrics={activeSession.metrics}
                  />
                </div>

                {/* Search, Filter & Sort Controls */}
                <div className="mt-4 flex flex-col md:flex-row items-stretch md:items-center gap-3">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search FAQs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    />
                  </div>

                  {/* Sort Selector */}
                  <div className="flex items-center gap-2 shrink-0">
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={sortOption}
                      onChange={(e) =>
                        setSortOption(e.target.value as 'relevance' | 'alpha' | 'newest')
                      }
                      className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 outline-none cursor-pointer"
                    >
                      <option value="relevance">Most Relevant</option>
                      <option value="alpha">Alphabetical</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>
                </div>

                {/* Filter Pills */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
                    Filters:
                  </span>
                  {availableCategories.slice(0, 7).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedFilterCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        selectedFilterCategory === cat
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* FAQ Cards List */}
              <div className="space-y-3.5">
                {filteredAndSortedFAQs.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                    No FAQs match your search or filter criteria. Try clearing filters.
                  </div>
                ) : (
                  filteredAndSortedFAQs.map((faq, index) => (
                    <FAQCard
                      key={faq.id}
                      faq={faq}
                      index={index}
                      onUpdate={handleUpdateFAQ}
                      onDelete={handleDeleteFAQ}
                      onRegenerate={handleRegenerateFAQ}
                      isRegenerating={regeneratingId === faq.id}
                    />
                  ))
                )}
              </div>
            </div>
          ) : !isGenerating ? (
            /* Empty State */
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-10 sm:p-14 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-100 to-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-xs">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-xl tracking-tight">
                No FAQs Generated Yet
              </h3>
              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
                Upload a document or paste your content in the input panel on the left to extract topics, formulate questions, and generate answers.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                >
                  Load Sample Document
                </button>
                <button
                  type="button"
                  onClick={onTryDemo}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
                >
                  Generate Demo FAQs Now
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
