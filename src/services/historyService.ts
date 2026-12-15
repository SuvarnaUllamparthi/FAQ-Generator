import { GenerationSession } from '../types/faq';

const STORAGE_KEY = 'faqgen_ai_sessions_v1';

export function getSavedSessions(): GenerationSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse saved sessions from localStorage', e);
    return [];
  }
}

export function saveSessionToHistory(session: GenerationSession): void {
  try {
    const current = getSavedSessions();
    // Keep max 25 sessions
    const updated = [session, ...current.filter(s => s.id !== session.id)].slice(0, 25);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save session to localStorage', e);
  }
}

export function deleteSessionFromHistory(id: string): GenerationSession[] {
  try {
    const current = getSavedSessions();
    const updated = current.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete session', e);
    return [];
  }
}

export function clearAllSessionHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear history', e);
  }
}
