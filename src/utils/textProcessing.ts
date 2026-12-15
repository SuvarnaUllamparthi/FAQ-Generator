/**
 * NLP Text Processing Utilities for the Automatic FAQ Generator System
 * Implements Text Cleaning, Normalization, Sentence Segmentation,
 * Keyphrase Extraction, and Lexical Overlap Duplicate Detection.
 */

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t',
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
  'can', 'cannot', 'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t',
  'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have',
  'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself',
  'him', 'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into',
  'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t', 'my',
  'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours',
  'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should',
  'shouldn\'t', 'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them',
  'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re',
  'they\'ve', 'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t',
  'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s',
  'where', 'where\'s', 'which', 'while', 'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t',
  'would', 'wouldn\'t', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself',
  'yourselves', 'also', 'therefore', 'furthermore', 'however', 'moreover', 'thus'
]);

/**
 * Clean and normalize raw input text:
 * - Normalizes unicode whitespace and linebreaks
 * - Strips redundant formatting artifacts
 * - Preserves semantic punctuation for sentence segmentation
 */
export function cleanAndNormalizeText(rawText: string): string {
  if (!rawText) return '';
  
  let cleaned = rawText
    // Replace non-standard whitespace with standard spaces
    .replace(/[\u00A0\u1680\u180e\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]/g, ' ')
    // Replace carriage returns with standard newlines
    .replace(/\r\n|\r/g, '\n')
    // Remove null bytes and non-printable control characters (except tabs and newlines)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize consecutive spaces to single space
    .replace(/[ \t]+/g, ' ')
    // Normalize 3+ newlines to 2 newlines (paragraph boundary)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return cleaned;
}

/**
 * Segment text into sentences using boundary heuristics while
 * respecting common abbreviations (e.g., Dr., i.e., vs., Prof., Fig.).
 */
export function segmentSentences(text: string): string[] {
  if (!text.trim()) return [];

  // Protect common abbreviations before splitting
  const protectedText = text
    .replace(/\b(e\.g|i\.e|etc|vs|dr|mr|mrs|ms|prof|fig|dept|approx|inc|ltd)\./gi, '$1__DOT__')
    .replace(/\b([A-Z])\./g, '$1__DOT__'); // Single letter initials

  // Split on sentence boundaries
  const rawSentences = protectedText.split(/(?<=[.?!])\s+(?=[A-Z0-9"'])/);

  return rawSentences
    .map(s => s.replace(/__DOT__/g, '.').trim())
    .filter(s => s.length > 5);
}

/**
 * Compute text metrics: word count, character count, sentence count,
 * and estimated readability score (Automated Readability Index).
 */
export function analyzeTextStatistics(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean) : [];
  const sentences = segmentSentences(text);
  const characters = text.length;
  const nonWhitespaceChars = text.replace(/\s+/g, '').length;

  const wordCount = words.length;
  const sentenceCount = Math.max(sentences.length, 1);

  // Automated Readability Index (ARI)
  // ARI = 4.71 * (characters / words) + 0.5 * (words / sentences) - 21.43
  let readabilityGrade = 'Standard';
  if (wordCount > 10 && sentenceCount > 0) {
    const ari = 4.71 * (nonWhitespaceChars / wordCount) + 0.5 * (wordCount / sentenceCount) - 21.43;
    if (ari <= 6) readabilityGrade = 'Introductory / Elementary';
    else if (ari <= 9) readabilityGrade = 'Intermediate / General';
    else if (ari <= 12) readabilityGrade = 'Advanced / High School';
    else if (ari <= 16) readabilityGrade = 'College Undergraduate';
    else readabilityGrade = 'Graduate / Technical';
  }

  return {
    wordCount,
    characterCount: characters,
    sentenceCount,
    readabilityGrade,
    estimatedReadTimeMinutes: Math.max(1, Math.ceil(wordCount / 220))
  };
}

/**
 * Extract candidate important topics and domain entities using
 * term-frequency, stop-word filtering, and n-gram analysis.
 */
export function extractKeyTopics(text: string, maxTopics = 8): string[] {
  if (!text) return [];

  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2 && !STOP_WORDS.has(t));

  const freqMap = new Map<string, number>();

  // Unigram frequencies
  tokens.forEach(tok => {
    freqMap.set(tok, (freqMap.get(tok) || 0) + 1);
  });

  // Bigram extraction for meaningful NLP/technical terms
  for (let i = 0; i < tokens.length - 1; i++) {
    const bigram = `${tokens[i]} ${tokens[i + 1]}`;
    if (!STOP_WORDS.has(tokens[i]) && !STOP_WORDS.has(tokens[i + 1])) {
      freqMap.set(bigram, (freqMap.get(bigram) || 0) * 1.5 + 1);
    }
  }

  // Capitalized terms in original text (often named entities or concepts)
  const capitalizedMatches = text.match(/\b[A-Z][a-zA-Z0-9-]{2,}\b/g) || [];
  capitalizedMatches.forEach(entity => {
    const lower = entity.toLowerCase();
    if (!STOP_WORDS.has(lower) && lower.length > 3) {
      freqMap.set(entity, (freqMap.get(entity) || 0) + 2);
    }
  });

  const sorted = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([term]) => {
      // Capitalize first letter of each word
      return term
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    });

  // Deduplicate case-insensitively
  const seen = new Set<string>();
  const uniqueTopics: string[] = [];

  for (const topic of sorted) {
    const lower = topic.toLowerCase();
    if (!seen.has(lower) && topic.length > 2) {
      seen.add(lower);
      uniqueTopics.push(topic);
    }
    if (uniqueTopics.length >= maxTopics) break;
  }

  return uniqueTopics;
}

/**
 * Calculate Jaccard Token Similarity between two question strings
 * to detect semantic/lexical duplicate questions.
 */
export function calculateQuestionSimilarity(q1: string, q2: string): number {
  const getTokens = (str: string) => {
    return new Set(
      str
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(t => t.length > 2 && !STOP_WORDS.has(t))
    );
  };

  const setA = getTokens(q1);
  const setB = getTokens(q2);

  if (setA.size === 0 || setB.size === 0) return 0;

  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) {
      intersection++;
    }
  }

  const union = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Filters out duplicate or overly similar questions from a generated list.
 * Retains the question with higher importance rating.
 */
export function filterDuplicateFAQs<T extends { question: string; importance: number }>(
  faqs: T[],
  threshold = 0.65
): { uniqueFaqs: T[]; removedCount: number } {
  const result: T[] = [];
  let removedCount = 0;

  // Sort by importance descending so best version is kept
  const sorted = [...faqs].sort((a, b) => b.importance - a.importance);

  for (const candidate of sorted) {
    const isDuplicate = result.some(
      existing => calculateQuestionSimilarity(candidate.question, existing.question) >= threshold
    );

    if (!isDuplicate) {
      result.push(candidate);
    } else {
      removedCount++;
    }
  }

  return {
    uniqueFaqs: result,
    removedCount
  };
}
