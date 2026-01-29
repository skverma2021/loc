'use client';

import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { detectTimezone, formatTimeInTimezone } from '@/app/utils/timezoneUtils';

// Dynamically import MapComponent to handle client-side only rendering
const MapComponent = dynamic(() => import('./MapComponent'), {
  loading: () => <div className="w-full h-96 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center"><span className="text-gray-400">Loading map...</span></div>,
  ssr: false,
});

interface LocationData {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  timezone: string;
  currentTime: string;
  loading: boolean;
  error: string | null;
}

export default function LocationDisplay() {
  const [location, setLocation] = useState<LocationData>({
    latitude: 0,
    longitude: 0,
    city: '',
    country: '',
    timezone: '',
    currentTime: '',
    loading: true,
    error: null,
  });

  useEffect(() => {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        loading: false,
        error: 'Geolocation is not supported by your browser',
      }));
      return;
    }

    // Get user's location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Parallel API calls for location and timezone data
          const [geoResponse, timezoneData] = await Promise.all([
            fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            ),
            detectTimezone(latitude, longitude),
          ]);

          if (!geoResponse.ok) {
            throw new Error('Failed to fetch location data');
          }

          const data = await geoResponse.json();
          const city = data.address?.city || data.address?.town || 'Unknown';
          const country = data.address?.country || 'Unknown';
          const currentTime = formatTimeInTimezone(timezoneData.timezone);

          setLocation({
            latitude,
            longitude,
            city,
            country,
            timezone: timezoneData.timezone,
            currentTime,
            loading: false,
            error: null,
          });
        } catch (err) {
          setLocation((prev) => ({
            ...prev,
            latitude,
            longitude,
            loading: false,
            error: `Coordinates: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (Location name failed to load)`,
          }));
        }
      },
      (error) => {
        setLocation((prev) => ({
          ...prev,
          loading: false,
          error: `Error getting location: ${error.message}`,
        }));
      }
    );
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Your Location
        </h1>

        {location.loading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
            <p className="text-gray-600 mt-4">Detecting your location...</p>
          </div>
        ) : location.error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-sm">{location.error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side: Location data */}
            <div className="space-y-4">
              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">City</p>
                <p className="text-gray-900 text-2xl font-bold">{location.city}</p>
              </div>

              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">Country</p>
                <p className="text-gray-900 text-2xl font-bold">{location.country}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-gray-600 text-xs font-semibold uppercase">
                    Latitude
                  </p>
                  <p className="text-gray-900 text-lg font-bold">
                    {location.latitude.toFixed(4)}
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-gray-600 text-xs font-semibold uppercase">
                    Longitude
                  </p>
                  <p className="text-gray-900 text-lg font-bold">
                    {location.longitude.toFixed(4)}
                  </p>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">Timezone</p>
                <p className="text-gray-900 text-xl font-bold">{location.timezone}</p>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-semibold">Local Time</p>
                <p className="text-gray-900 text-lg font-mono">{location.currentTime}</p>
              </div>

              <button
                onClick={() => window.location.reload()}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Refresh Location
              </button>
            </div>

            {/* Right side: Map */}
            <div className="flex flex-col items-center justify-center">
              <p className="text-gray-600 text-sm font-semibold mb-3">Map View</p>
              <MapComponent
                latitude={location.latitude}
                longitude={location.longitude}
                city={location.city}
                country={location.country}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
