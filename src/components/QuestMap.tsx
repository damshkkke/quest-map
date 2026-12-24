import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Quest } from '../types/quest';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

interface Props {
  quests: Quest[];
  pendingPoint: { lat: number; lng: number } | null;
  onPickPoint: (lat: number, lng: number) => void;
  onSelectQuest: (quest: Quest) => void;
}

export function QuestMap({ quests, pendingPoint, onPickPoint, onSelectQuest }: Props) {
  return (
    <MapContainer
      center={[55.7558, 37.6173] as [number, number]}
      zoom={12}
      zoomControl={false}
      style={{ height: '100vh', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onPick={onPickPoint} />

      {pendingPoint && (
        <Marker position={[pendingPoint.lat, pendingPoint.lng] as [number, number]} />
      )}

      {quests.map((quest) => (
        <Marker
          key={quest.id}
          position={[quest.lat, quest.lng] as [number, number]}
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