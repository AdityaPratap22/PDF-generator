import type { DocumentData } from '../types/document';

export interface SavedDocumentEntry {
  id: string;
  savedAt: string;
  grandTotal: number;
  doc: DocumentData;
}

const STORAGE_KEY = 'zohan_saved_documents_v1';

export function loadSavedDocs(): SavedDocumentEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function persistSavedDocs(entries: SavedDocumentEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage write errors
  }
}
