// src/components/QuestFilterPanel.tsx
import type { Quest, QuestType, QuestStatus } from '../types/quest';
import type { QuestFilter } from '../types/filter';
import { getAreas } from '../utils/filterQuests';

interface Props {
  quests: Quest[];
  filter: QuestFilter;
  onChange: (filter: QuestFilter) => void;
}

const TYPE_OPTIONS: { value: QuestType; label: string }[] = [
  { value: 'main', label: 'Основные' },
  { value: 'side', label: 'Побочные' },
  { value: 'daily', label: 'Ежедневные' },
];

const STATUS_OPTIONS: { value: QuestStatus; label: string }[] = [
  { value: 'available', label: 'Доступные' },
  { value: 'in_progress', label: 'В процессе' },
  { value: 'completed', label: 'Завершённые' },
];

function toggle<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function QuestFilterPanel({ quests, filter, onChange }: Props) {
  const areas = getAreas(quests);

  return (
    <div className="filter-panel">
      <section className="filter-section">
        <h4>Тип квеста</h4>
        <div className="filter-chips">
          {TYPE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`filter-chip ${filter.types.has(opt.value) ? 'is-active' : ''}`}
              onClick={() => onChange({ ...filter, types: toggle(filter.types, opt.value) })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="filter-section">
        <h4>Статус</h4>
        <div className="filter-chips">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`filter-chip ${filter.statuses.has(opt.value) ? 'is-active' : ''}`}
              onClick={() => onChange({ ...filter, statuses: toggle(filter.statuses, opt.value) })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="filter-section">
        <h4>Область</h4>
        <div className="filter-chips">
          <button
            type="button"
            className={`filter-chip ${filter.areaKey === null ? 'is-active' : ''}`}
            onClick={() => onChange({ ...filter, areaKey: null })}
          >
            Все области
          </button>
          {areas.map((area) => (
            <button
              key={area.key}
              type="button"
              className={`filter-chip ${filter.areaKey === area.key ? 'is-active' : ''}`}
              onClick={() => onChange({ ...filter, areaKey: area.key })}
            >
              {area.label} ({area.count})
            </button>
          ))}
        </div>
      </section>

      <button
        type="button"
        className="btn btn--ghost"
        onClick={() => onChange({ types: new Set(), statuses: new Set(), areaKey: null })}
      >
        Сбросить фильтр
      </button>
    </div>
  );
}