// src/components/QuestForm.tsx
import { useState } from 'react';
import type { Quest, QuestType } from '../types/quest';

interface Props {
  lat: number;
  lng: number;
  onSave: (quest: Omit<Quest, 'id'>) => void;
}

export function QuestForm({ lat, lng, onSave }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questType, setQuestType] = useState<QuestType>('side');
  const [difficulty, setDifficulty] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [reward, setReward] = useState('');
  const [dueDate, setDueDate] = useState('');

  const canSave = title.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      lat,
      lng,
      questType,
      difficulty,
      status: 'available',
      reward: reward.trim(),
      dueDate: dueDate || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="quest-form">
      <p className="quest-form__coords">
        Точка: {lat.toFixed(5)}, {lng.toFixed(5)}
      </p>

      <label>
        Название
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например, «Купить молоко»"
          required
        />
      </label>

      <label>
        Описание
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </label>

      <div className="quest-form__row">
        <label>
          Тип квеста
          <select
            value={questType}
            onChange={(e) => setQuestType(e.target.value as QuestType)}
          >
            <option value="main">Основной</option>
            <option value="side">Побочный</option>
            <option value="daily">Ежедневный</option>
          </select>
        </label>

        <label>
          Сложность
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
            }
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="quest-form__row">
        <label>
          Награда
          <input
            value={reward}
            onChange={(e) => setReward(e.target.value)}
            placeholder="+10 опыта"
          />
        </label>

        <label>
          Срок
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
      </div>

      <button type="submit" className="btn btn--primary" disabled={!canSave}>
        Сохранить квест
      </button>
    </form>
  );
}