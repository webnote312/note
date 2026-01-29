import { useState, useCallback, useMemo, useEffect } from "react";
import { categories, Note, Category, searchNotes, getNoteById, getAllNotes, waitForNotes } from "@/data/notes";

const EDIT_ENABLED = import.meta.env.VITE_ENABLE_EDIT === "true";
const STORAGE_KEY_PREFIX = "note_edit_";

export function useNotes() {
  const [selectedNoteId, setSelectedNoteId] = useState<string>("introduction");
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["getting-started", "guides", "reference"])
  );
  const [allNotes, setAllNotes] = useState<Record<string, Note>>({});
  const [notesLoaded, setNotesLoaded] = useState(false);

  // 노트들이 로드될 때까지 기다림
  useEffect(() => {
    waitForNotes().then(() => {
      const notes = getAllNotes();
      const notesMap = notes.reduce((acc, note) => {
        acc[note.id] = note;
        return acc;
      }, {} as Record<string, Note>);
      setAllNotes(notesMap);
      setNotesLoaded(true);
    });
  }, []);

  const selectedNote = useMemo(() => {
    const baseNote = allNotes[selectedNoteId];
    if (!baseNote || !EDIT_ENABLED) return baseNote;
    
    // localStorage에서 편집된 내용이 있으면 반영
    const editedContent = localStorage.getItem(STORAGE_KEY_PREFIX + selectedNoteId);
    if (editedContent) {
      return { ...baseNote, content: editedContent };
    }
    return baseNote;
  }, [selectedNoteId, allNotes]);

  const selectNote = useCallback((id: string) => {
    setSelectedNoteId(id);
  }, []);

  const toggleCategory = useCallback((categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  const isCategoryExpanded = useCallback(
    (categoryId: string) => expandedCategories.has(categoryId),
    [expandedCategories]
  );

  const saveNote = useCallback((id: string, content: string) => {
    if (!EDIT_ENABLED) return;
    localStorage.setItem(STORAGE_KEY_PREFIX + id, content);
  }, []);

  const resetNote = useCallback((id: string) => {
    if (!EDIT_ENABLED) return;
    localStorage.removeItem(STORAGE_KEY_PREFIX + id);
  }, []);

  return {
    notes: Object.values(allNotes),
    categories,
    selectedNote,
    selectedNoteId,
    selectNote,
    toggleCategory,
    isCategoryExpanded,
    saveNote,
    resetNote,
    isEditEnabled: EDIT_ENABLED,
  };
}

export function useSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchNotes(query);
  }, [query]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  return {
    query,
    setQuery,
    results,
    isOpen,
    open,
    close,
  };
}
