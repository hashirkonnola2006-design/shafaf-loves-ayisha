import type { InvitationConfig } from '../config';

function formatICSDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function formatLocalISTDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  // Convert instant cleanly to Asia/Kolkata (+05:30) wall time so 10:00-16:00 IST stays exact in any viewer TZ
  const ist = new Date(date.getTime() + 330 * 60 * 1000);
  return (
    ist.getUTCFullYear() +
    pad(ist.getUTCMonth() + 1) +
    pad(ist.getUTCDate()) +
    'T' +
    pad(ist.getUTCHours()) +
    pad(ist.getUTCMinutes()) +
    pad(ist.getUTCSeconds())
  );
}

function escapeICS(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadCalendarICS(config: InvitationConfig, locationOverride?: string): void {
  const start = new Date(config.eventDateISO);
  if (Number.isNaN(start.getTime())) {
    return;
  }
  const end = new Date(start.getTime() + (config.eventDurationHours || 6) * 3600 * 1000);
  const couple = `${config.names.groom} ${config.names.connector} ${config.names.bride}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shafaf and Ayisha Nikkah//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:nikkah-${start.getTime()}@shafaf-ayisha`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART;TZID=Asia/Kolkata:${formatLocalISTDate(start)}`,
    `DTEND;TZID=Asia/Kolkata:${formatLocalISTDate(end)}`,
    `SUMMARY:${escapeICS(`${couple} – Nikkah`)}`,
    `LOCATION:${escapeICS(locationOverride ?? `${config.venueName}, ${config.venueAddress}`)}`,
    `DESCRIPTION:${escapeICS(`${config.shareText}\n\nVenue: ${config.venueName}\nDirections: ${config.mapsUrl}`)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${config.names.groom}-${config.names.bride}-Nikkah.ics`.replace(/\s+/g, '-');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
