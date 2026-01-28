'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export default function MapComponent({
  latitude,
  longitude,
  city,
  country,
}: MapComponentProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainer.current || !latitude || !longitude) return;

    // Initialize map only once
    if (!map.current) {
      map.current = L.map(mapContainer.current).setView(
        [latitude, longitude],
        13
      );

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map.current);
    } else {
      // Update map view if location changes
      map.current.setView([latitude, longitude], 13);
    }

    // Remove old marker if it exists
    if (markerRef.current) {
      markerRef.current.remove();
    }

    // Add new marker
    markerRef.current = L.marker([latitude, longitude])
      .bindPopup(
        `<div class="font-semibold">${city}, ${country}</div><div class="text-sm text-gray-600">${latitude.toFixed(4)}, ${longitude.toFixed(4)}</div>`
      )
      .addTo(map.current)
      .openPopup();

    // Custom marker icon styling
    const icon = L.icon({
      iconUrl:
        'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEMxNi40MTggMCAyMCA0LjU4MiAyMCA5YzAgNS45OTEtNiAxNS03LjY1MiAxNS45OTFDMTIuNDYyIDI1IDEyIDI1IDEyIDI1cy0uNDYyIDAtLjM0OCAwQzYgMjQgMCAxNC45OTEgMCA5IDAgNC41ODIgMy41ODIgMCAxMiAweiIgZmlsbD0iIzQzNjZGMiIgc3Ryb2tlPSIjMjE1M0U1IiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjkiIHI9IjQiIGZpbGw9IiNGRkYiIHN0cm9rZT0iIzIxNTNFNSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    markerRef.current.setIcon(icon);

    return () => {
      // Cleanup on unmount
      if (map.current) {
        map.current.off();
      }
    };
  }, [latitude, longitude, city, country]);

  return (
    <div
      ref={mapContainer}
      className="w-full h-96 rounded-lg shadow-md border-2 border-gray-200"
      style={{ zIndex: 10 }}
    />
  );
}
