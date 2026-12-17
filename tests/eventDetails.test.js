import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countdownState, eventTimestamp, formatEventDetails } from '../src/utils/eventDetails.js';

const iso = '2027-01-17T11:00:00+05:30';
test('renders the ceremony date and time in IST, not the guest time zone', () => {
  process.env.TZ = 'America/Los_Angeles';
  const event = formatEventDetails(iso);
  assert.equal(event.day, '17');
  assert.equal(event.weekday, 'SUN');
  assert.match(event.time, /^11:00\s+AM IST$/);
});
test('unconfirmed or timezone-less dates do not show a fake countdown', () => {
  assert.equal(formatEventDetails(null), null);
  assert.equal(eventTimestamp('2027-01-17T11:00:00'), null);
  assert.deepEqual(countdownState(null), { status: 'pending', remaining: null });
});
test('countdown stops at the real time and does not reset', () => {
  const stop = eventTimestamp(iso);
  assert.equal(countdownState(iso, stop - 500).remaining.seconds, '01');
  assert.equal(countdownState(iso, stop).status, 'started');
  assert.equal(countdownState(iso, stop + 86400000).remaining, null);
});
