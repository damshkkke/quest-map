// src/components/QuestMap.tsx
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import { LocateFixed } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import type { Quest } from '../types/quest';
import { createQuestIcon, createPendingIcon, createUserIcon } from './QuestIcon';
import { useGeolocation } from '../hooks/useGeolocation';
import { MapCenter } from './MapCenter';

const MOSCOW: [number, number] = [55.7558, 37.6173];

function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function LocateButton({ coords }: { coords: { lat: number; lng: number } | null }) {
  const map = useMap();
  if (!coords) return null;

  return (
    <button
      type="button"
      className="map-locate-btn"
      onTouchStart={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        map.setView([coords.lat, coords.lng], 13, { animate: true });
      }}
      onMouseDown={(e) => e.stopPropagation()}
      aria-label="Показать моё местоположение"
    >
      <LocateFixed size={20} />
    </button>
  );
}
interface Props {
  quests: Quest[];
  pendingPoint: { lat: number; lng: number } | null;
  onPickPoint: (lat: number, lng: number) => void;
  onSelectQuest: (quest: Quest) => void;
}

export function QuestMap({ quests, pendingPoint, onPickPoint, onSelectQuest }: Props) {
  const geo = useGeolocation();

  return (
    <MapContainer
      center={MOSCOW}
      zoom={12}
      zoomControl={false}
      attributionControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onPick={onPickPoint} />
      <MapCenter coords={geo.coords} />

      {geo.coords && (
        <Marker
          position={[geo.coords.lat, geo.coords.lng] as [number, number]}
          icon={createUserIcon()}
          interactive={false}
        />
      )}

      <LocateButton coords={geo.coords} />

      {pendingPoint && (
        <Marker
          position={[pendingPoint.lat, pendingPoint.lng] as [number, number]}
          icon={createPendingIcon()}
        />
      )}

      {quests.map((quest) => (
        <Marker
          key={quest.id}
          position={[quest.lat, quest.lng] as [number, number]}
          icon={createQuestIcon(quest.questType, quest.status)}
          eventHandlers={{ click: () => onSelectQuest(quest) }}
        >
          <Popup>
            <strong>{quest.title}</strong>
            <p>{quest.description}</p>
            <p>Сложность: {quest.difficulty}/5</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}