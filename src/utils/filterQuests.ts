import type { Quest } from '../types/quest';
import type { QuestFilter } from '../types/filter';

export function getAreaKey(quest: Quest): string {
  return `${quest.lat.toFixed(2)},${quest.lng.toFixed(2)}`;
}

export function getAreaLabel(quest: Quest): string {
  return `${quest.lat.toFixed(2)}, ${quest.lng.toFixed(2)}`;
}

export function applyFilter(quests: Quest[], filter: QuestFilter): Quest[] {
  return quests.filter((q) => {
    if (filter.types.size > 0 && !filter.types.has(q.questType)) return false;
    if (filter.statuses.size > 0 && !filter.statuses.has(q.status)) return false;
    if (filter.areaKey !== null && getAreaKey(q) !== filter.areaKey) return false;
    return true;
  });
}

export function getAreas(quests: Quest[]): { key: string; label: string; count: number }[] {
  const map = new Map<string, { key: string; label: string; count: number }>();
  for (const q of quests) {
    const key = getAreaKey(q);
    const existing = map.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(key, { key, label: getAreaLabel(q), count: 1 });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}