import { useState } from 'react';
import { QuestMap } from './components/QuestMap';
import { QuestForm } from './components/QuestForm';
import { useQuests } from './hooks/useQuests';
import type { Quest } from './types/quest';

export default function App() {
  const { quests, addQuest, setStatus } = useQuests();
  const [pendingPoint, setPendingPoint] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);

  const handleSave = (quest: Omit<Quest, 'id'>) => {
    addQuest(quest);
    setPendingPoint(null);
  };

  return (
    <div style={{ position: 'relative', height: '100vh' }}>
      <QuestMap
        quests={quests}
        pendingPoint={pendingPoint}
        onPickPoint={(lat, lng) => setPendingPoint({ lat, lng })}
        onSelectQuest={setSelectedQuest}
      />

      {pendingPoint && (
        <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 1000, background: '#fff', padding: 16, borderRadius: 8, maxWidth: 320 }}>
          <QuestForm
            lat={pendingPoint.lat}
            lng={pendingPoint.lng}
            onSave={handleSave}
            onCancel={() => setPendingPoint(null)}
          />
        </div>
      )}

      {selectedQuest && (
        <div style={{ position: 'absolute', bottom: 16, left: 16, zIndex: 1000, background: '#fff', padding: 16, borderRadius: 8 }}>
          <h4>{selectedQuest.title}</h4>
          <p>Статус: {selectedQuest.status}</p>
          <button onClick={() => { setStatus(selectedQuest.id, 'in_progress'); setSelectedQuest(null); }}>
            Начать квест
          </button>
          <button onClick={() => { setStatus(selectedQuest.id, 'completed'); setSelectedQuest(null); }}>
            Завершить
          </button>
          <button onClick={() => setSelectedQuest(null)}>Закрыть</button>
        </div>
      )}
    </div>
  );
}