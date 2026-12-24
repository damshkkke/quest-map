// src/hooks/useGeolocation.ts
import { useState, useEffect } from 'react';

interface GeoState {
  coords: { lat: number; lng: number } | null;
  status: 'idle' | 'loading' | 'granted' | 'denied' | 'unavailable';
}

const GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: false, // для центра карты высокая точность не нужна
  timeout: 5000,
  maximumAge: 60000, // кэш 1 минута — не дёргать GPS при каждом монтировании
};

export function useGeolocation(): GeoState {
  const [state, setState] = useState<GeoState>({
    coords: null,
    status: 'idle',
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setState({ coords: null, status: 'unavailable' });
      return;
    }

    setState({ coords: null, status: 'loading' });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coords: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          status: 'granted',
        });
      },
      (error) => {
        // 1 = PERMISSION_DENIED, 2 = POSITION_UNAVAILABLE, 3 = TIMEOUT
        const denied = error.code === error.PERMISSION_DENIED;
        setState({
          coords: null,
          status: denied ? 'denied' : 'unavailable',
        });
      },
      GEO_OPTIONS
    );
  }, []);

  return state;
}