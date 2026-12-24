// src/hooks/useQuests.ts
import { useState, useEffect, useCallback } from 'react';
import type { Quest, QuestStatus } from '../types/quest';

const STORAGE_KEY = 'quest-map-quests';

function loadQuests(): Quest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useQuests() {
  const [quests, setQuests] = useState<Quest[]>(loadQuests);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quests));
  }, [quests]);

  const addQuest = useCallback((quest: Omit<Quest, 'id'>) => {
    const newQuest: Quest = {
      ...quest,
      id: crypto.randomUUID(),
    };
    setQuests((prev) => [...prev, newQuest]);
    return newQuest;
  }, []);

  const updateQuest = useCallback((id: string, patch: Partial<Quest>) => {
    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...patch } : q))
    );
  }, []);

  const removeQuest = useCallback((id: string) => {
    setQuests((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const setStatus = useCallback((id: string, status: QuestStatus) => {
    updateQuest(id, { status });
  }, [updateQuest]);

  return { quests, addQuest, updateQuest, removeQuest, setStatus };
}