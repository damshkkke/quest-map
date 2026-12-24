export type QuestType = 'main' | 'side' | 'daily';
export type QuestStatus = 'available' | 'in_progress' | 'completed';

export interface Quest {
  id: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  questType: QuestType;
  difficulty: 1 | 2 | 3 | 4 | 5;
  status: QuestStatus;
  reward: string;
  dueDate?: string; // ISO string
}