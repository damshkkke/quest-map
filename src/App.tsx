import { useState, useMemo } from 'react';
import { QuestMap } from './components/QuestMap';
import { QuestList } from './components/QuestList';
import { QuestSheet } from './components/QuestSheet';
import { QuestForm } from './components/QuestForm';
import { QuestDetails } from './components/QuestDetails';
import { QuestFilterPanel } from './components/QuestFilterPanel';
import { AppHeader } from './components/AppHeader';
import { useQuests } from './hooks/useQuests';
import { applyFilter } from './utils/filterQuests';
import type { Quest } from './types/quest';
import type { QuestFilter } from './types/filter';

const EMPTY_FILTER: QuestFilter = {
  types: new Set(),
  statuses: new Set(),
  areaKey: null,
};

export default function App() {
  const { quests, addQuest, removeQuest, setStatus } = useQuests();
  const [view, setView] = useState<'map' | 'list'>('map');
  const [filter, setFilter] = useState<QuestFilter>(EMPTY_FILTER);
  const [filterOpen, setFilterOpen] = useState(false);
  const [pendingPoint, setPendingPoint] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedQuestId, setSelectedQuestId] = useState<string | null>(null);

  const selectedQuest = quests.find((q) => q.id === selectedQuestId) ?? null;
  const visibleQuests = useMemo(() => applyFilter(quests, filter), [quests, filter]);

  const handleSave = (quest: Omit<Quest, 'id'>) => {
    addQuest(quest);
    setPendingPoint(null);
  };

  return (
    <div className="app">
      <AppHeader
        view={view}
        onViewChange={setView}
        onOpenFilter={() => setFilterOpen(true)}
        filterActive={
          filter.types.size > 0 || filter.statuses.size > 0 || filter.areaKey !== null
        }
      />

      <main className="app__content">
        {view === 'map' ? (
          <QuestMap
            quests={visibleQuests}
            pendingPoint={pendingPoint}
            onPickPoint={(lat, lng) => setPendingPoint({ lat, lng })}
            onSelectQuest={(q) => setSelectedQuestId(q.id)}
          />
        ) : (
          <QuestList quests={visibleQuests} onSelect={(q) => setSelectedQuestId(q.id)} />
        )}
      </main>

      <QuestSheet
        open={pendingPoint !== null}
        title="Новый квест"
        onClose={() => setPendingPoint(null)}
      >
        {pendingPoint && (
          <QuestForm lat={pendingPoint.lat} lng={pendingPoint.lng} onSave={handleSave} />
        )}
      </QuestSheet>

      <QuestSheet
        open={selectedQuest !== null}
        title={selectedQuest?.title ?? ''}
        onClose={() => setSelectedQuestId(null)}
      >
        {selectedQuest && (
          <QuestDetails
            quest={selectedQuest}
            onStatusChange={setStatus}
            onDelete={(id) => { removeQuest(id); setSelectedQuestId(null); }}
            onClose={() => setSelectedQuestId(null)}
          />
        )}
      </QuestSheet>

      <QuestSheet
        open={filterOpen}
        title="Фильтр"
        onClose={() => setFilterOpen(false)}
      >
        <QuestFilterPanel quests={quests} filter={filter} onChange={setFilter} />
      </QuestSheet>
    </div>
  );
}