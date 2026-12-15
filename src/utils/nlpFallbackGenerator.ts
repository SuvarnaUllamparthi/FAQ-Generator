import { FAQItem, FAQDifficulty, FAQStyle, FAQQuestionStyle } from '../types/faq';
import { segmentSentences, extractKeyTopics } from './textProcessing';

/**
 * Deterministic NLP rule-based Question & Answer synthesizer
 * Used as a zero-failure fallback if the transformer API encounters network/service latency.
 * Employs sentence pattern matching, definition extraction, and entity linking.
 */
export function generateDeterministicNLPFAQs(
  text: string,
  numRequested = 10,
  style: FAQStyle = 'General',
  difficulty: FAQDifficulty = 'Intermediate',
  questionStyle: FAQQuestionStyle = 'Direct'
): { faqs: FAQItem[]; topics: string[]; summary: string } {
  const sentences = segmentSentences(text);
  const topics = extractKeyTopics(text, 10);
  const faqs: FAQItem[] = [];

  // Patterns for identifying definitional and explanatory sentences
  const definitionPatterns = [
    { regex: /([A-Z][a-zA-Z\s]{2,30})\s+(is|are|refers to|represents|is defined as|is a multidisciplinary field of)\s+(.+)/i, type: 'Conceptual' as FAQQuestionStyle },
    { regex: /([A-Z][a-zA-Z\s]{2,30})\s+(enables|allows|provides|implements|facilitates)\s+(.+)/i, type: 'Practical' as FAQQuestionStyle },
    { regex: /(The primary objective of|The main goal of|The purpose of)\s+([a-zA-Z\s]{2,30})\s+(is to\s+.+)/i, type: 'Direct' as FAQQuestionStyle },
    { regex: /([A-Z][a-zA-Z\s]{2,30})\s+(suffered from|struggled with|limited by|prevented by)\s+(.+)/i, type: 'Conceptual' as FAQQuestionStyle },
    { regex: /(Historically|During|In \d{4},)\s+([A-Z][a-zA-Z\s,]{2,40})\s+(.+)/i, type: 'Direct' as FAQQuestionStyle },
  ];

  const usedSentences = new Set<number>();

  // 1. Try pattern-matched questions first
  for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
    const s = sentences[sIdx];
    for (const pattern of definitionPatterns) {
      const match = s.match(pattern.regex);
      if (match && match[1] && match[3] && !usedSentences.has(sIdx)) {
        usedSentences.add(sIdx);
        const subject = match[1].trim().replace(/^[Tt]he\s+/, '');
        let q = `What is ${subject} and how does it function?`;
        if (pattern.type === 'Practical') {
          q = `How does ${subject} operate in practice?`;
        } else if (s.toLowerCase().includes('primary objective of') || s.toLowerCase().includes('main goal of')) {
          const entity = s.replace(/.*(primary objective of|main goal of)\s+/i, '').replace(/\s+is\s+to.*/i, '').trim();
          q = `What is the primary objective of ${entity || subject}?`;
        } else if (s.includes('suffered') || s.includes('limited')) {
          q = `What limitations or challenges are associated with ${subject}?`;
        }

        const category = topics.find(t => s.toLowerCase().includes(t.toLowerCase())) || 'Core Concepts';

        faqs.push({
          id: `nlp-gen-${faqs.length + 1}`,
          question: q,
          answer: s,
          importance: Math.min(0.96 - faqs.length * 0.02, 0.98),
          category: category,
          difficulty: difficulty,
          questionStyle: pattern.type,
          sourceSnippet: s,
        });

        if (faqs.length >= numRequested) break;
      }
    }
    if (faqs.length >= numRequested) break;
  }

  // 2. Synthesize questions from extracted key topics if more are needed
  for (const topic of topics) {
    if (faqs.length >= numRequested) break;

    // Find best sentence mentioning this topic
    const candidateIdx = sentences.findIndex((s, idx) => !usedSentences.has(idx) && s.toLowerCase().includes(topic.toLowerCase()));
    if (candidateIdx !== -1) {
      usedSentences.add(candidateIdx);
      const s = sentences[candidateIdx];
      faqs.push({
        id: `nlp-gen-${faqs.length + 1}`,
        question: `How does the source content describe ${topic}?`,
        answer: s,
        importance: Math.max(0.75, 0.90 - faqs.length * 0.02),
        category: topic,
        difficulty: difficulty,
        questionStyle: questionStyle,
        sourceSnippet: s,
      });
    }
  }

  // 3. Fill remaining with informational sentence units if still short
  for (let i = 0; i < sentences.length && faqs.length < numRequested; i++) {
    if (!usedSentences.has(i) && sentences[i].length > 40) {
      usedSentences.add(i);
      const s = sentences[i];
      const firstWords = s.split(' ').slice(0, 4).join(' ');
      faqs.push({
        id: `nlp-gen-${faqs.length + 1}`,
        question: `What key information is detailed regarding "${firstWords}..."?`,
        answer: s,
        importance: 0.82,
        category: 'General',
        difficulty: difficulty,
        questionStyle: 'Direct',
        sourceSnippet: s,
      });
    }
  }

  return {
    faqs: faqs.slice(0, numRequested),
    topics: topics.slice(0, 8),
    summary: sentences.slice(0, 2).join(' ') || 'Analyzed source document.',
  };
}
