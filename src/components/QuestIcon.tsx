import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Swords, Scroll, Sun } from 'lucide-react';
import type { QuestType, QuestStatus } from '../types/quest';

const COLORS: Record<QuestType, string> = {
  main: '#e0b45c',
  side: '#7c5cbf',
  daily: '#5cb8b0',
};

const ICON_COMPONENTS: Record<QuestType, typeof Swords> = {
  main: Swords,
  side: Scroll,
  daily: Sun,
};

export function createQuestIcon(type: QuestType, status: QuestStatus) {
  const color = COLORS[type];
  const dimmed = status === 'completed';
  const Icon = ICON_COMPONENTS[type];

  const iconHtml = renderToStaticMarkup(
    <Icon size={20} strokeWidth={1.8} color="currentColor" />
  );

  return L.divIcon({
    className: 'quest-marker',
    html: `
      <div class="quest-marker__pin" style="--pin-color: ${color}; opacity: ${dimmed ? 0.45 : 1};">
        ${iconHtml}
      </div>
    `,
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -40],
  });
}

export function createPendingIcon() {
  return L.divIcon({
    className: 'quest-marker quest-marker--pending',
    html: `<div class="quest-marker__pin" style="--pin-color: #f0e6d2; opacity: 1;"></div>`,
    iconSize: [24, 30],
    iconAnchor: [12, 30],
  });
}

export function createUserIcon() {
  return L.divIcon({
    className: 'user-marker',
    html: `
      <div class="user-marker__pulse"></div>
      <div class="user-marker__dot"></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}