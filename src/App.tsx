/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GeneratorDashboard } from './components/GeneratorDashboard';
import { HistoryList } from './components/HistoryList';
import { HowItWorks } from './components/HowItWorks';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { GenerationSession } from './types/faq';
import {
  getSavedSessions,
  saveSessionToHistory,
  deleteSessionFromHistory,
  clearAllSessionHistory,
} from './services/historyService';
import {
  SAMPLE_NLP_DOCUMENT,
  DEMO_PREGENERATED_FAQS,
} from './data/sampleContent';
import { analyzeTextStatistics } from './utils/textProcessing';
import { Sparkles, BookOpen, GraduationCap, Github } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<
    'home' | 'generator' | 'history' | 'how-it-works' | 'architecture'
  >('home');
  const [historySessions, setHistorySessions] = useState<GenerationSession[]>([]);
  const [activeSession, setActiveSession] = useState<GenerationSession | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  // Load history on mount
  useEffect(() => {
    const saved = getSavedSessions();
    setHistorySessions(saved);
  }, []);

  const handleSessionGenerated = (session: GenerationSession) => {
    saveSessionToHistory(session);
    setHistorySessions(getSavedSessions());
  };

  const handleDeleteSession = (id: string) => {
    const updated = deleteSessionFromHistory(id);
    setHistorySessions(updated);
    if (activeSession?.id === id) {
      setActiveSession(null);
    }
  };

  const handleClearAllHistory = () => {
    if (confirm('Are you sure you want to clear all generation history?')) {
      clearAllSessionHistory();
      setHistorySessions([]);
      setActiveSession(null);
    }
  };

  // Demo Mode: Loads sample educational content and pregenerated FAQs
  const handleTryDemo = () => {
    const stats = analyzeTextStatistics(SAMPLE_NLP_DOCUMENT);
    const demoSession: GenerationSession = {
      id: `demo-session-${Date.now()}`,
      title: 'Introduction to Natural Language Processing',
      documentName: 'intro_to_nlp_transformers.pdf',
      createdAt: new Date().toISOString(),
      sourceSnippet: SAMPLE_NLP_DOCUMENT.slice(0, 300),
      fullSourceText: SAMPLE_NLP_DOCUMENT,
      faqs: DEMO_PREGENERATED_FAQS,
      metrics: {
        totalFaqs: DEMO_PREGENERATED_FAQS.length,
        averageRelevance: 93,
        duplicatesRemoved: 2,
        sourceContentLength: {
          words: stats.wordCount,
          characters: stats.characterCount,
          sentences: stats.sentenceCount,
        },
        importantTopics: [
          'Natural Language Processing',
          'Transformer Architecture',
          'Self-Attention',
          'Question Formulation',
          'Grounded Answers',
          'Deep Learning',
        ],
        readabilityLevel: stats.readabilityGrade,
        processingTimeMs: 1420,
      },
      options: {
        numFaqs: 10,
        difficulty: 'Intermediate',
        faqStyle: 'Educational',
        answerLength: 'Medium',
        questionStyle: 'Conceptual',
        prioritizeImportant: true,
        avoidDuplicates: true,
      },
    };

    setActiveSession(demoSession);
    saveSessionToHistory(demoSession);
    setHistorySessions(getSavedSessions());
    setCurrentTab('generator');
    setDemoNotice('Demo content loaded: "Introduction to NLP & Transformers"');
    setTimeout(() => setDemoNotice(null), 4000);
  };

  const handleSelectHistorySession = (session: GenerationSession) => {
    setActiveSession(session);
    setCurrentTab('generator');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onTryDemo={handleTryDemo}
        historyCount={historySessions.length}
      />

      {/* Demo Notification Banner */}
      {demoNotice && (
        <div className="bg-indigo-600 text-white text-xs font-medium py-2 px-4 text-center flex items-center justify-center gap-2 shadow-sm animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
          <span>{demoNotice}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <>
            <Hero
              onStartGenerating={() => setCurrentTab('generator')}
              onExploreHowItWorks={() => setCurrentTab('how-it-works')}
              onTryDemo={handleTryDemo}
            />

            {/* Architecture Preview Section on Home */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <ArchitectureDiagram />
            </div>
          </>
        )}

        {currentTab === 'generator' && (
          <GeneratorDashboard
            onSessionGenerated={handleSessionGenerated}
            activeSession={activeSession}
            setActiveSession={setActiveSession}
            onTryDemo={handleTryDemo}
          />
        )}

        {currentTab === 'history' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <HistoryList
              sessions={historySessions}
              onSelectSession={handleSelectHistorySession}
              onDeleteSession={handleDeleteSession}
              onClearAll={handleClearAllHistory}
            />
          </div>
        )}

        {currentTab === 'how-it-works' && (
          <HowItWorks
            onStartGenerator={() => setCurrentTab('generator')}
            onTryDemo={handleTryDemo}
          />
        )}

        {currentTab === 'architecture' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ArchitectureDiagram />
          </div>
        )}
      </main>

      {/* Academic Capstone Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-8 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="font-bold text-slate-800">
                FAQGen AI – Automatic FAQ Generator System
              </span>
              <p className="text-[11px] text-slate-400">
                Academic NLP Capstone Project • Transformer-based Information Extraction & Grounded Q&A
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <button
              onClick={() => setCurrentTab('home')}
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => setCurrentTab('generator')}
              className="hover:text-blue-600 transition-colors"
            >
              Generator
            </button>
            <button
              onClick={() => setCurrentTab('how-it-works')}
              className="hover:text-blue-600 transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => setCurrentTab('architecture')}
              className="hover:text-blue-600 transition-colors"
            >
              System Architecture
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
