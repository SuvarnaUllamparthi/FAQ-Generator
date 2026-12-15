import React from 'react';
import { Sparkles, BookOpen, Clock, FileText, Cpu, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentTab: 'home' | 'generator' | 'history' | 'how-it-works' | 'architecture';
  setCurrentTab: (tab: 'home' | 'generator' | 'history' | 'how-it-works' | 'architecture') => void;
  onTryDemo: () => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  onTryDemo,
  historyCount,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Project Branding */}
          <div
            onClick={() => setCurrentTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 bg-clip-text text-transparent">
                  FAQGen<span className="text-blue-600">.AI</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                  NLP Capstone
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-500 font-medium -mt-0.5">
                Automatic FAQ Generator System
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
            <button
              onClick={() => setCurrentTab('home')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentTab === 'home'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentTab('generator')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentTab === 'generator'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <FileText className="w-4 h-4 text-blue-500" />
              Generator
            </button>
            <button
              onClick={() => setCurrentTab('history')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentTab === 'history'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Clock className="w-4 h-4 text-slate-500" />
              History
              {historyCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-100 text-indigo-700 font-bold">
                  {historyCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentTab('how-it-works')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentTab === 'how-it-works'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <BookOpen className="w-4 h-4 text-slate-500" />
              How It Works
            </button>
            <button
              onClick={() => setCurrentTab('architecture')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentTab === 'architecture'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Cpu className="w-4 h-4 text-slate-500" />
              Architecture
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onTryDemo}
              className="text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition-all border border-slate-200/80"
              title="Load sample NLP document and pre-generated FAQs"
            >
              Try Demo
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab('generator')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-3.5 sm:px-4 py-2 rounded-lg shadow-sm hover:shadow-indigo-200 transition-all active:scale-[0.98]"
            >
              <span>Generate FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
