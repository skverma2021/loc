/**
 * Detect timezone from coordinates using a free API
 * Falls back to browser timezone if API fails
 */
export async function detectTimezone(
  latitude: number,
  longitude: number
): Promise<{ timezone: string; utcOffset: string }> {
  try {
    // Try using timezone-by-coordinates API (free, no key required)
    const response = await fetch(
      `https://timezonelookup.akamai.com/tz?lat=${latitude}&lon=${longitude}`,
      { mode: 'no-cors' }
    );

    if (response.ok) {
      const text = await response.text();
      const timezone = text.trim() || 'Unknown';
      const utcOffset = calculateUTCOffset(timezone);
      return { timezone, utcOffset };
    }

    throw new Error('Timezone lookup failed');
  } catch {
    // Fallback: Use browser's timezone detection
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const utcOffset = calculateUTCOffset(timezone);
    return { timezone, utcOffset };
  }
}

/**
 * Calculate UTC offset for a given timezone
 */
function calculateUTCOffset(timezone: string): string {
  try {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(date);
    const timeString = parts
      .map((p) => p.value)
      .join('')
      .match(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/);

    if (!timeString) return 'UTC';

    const [, year, month, day, hour, minute, second] = timeString;
    const tzDate = new Date(
      `${year}-${month}-${day}T${hour}:${minute}:${second}Z`
    );

    // Calculate offset
    const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const diff = (date.getTime() - utcDate.getTime()) / (1000 * 60 * 60);
    const sign = diff >= 0 ? '+' : '-';
    const hours = Math.floor(Math.abs(diff));
    const minutes = Math.round((Math.abs(diff) - hours) * 60);

    return `UTC${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  } catch {
    return 'UTC';
  }
}

/**
 * Format current time in a given timezone
 */
export function formatTimeInTimezone(timezone: string): string {
  try {
    const date = new Date();
    return date.toLocaleString('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  } catch {
    return new Date().toLocaleString();
  }
}
