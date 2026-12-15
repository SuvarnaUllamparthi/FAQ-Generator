import React, { useState } from 'react';
import { Download, FileSpreadsheet, Copy, Check, FileDown } from 'lucide-react';
import { FAQItem, GenerationQualityMetrics } from '../types/faq';
import { exportToCSV, exportToPDF, copyAllFAQsToClipboard } from '../services/exportService';

interface ExportButtonsProps {
  faqs: FAQItem[];
  documentTitle?: string;
  metrics?: GenerationQualityMetrics;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({
  faqs,
  documentTitle = 'FAQ Report',
  metrics,
}) => {
  const [copiedAll, setCopiedAll] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const handleCopyAll = async () => {
    const success = await copyAllFAQsToClipboard(faqs, documentTitle);
    if (success) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    }
  };

  const handleDownloadPDF = () => {
    setIsExportingPDF(true);
    try {
      exportToPDF(faqs, documentTitle, metrics);
    } catch (e) {
      console.error('PDF export error:', e);
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleDownloadCSV = () => {
    exportToCSV(faqs, documentTitle);
  };

  if (faqs.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleDownloadPDF}
        disabled={isExportingPDF}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 shadow-sm hover:shadow transition-all cursor-pointer active:scale-95 disabled:opacity-50"
      >
        <FileDown className="w-4 h-4 text-rose-400" />
        <span>Download PDF</span>
      </button>

      <button
        type="button"
        onClick={handleDownloadCSV}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs hover:border-slate-300 transition-all cursor-pointer active:scale-95"
      >
        <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
        <span>Download CSV</span>
      </button>

      <button
        type="button"
        onClick={handleCopyAll}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs hover:border-slate-300 transition-all cursor-pointer active:scale-95"
      >
        {copiedAll ? (
          <Check className="w-4 h-4 text-emerald-600" />
        ) : (
          <Copy className="w-4 h-4 text-slate-500" />
        )}
        <span>{copiedAll ? 'All Copied to Clipboard!' : 'Copy All FAQs'}</span>
      </button>
    </div>
  );
};
