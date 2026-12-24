// src/components/MapCenter.tsx
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

interface Props {
  coords: { lat: number; lng: number } | null;
}

export function MapCenter({ coords }: Props) {
  const map = useMap();

  useEffect(() => {
    if (!coords) return;
    map.setView([coords.lat, coords.lng], 13, { animate: true });
  }, [coords, map]);

  return null;
}