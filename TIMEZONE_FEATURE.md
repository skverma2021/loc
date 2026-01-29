# Timezone Detection Feature

## Overview
Automatically detects the user's timezone based on their geographic location and displays the current local time in that timezone.

## Features
- ✓ Timezone detection from coordinates (latitude/longitude)
- ✓ Current local time display formatted for detected timezone
- ✓ UTC offset calculation
- ✓ Fallback to browser's timezone if API fails
- ✓ Parallel API calls for faster loading

## Implementation

### New Files
- **[app/utils/timezoneUtils.ts](app/utils/timezoneUtils.ts)** - Timezone detection and formatting utilities

### Modified Files
- **[app/components/LocationDisplay.tsx](app/components/LocationDisplay.tsx)** - Integrated timezone display
- **[README.md](README.md)** - Added timezone documentation

### Key Functions

#### detectTimezone(latitude, longitude)
Detects timezone from geographic coordinates using:
1. Primary: `timezonelookup.akamai.com` API (free, no auth)
2. Fallback: Browser's `Intl.DateTimeFormat` timezone detection

Returns:
```typescript
{
  timezone: "America/Los_Angeles",
  utcOffset: "UTC-08:00"
}
```

#### formatTimeInTimezone(timezone)
Formats current time in the specified timezone using `Intl.DateTimeFormat`

Returns: "Mon, Jan 27, 02:35:48 PM"

### UI Display

#### Timezone Card (Green)
```
Timezone
America/Los_Angeles
```

#### Local Time Card (Amber)
```
Local Time
Mon, Jan 27, 02:35:48 PM
```

## Data Flow
```
User Grants Location Permission
         ↓
Geolocation API gets coordinates
         ↓
Parallel API calls:
├─ Nominatim: Get city/country
└─ Timezone Lookup: Get timezone from coordinates
         ↓
formatTimeInTimezone() formats current time
         ↓
Display all location data + timezone + local time
```

## Timezone Detection Algorithm

1. **API Lookup**: Call `timezonelookup.akamai.com/tz?lat=X&lon=Y`
2. **Parsing**: Extract timezone name from response
3. **UTC Offset Calculation**: Use `Intl.DateTimeFormat` to calculate offset
4. **Time Formatting**: Format current time for detected timezone

## Browser Compatibility
- All modern browsers with `Intl` API support
- `Intl.DateTimeFormat`: Chrome 24+, Firefox 29+, Safari 10+, Edge 12+
- Graceful fallback to browser's local timezone

## Error Handling
- If timezone API fails → Use browser timezone
- If timezone formatting fails → Return "UTC"
- If coordinates invalid → Skip timezone detection

## Performance
- Parallel API calls reduce total loading time
- Timezone formatting uses native Intl API (no extra libraries)
- Minimal JavaScript overhead

## Testing the Feature
1. Visit http://localhost:3000
2. Grant location permission
3. Observe timezone card shows your timezone name
4. Local time card displays current time in that timezone
5. Time updates correctly based on detected location

## Customization

### Change Timezone Detection Source
Edit [app/utils/timezoneUtils.ts](app/utils/timezoneUtils.ts):
```typescript
// Replace this URL with another timezone API
const response = await fetch(
  `https://api.example.com/timezone?lat=${latitude}&lon=${longitude}`
);
```

### Adjust Time Format
Modify `formatTimeInTimezone()` options:
```typescript
const formatter = new Intl.DateTimeFormat('en-US', {
  // Add or modify these options
  hour12: false,  // Use 24-hour format
  timeZoneName: 'short',  // Add timezone abbreviation
});
```

## Known Limitations
- Timezone API depends on external service availability
- Browser's timezone used as fallback (may not be accurate if user's device timezone is wrong)
- DST transitions handled by browser's `Intl` API

## Future Enhancements
- Show UTC offset prominently
- Display timezone abbreviation (e.g., "PST", "PDT")
- Show sunrise/sunset times for detected timezone
- Display timezone relative to user's home timezone
- Save and display multiple timezone comparisons

---
**Status**: ✓ Complete and tested  
**Date Implemented**: January 28, 2026  
**Dependencies**: None (uses native browser APIs and free timezone API)
