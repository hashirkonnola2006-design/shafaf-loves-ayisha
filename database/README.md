# Guest submissions

The existing frontend now calls the same-origin Vercel function at /api/guest. Do not deploy it expecting live submissions until storage is configured.

1. Use a dedicated, host-owned Supabase project. Run guest-submissions.sql once in its SQL Editor, or apply it as a migration.
2. In the corresponding Vercel project, configure server-only SUPABASE_URL and SUPABASE_SECRET_KEY. Legacy SUPABASE_SERVICE_ROLE_KEY is also accepted. Do not prefix with VITE_, put credentials in Git, or send them through chat.
3. Connect Preview to a separate test database if needed. Redeploy once settings are in place, test on two independent browser sessions, and check that the response appears in the dashboard. Never submit invented guest details into the live database without the hosts' permission.
4. The hosts view private RSVP rows in the Supabase Table Editor (sa_guest_rsvps). Each browser can update its most recent answer or explicitly submit for another guest. A different browser is not treated as the same invitee, so this does not de-duplicate cross-device responses. Do not publicly share these rows.
5. Wishes are private until an authorized host sets approved to true in sa_guest_wishes. Only approved names/messages are publicly returned. Hearts are a browser preference, not a published count. The form tells guests their approved name and wish may be visible.
6. Limit repeated submissions to 20 per network source per ten-minute bucket. Only a keyed digest is stored, with opportunistic cleanup of old rows. For a high-traffic public link, protect the endpoint by invite code or platform rate limits. Plan a retention date for guest records; do not treat the invitation as an indefinite guest directory.

The UI never says a response was received until the server confirms the write. If the backend is unavailable, it keeps the input for a retry and displays a clear error. The old browser-only guest responses cannot be recovered centrally.
