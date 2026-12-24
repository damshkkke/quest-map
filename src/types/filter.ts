import type { QuestType, QuestStatus } from './quest';

export interface QuestFilter {
  types: Set<QuestType>;       // пусто = показывать все
  statuses: Set<QuestStatus>;  // пусто = показывать все
  areaKey: string | null;      // null = все области
}