# Location Detector App

A Next.js application that detects and displays the user's geographic location including city, country, latitude, and longitude.

## Features

- **Browser Geolocation**: Uses the browser's Geolocation API to detect user location
- **Reverse Geocoding**: Converts coordinates to city and country using OpenStreetMap Nominatim API
- **Timezone Detection**: Automatically detects timezone from coordinates and displays local time
- **Interactive Map**: Leaflet-based map visualization showing your location with a custom marker
- **Responsive Design**: Built with Tailwind CSS for a modern, mobile-friendly interface
- **Error Handling**: Graceful error messages if geolocation is unavailable or fails
- **Refresh Functionality**: Button to re-detect location on demand

## Installation

npm install

## Development

npm run dev

Open http://localhost:3000 to view the app in your browser.

## Building for Production

npm run build
npm start

## How It Works

1. The app requests permission to access the user's location when the page loads
2. The browser's Geolocation API returns the user's latitude and longitude
3. These coordinates are sent to OpenStreetMap's Nominatim reverse geocoding API
4. The API response includes the city and country information
5. All information is displayed in a user-friendly card layout

## Architecture

- **LocationDisplay Component** (app/components/LocationDisplay.tsx):
  - Client-side component ('use client') that handles geolocation detection
  - Uses React hooks (useState, useEffect) to manage location state
  - Dynamically imports MapComponent to avoid SSR issues
  - Fetches reverse geocoding data from OpenStreetMap Nominatim API
  - Detects timezone using coordinates
  - Formats current local time for the detected timezone
  - Displays loading state, errors, and location information
  - Two-column responsive layout: data on left, map on right

- **MapComponent** (`app/components/MapComponent.tsx`):
  - Interactive Leaflet map powered by OpenStreetMap tiles
  - Automatically centers on detected location
  - Custom blue marker with location popup
  - Dynamic marker updates when location changes
  - Zoom level 13 for optimal city-level viewing

- **Timezone Utils** (`app/utils/timezoneUtils.ts`):
  - `detectTimezone()`: Detects timezone from latitude/longitude
  - `formatTimeInTimezone()`: Formats current time in detected timezone
  - Fallback to browser's timezone if API lookup fails

- **Main Page** (app/page.tsx):
  - Imports and renders the LocationDisplay component

## Browser Compatibility

The Geolocation API is supported in all modern browsers:
- Chrome/Edge 50+
- Firefox 3.5+
- Safari 5+
- Opera 10.6+

Note: Users must grant permission for the app to access their location.

## Dependencies

### Core Libraries
- **Next.js 16.1.6**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type safety

### Mapping
- **Leaflet**: Open-source JavaScript library for interactive maps
- **react-leaflet**: React components for Leaflet
- **@types/leaflet**: TypeScript type definitions

### Styling
- **Tailwind CSS v4**: Utility-first CSS framework

### APIs
- **Browser Geolocation API**: Device location detection
- **OpenStreetMap Nominatim**: Free reverse geocoding service
- **OpenStreetMap Tiles**: Free map tile provider

## Troubleshooting

### "Geolocation is not supported"
- Use a modern browser that supports the Geolocation API

### "Location name failed to load"
- The coordinates were found but the reverse geocoding failed

### Browser denies location access
- Check your browser's location permissions
