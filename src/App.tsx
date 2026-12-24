// src/App.tsx
import { useState } from 'react';
import { QuestMap } from './components/QuestMap';
import { QuestList } from './components/QuestList';
import { QuestSheet } from './components/QuestSheet';
import { QuestForm } from './components/QuestForm';
import { QuestDetails } from './components/QuestDetails';
import { AppHeader } from './components/AppHeader';
import { useQuests } from './hooks/useQuests';
import type { Quest } from './types/quest';

export default function App() {
  const { quests, addQuest, removeQuest, setStatus } = useQuests();
  const [view, setView] = useState<'map' | 'list'>('map');
  const [pendingPoint, setPendingPoint] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedQuestId, setSelectedQuestId] = useState<string | null>(null);

  const selectedQuest = quests.find((q) => q.id === selectedQuestId) ?? null;

  const handleSave = (quest: Omit<Quest, 'id'>) => {
    addQuest(quest);
    setPendingPoint(null);
  };

  return (
    <div className="app">
      <AppHeader view={view} onViewChange={setView} />

      <main className="app__content">
        {view === 'map' ? (
          <QuestMap
            quests={quests}
            pendingPoint={pendingPoint}
            onPickPoint={(lat, lng) => setPendingPoint({ lat, lng })}
            onSelectQuest={(q) => setSelectedQuestId(q.id)}
          />
        ) : (
          <QuestList
            quests={quests}
            onSelect={(q) => setSelectedQuestId(q.id)}
          />
        )}
      </main>

      <QuestSheet
        open={pendingPoint !== null}
        title="Новый квест"
        onClose={() => setPendingPoint(null)}
      >
        {pendingPoint && (
          <QuestForm
            lat={pendingPoint.lat}
            lng={pendingPoint.lng}
            onSave={handleSave}
          />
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
            onDelete={(id) => {
              removeQuest(id);
              setSelectedQuestId(null);
            }}
            onClose={() => setSelectedQuestId(null)}
          />
        )}
      </QuestSheet>
    </div>
  );
}