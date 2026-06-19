import { useEffect, useRef } from 'react';

interface MapPickerProps {
  branches: { id: number; name: string; lat: number; lng: number }[];
  onMapClick: (coords: [number, number]) => void;
  selectedCoords?: [number, number] | null;
}

export default function MapPicker({ branches, onMapClick, selectedCoords }: MapPickerProps) {
  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ymaps = (window as any).ymaps;

    if (!ymaps) {
      const checkYmaps = setInterval(() => {
        if ((window as any).ymaps) {
          clearInterval(checkYmaps);
          initMap();
        }
      }, 100);
      return;
    }

    ymaps.ready(initMap);

    function initMap() {
      if (!mapContainerRef.current) return;

      mapRef.current = new ymaps.Map(mapContainerRef.current, {
        center: [55.751244, 37.618423],
        zoom: 10,
      });

      mapRef.current.events.add('click', (e: any) => {
        const coords = e.get('coords');
        onMapClick(coords);
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.geoObjects.removeAll();

    branches.forEach(b => {
      const placemark = new (window as any).ymaps.Placemark(
        [b.lat, b.lng],
        { balloonContent: b.name },
        { preset: 'islands#blueCircleIcon' }
      );
      mapRef.current.geoObjects.add(placemark);
    });

    if (selectedCoords) {
      const placemark = new (window as any).ymaps.Placemark(
        selectedCoords,
        { balloonContent: 'Новый филиал' },
        { preset: 'islands#redCircleIcon' }
      );
      mapRef.current.geoObjects.add(placemark);
    }
  }, [branches, selectedCoords]);

  return <div ref={mapContainerRef} style={{ width: '100%', height: '400px' }} />;
}