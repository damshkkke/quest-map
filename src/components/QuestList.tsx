// src/components/QuestList.tsx
import type { Quest } from '../types/quest';

interface Props {
  quests: Quest[];
  onSelect: (quest: Quest) => void;
}

const TYPE_LABEL: Record<Quest['questType'], string> = {
  main: 'Основной',
  side: 'Побочный',
  daily: 'Ежедневный',
};

const STATUS_LABEL: Record<Quest['status'], string> = {
  available: 'Доступен',
  in_progress: 'В процессе',
  completed: 'Завершён',
};

export function QuestList({ quests, onSelect }: Props) {
  if (quests.length === 0) {
    return (
      <div className="quest-list quest-list--empty">
        <p>Пока нет квестов.</p>
        <p className="quest-list__hint">
          Перейди на карту и кликни по месту, чтобы создать первый.
        </p>
      </div>
    );
  }

  return (
    <ul className="quest-list">
      {quests.map((quest) => (
        <li key={quest.id}>
          <button
            className={`quest-card quest-card--${quest.questType} ${
              quest.status === 'completed' ? 'is-completed' : ''
            }`}
            onClick={() => onSelect(quest)}
          >
            <div className="quest-card__head">
              <span className="quest-card__title">{quest.title}</span>
              <span className={`quest-card__status quest-card__status--${quest.status}`}>
                {STATUS_LABEL[quest.status]}
              </span>
            </div>
            {quest.description && (
              <p className="quest-card__desc">{quest.description}</p>
            )}
            <div className="quest-card__meta">
              <span>{TYPE_LABEL[quest.questType]}</span>
              <span>Сложность {quest.difficulty}/5</span>
              {quest.reward && <span>{quest.reward}</span>}
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}