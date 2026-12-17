import { createHmac } from 'node:crypto';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const fail = (res, code, error) => res.status(code).json({ error });
const validText = (value, min, max) => typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!['GET', 'POST'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST');
    return fail(res, 405, 'Method not allowed.');
  }
  const base = process.env.SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) return fail(res, 503, 'Guest submissions are not available yet.');

  const db = (route, options = {}) => fetch(`${base}/rest/v1/${route}`, {
    ...options,
    signal: AbortSignal.timeout(8000),
    headers: {
      apikey: key,
      ...(!key.startsWith('sb_secret_') ? { Authorization: `Bearer ${key}` } : {}),
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  try {
    if (req.method === 'GET') {
      const published = await db('sa_guest_wishes?select=id,name,message,created_at&approved=is.true&order=created_at.desc&limit=50');
      if (!published.ok) return fail(res, 503, 'Wishes are temporarily unavailable.');
      return res.status(200).json({ wishes: await published.json() });
    }
    if (req.headers['sec-fetch-site'] === 'cross-site' || !(req.headers['content-type'] || '').startsWith('application/json')) {
      return fail(res, 415, 'Send a JSON request from the invitation.');
    }
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? null);
    if (Buffer.byteLength(raw) > 4096) return fail(res, 413, 'The submission is too large.');
    let body;
    try { body = JSON.parse(raw); } catch { return fail(res, 400, 'Invalid submission.'); }
    if (!body || !UUID.test(body.id || '')) return fail(res, 400, 'Invalid submission.');
    if (body.kind === 'rsvp') {
      if (!validText(body.name, 1, 80) || !['yes', 'no'].includes(body.status)) {
        return fail(res, 400, 'Enter your name and choose Yes or No.');
      }
    } else if (body.kind === 'wish') {
      if (!validText(body.name, 0, 80) || !validText(body.message, 1, 500)) {
        return fail(res, 400, 'Enter a wish with 1 to 500 characters.');
      }
    } else {
      return fail(res, 400, 'Invalid submission.');
    }

    // Hash the Vercel-supplied address; no plain address is stored in Supabase.
    const source = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
    const digest = createHmac('sha256', key).update(String(source).split(',')[0].trim()).digest('hex');
    const budget = await db('rpc/sa_take_guest_write', {
      method: 'POST', body: JSON.stringify({ source_key: digest }),
    });
    if (!budget.ok) return fail(res, 503, 'Could not save yet. Please try again.');
    if (!(await budget.json())) {
      res.setHeader('Retry-After', '600');
      return fail(res, 429, 'Too many submissions. Please wait and try again.');
    }

    if (body.kind === 'rsvp') {
      const saved = await db('sa_guest_rsvps?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ id: body.id, name: body.name.trim(), status: body.status, updated_at: new Date().toISOString() }),
      });
      if (!saved.ok) return fail(res, 503, 'Your RSVP was not confirmed. Please try again.');
      return res.status(200).json({ saved: true, status: body.status });
    }

    const saved = await db('sa_guest_wishes?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ id: body.id, name: body.name.trim() || 'Guest', message: body.message.trim() }),
    });
    if (!saved.ok) return fail(res, 503, 'Your wish was not confirmed. Please try again.');
    return res.status(201).json({ saved: true });
  } catch {
    return fail(res, 503, 'The invitation could not confirm your request. Please try again.');
  }
}
