// src/components/QuestDetails.tsx
import type { Quest, QuestStatus } from '../types/quest';

interface Props {
  quest: Quest;
  onStatusChange: (id: string, status: QuestStatus) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const TYPE_LABEL: Record<Quest['questType'], string> = {
  main: 'Основной квест',
  side: 'Побочный квест',
  daily: 'Ежедневный квест',
};

const STATUS_LABEL: Record<QuestStatus, string> = {
  available: 'Доступен',
  in_progress: 'В процессе',
  completed: 'Завершён',
};

export function QuestDetails({ quest, onStatusChange, onDelete, onClose }: Props) {
  const isCompleted = quest.status === 'completed';

  return (
    <div className={`quest-details quest-details--${quest.questType}`}>
      <div className="quest-details__meta">
        <span className="quest-details__type">{TYPE_LABEL[quest.questType]}</span>
        <span className={`quest-details__status quest-details__status--${quest.status}`}>
          {STATUS_LABEL[quest.status]}
        </span>
      </div>

      {quest.description && (
        <p className="quest-details__desc">{quest.description}</p>
      )}

      <dl className="quest-details__stats">
        <div>
          <dt>Сложность</dt>
          <dd>{quest.difficulty} / 5</dd>
        </div>
        {quest.reward && (
          <div>
            <dt>Награда</dt>
            <dd>{quest.reward}</dd>
          </div>
        )}
        {quest.dueDate && (
          <div>
            <dt>Срок</dt>
            <dd>{new Date(quest.dueDate).toLocaleDateString('ru-RU')}</dd>
          </div>
        )}
      </dl>

      <div className="quest-details__actions">
        {quest.status === 'available' && (
          <button
            className="btn btn--primary"
            onClick={() => onStatusChange(quest.id, 'in_progress')}
          >
            Начать квест
          </button>
        )}

        {quest.status === 'in_progress' && (
          <button
            className="btn btn--primary"
            onClick={() => onStatusChange(quest.id, 'completed')}
          >
            Завершить квест
          </button>
        )}

        {isCompleted && (
          <button
            className="btn btn--ghost"
            onClick={() => onStatusChange(quest.id, 'available')}
          >
            Вернуть в доступные
          </button>
        )}

        <button
          className="btn btn--ghost"
          onClick={() => {
            if (confirm('Удалить квест?')) onDelete(quest.id);
          }}
        >
          Удалить
        </button>
      </div>
    </div>
  );
}