export type FAQDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type FAQStyle =
  | 'General'
  | 'Educational'
  | 'Technical'
  | 'Customer Support'
  | 'Documentation';

export type FAQAnswerLength = 'Short' | 'Medium' | 'Detailed';

export type FAQQuestionStyle = 'Direct' | 'Conceptual' | 'Practical';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  importance: number; // 0.0 to 1.0
  category: string;
  difficulty: FAQDifficulty;
  questionStyle?: FAQQuestionStyle;
  sourceSnippet?: string;
  isEdited?: boolean;
}

export interface GenerationOptions {
  numFaqs: number;
  difficulty: FAQDifficulty;
  faqStyle: FAQStyle;
  answerLength: FAQAnswerLength;
  questionStyle: FAQQuestionStyle;
  prioritizeImportant: boolean;
  avoidDuplicates: boolean;
}

export interface GenerationQualityMetrics {
  totalFaqs: number;
  averageRelevance: number; // 0-100%
  duplicatesRemoved: number;
  sourceContentLength: {
    words: number;
    characters: number;
    sentences: number;
  };
  importantTopics: string[];
  readabilityLevel?: string;
  processingTimeMs?: number;
}

export interface GenerationSession {
  id: string;
  title: string;
  documentName?: string;
  createdAt: string;
  sourceSnippet: string;
  fullSourceText: string;
  faqs: FAQItem[];
  metrics: GenerationQualityMetrics;
  options: GenerationOptions;
}

export type PipelineStepId =
  | 'parsing'
  | 'preprocessing'
  | 'segmentation'
  | 'extraction'
  | 'question_gen'
  | 'answer_gen'
  | 'post_processing'
  | 'ranking'
  | 'completed';

export interface PipelineStageInfo {
  id: PipelineStepId;
  name: string;
  description: string;
  academicNote: string;
}
