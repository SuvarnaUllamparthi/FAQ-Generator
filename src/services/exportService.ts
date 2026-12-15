import { jsPDF } from 'jspdf';
import { FAQItem, GenerationQualityMetrics } from '../types/faq';

/**
 * Cleanly format and export FAQs to CSV
 */
export function exportToCSV(faqs: FAQItem[], documentTitle = 'faq-export'): void {
  const headers = ['Question', 'Answer', 'Category', 'Importance', 'Difficulty'];

  const escapeCSV = (str: string | number | undefined) => {
    if (str === undefined || str === null) return '""';
    const cleanStr = String(str).replace(/"/g, '""');
    return `"${cleanStr}"`;
  };

  const rows = faqs.map(faq => [
    escapeCSV(faq.question),
    escapeCSV(faq.answer),
    escapeCSV(faq.category),
    escapeCSV(`${Math.round(faq.importance * 100)}%`),
    escapeCSV(faq.difficulty)
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  const sanitizedTitle = documentTitle.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  link.setAttribute('href', url);
  link.setAttribute('download', `${sanitizedTitle || 'faqs'}_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate and download a formatted PDF report using jsPDF
 */
export function exportToPDF(
  faqs: FAQItem[],
  documentTitle = 'FAQGen AI Report',
  metrics?: GenerationQualityMetrics
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;

  let yPosition = margin + 10;

  // Header banner
  doc.setFillColor(30, 41, 59); // slate-800
  doc.rect(0, 0, pageWidth, 55, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('FAQGen AI – Automatic FAQ Generator System', margin, 34);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.text('NLP Capstone Project Export', pageWidth - margin - 140, 34);

  yPosition = 75;

  // Document metadata section
  doc.setTextColor(15, 23, 42); // slate-900
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(documentTitle, margin, yPosition);

  yPosition += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139); // slate-500
  const dateStr = new Date().toLocaleString();
  doc.text(`Generated on: ${dateStr} • Total FAQs: ${faqs.length}`, margin, yPosition);

  if (metrics) {
    yPosition += 14;
    doc.text(
      `Relevance: ${metrics.averageRelevance}% | Duplicates Removed: ${metrics.duplicatesRemoved} | Readability: ${metrics.readabilityLevel || 'Standard'}`,
      margin,
      yPosition
    );
  }

  yPosition += 20;

  // Horizontal divider
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(1);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 18;

  // Loop through FAQs
  faqs.forEach((faq, index) => {
    // Check if new page is needed
    if (yPosition > pageHeight - 90) {
      doc.addPage();
      yPosition = margin + 20;
    }

    // Question number badge & question text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 58, 138); // blue-900

    const qNum = `Q${index + 1}: `;
    const questionLines = doc.splitTextToSize(`${qNum}${faq.question}`, contentWidth);
    doc.text(questionLines, margin, yPosition);
    yPosition += questionLines.length * 14 + 4;

    // Answer text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85); // slate-700
    const answerLines = doc.splitTextToSize(faq.answer, contentWidth);
    
    // Check if answer overflows page
    if (yPosition + answerLines.length * 13 > pageHeight - 50) {
      doc.addPage();
      yPosition = margin + 20;
    }

    doc.text(answerLines, margin, yPosition);
    yPosition += answerLines.length * 13 + 6;

    // Metadata line (Category, Importance, Difficulty)
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // slate-400
    const metaStr = `Category: ${faq.category}  |  Importance: ${Math.round(faq.importance * 100)}%  |  Level: ${faq.difficulty}`;
    doc.text(metaStr, margin, yPosition);
    yPosition += 16;

    // Card divider
    doc.setDrawColor(241, 245, 249); // slate-100
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 14;
  });

  // Footer page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Page ${i} of ${totalPages} • Grounded strictly on source document`,
      pageWidth / 2 - 80,
      pageHeight - 20
    );
  }

  const sanitizedTitle = documentTitle.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  doc.save(`${sanitizedTitle || 'faqgen'}_faqs.pdf`);
}

/**
 * Copy all FAQs formatted as clean Markdown or text
 */
export async function copyAllFAQsToClipboard(faqs: FAQItem[], title = 'FAQ List'): Promise<boolean> {
  const content = `# ${title}\n\n` +
    faqs.map((f, i) => {
      return `### Q${i + 1}: ${f.question}\n**Category:** ${f.category} | **Importance:** ${Math.round(f.importance * 100)}%\n\n${f.answer}\n`;
    }).join('\n---\n\n');

  try {
    await navigator.clipboard.writeText(content);
    return true;
  } catch (err) {
    console.error('Clipboard write failed:', err);
    return false;
  }
}

/**
 * Copy single string to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Copy to clipboard failed:', err);
    return false;
  }
}
