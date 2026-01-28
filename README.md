# Location Detector App

A Next.js application that detects and displays the user's geographic location including city, country, latitude, and longitude.

## Features

- **Browser Geolocation**: Uses the browser's Geolocation API to detect user location
- **Reverse Geocoding**: Converts coordinates to city and country using OpenStreetMap Nominatim API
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
  - Fetches reverse geocoding data from OpenStreetMap Nominatim API
  - Displays loading state, errors, and location information

- **Main Page** (app/page.tsx):
  - Imports and renders the LocationDisplay component

## Browser Compatibility

The Geolocation API is supported in all modern browsers:
- Chrome/Edge 50+
- Firefox 3.5+
- Safari 5+
- Opera 10.6+

Note: Users must grant permission for the app to access their location.

## Troubleshooting

### "Geolocation is not supported"
- Use a modern browser that supports the Geolocation API

### "Location name failed to load"
- The coordinates were found but the reverse geocoding failed

### Browser denies location access
- Check your browser's location permissions
