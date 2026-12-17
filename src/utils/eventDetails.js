export const EVENT_TIME_ZONE = 'Asia/Kolkata';
export const TEMPLATE_COUNTDOWN_MS = (87 * 86400 + 12 * 3600 + 34 * 60 + 56) * 1000;

const dayFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: EVENT_TIME_ZONE, weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
});
const timeFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: EVENT_TIME_ZONE, hour: 'numeric', minute: '2-digit', hour12: true,
});

export function eventTimestamp(iso) {
  if (typeof iso !== 'string' || !/T.*(?:Z|[+-]\d\d:\d\d)$/i.test(iso)) return null;
  const stamp = Date.parse(iso);
  return Number.isFinite(stamp) ? stamp : null;
}

export function formatEventDetails(iso) {
  const stamp = eventTimestamp(iso);
  if (stamp === null) return null;
  const parts = Object.fromEntries(dayFormat.formatToParts(stamp).map(({type, value}) => [type, value]));
  return {
    weekday: parts.weekday.toUpperCase(),
    day: parts.day,
    month: parts.month.toUpperCase(),
    year: parts.year,
    shortDate: `${parts.day} ${parts.month} ${parts.year}`,
    time: `${timeFormat.format(stamp).replace(/\bam\b/i, 'AM').replace(/\bpm\b/i, 'PM')} IST`,
  };
}

export function countdownState(iso, now = Date.now()) {
  return countdownFromTimestamp(eventTimestamp(iso), now);
}

export function countdownFromTimestamp(target, now = Date.now()) {
  if (target === null) return { status: 'pending', remaining: null };
  const realDiff = target - now;
  if (realDiff <= 0) return { status: 'started', remaining: null };
  const diff = Math.ceil(realDiff / 1000);
  const number = (n) => String(n).padStart(2, '0');
  return {
    status: 'running',
    remaining: {
      days: number(Math.floor(diff / 86400)),
      hours: number(Math.floor(diff / 3600) % 24),
      minutes: number(Math.floor(diff / 60) % 60),
      seconds: number(diff % 60),
    },
  };
}
