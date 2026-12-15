import { FAQItem, GenerationOptions, GenerationQualityMetrics } from '../types/faq';

export interface GenerationResponse {
  success: boolean;
  faqs: FAQItem[];
  metrics: GenerationQualityMetrics;
  summary?: string;
  error?: string;
}

export async function generateFAQsFromAPI(
  text: string,
  pdfBase64?: string,
  options?: Partial<GenerationOptions>
): Promise<GenerationResponse> {
  const response = await fetch('/api/generate-faqs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      pdfBase64,
      options,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to generate FAQs from server.');
  }

  return data;
}

export async function regenerateSingleFAQFromAPI(
  sourceText: string,
  currentQuestion: string,
  category: string,
  difficulty: string,
  existingQuestions: string[]
): Promise<FAQItem> {
  const response = await fetch('/api/regenerate-single-faq', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sourceText,
      currentQuestion,
      category,
      difficulty,
      existingQuestions,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to regenerate FAQ.');
  }

  return data.faq;
}
