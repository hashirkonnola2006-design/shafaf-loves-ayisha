import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import handler from '../api/guest.js';

const uuid = 'ba1454ef-3596-499b-af9b-032ec24070ba';
const originalFetch = globalThis.fetch;
const oldUrl = process.env.SUPABASE_URL;
const oldKey = process.env.SUPABASE_SECRET_KEY;
const oldLegacy = process.env.SUPABASE_SERVICE_ROLE_KEY;
let calls;
let responses;
before(() => {
  process.env.SUPABASE_URL = 'https://example.supabase.co';
  process.env.SUPABASE_SECRET_KEY = 'sb_secret_mock';
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    assert.ok(responses.length, 'Unexpected upstream call');
    return responses.shift();
  };
});
beforeEach(() => { calls = []; responses = []; });
after(() => {
  globalThis.fetch = originalFetch;
  for (const [name, value] of Object.entries({
    SUPABASE_URL: oldUrl, SUPABASE_SECRET_KEY: oldKey, SUPABASE_SERVICE_ROLE_KEY: oldLegacy,
  })) { if (value === undefined) delete process.env[name]; else process.env[name] = value; }
});

function response(data, status = 200) {
  return new Response(data == null ? null : JSON.stringify(data), { status });
}

async function invoke(method = 'POST', body, headers = {}) {
  const result = { headers: {} };
  const res = {
    setHeader(name, value) { result.headers[name] = value; },
    status(code) { result.code = code; return this; },
    json(value) { result.value = value; },
  };
  await handler({
    method, body,
    headers: { 'content-type': 'application/json', 'x-vercel-forwarded-for': '203.0.113.4', ...headers },
  }, res);
  return result;
}

test('returns only approved public wishes through a restricted projection', async () => {
  responses.push(response([{ id: uuid, name: 'Public Name', message: 'Best wishes', created_at: '2026-01-01' }]));
  const result = await invoke('GET');
  assert.equal(result.code, 200);
  assert.equal(result.headers['Cache-Control'], 'no-store');
  assert.equal(result.value.wishes[0].message, 'Best wishes');
  assert.match(calls[0].url, /sa_guest_wishes\?select=id,name,message,created_at&approved=is.true/);
  assert.ok(!('Authorization' in calls[0].options.headers));
});

test('validates RSVP before writing anything', async () => {
  for (const body of [{id: uuid, kind:'rsvp', name:' ', status:'yes'}, {id:uuid,kind:'rsvp',name:'Guest',status:'maybe'}]) {
    assert.equal((await invoke('POST', body)).code, 400);
  }
  assert.equal(calls.length, 0);
});

test('private RSVP uses one ID for updates and only reports acknowledged writes', async () => {
  responses.push(response(true), response(null, 201));
  const result = await invoke('POST', { id: uuid, kind:'rsvp', name:' QA Guest ',status:'no' });
  assert.deepEqual(result.value, { saved:true, status:'no' });
  assert.match(calls[0].url, /rpc\/sa_take_guest_write$/);
  const budget = JSON.parse(calls[0].options.body);
  assert.match(budget.source_key, /^[0-9a-f]{64}$/);
  assert.ok(!calls[0].options.body.includes('203.0.113.4'));
  assert.match(calls[1].url, /sa_guest_rsvps\?on_conflict=id/);
  assert.equal(calls[1].options.headers.Prefer,'resolution=merge-duplicates,return=minimal');
  assert.equal(JSON.parse(calls[1].options.body).name, 'QA Guest');
});

test('wish retries cannot duplicate or self-approve a wish', async () => {
  responses.push(response(true), response(null, 201));
  const result = await invoke('POST', { id: uuid, kind:'wish', name:'', message:' Best wishes ',approved:true });
  assert.equal(result.code, 201);
  const stored = JSON.parse(calls[1].options.body);
  assert.deepEqual(stored, { id:uuid, name:'Guest',message:'Best wishes' });
  assert.match(calls[1].options.headers.Prefer,/ignore-duplicates/);
});

test('storage failure never returns success', async () => {
  responses.push(response(true), response({ details:'database-private-detail' }, 502));
  const result = await invoke('POST', { id:uuid,kind:'rsvp',name:'QA Guest',status:'yes' });
  assert.equal(result.code, 503);
  assert.ok(!JSON.stringify(result).includes('database-private-detail'));
  assert.notEqual(result.value.saved, true);
});

test('rate and cross-site limits stop writes', async () => {
  responses.push(response(false));
  const body = { id:uuid,kind:'wish',name:'',message:'Hello' };
  assert.equal((await invoke('POST',body)).code, 429);
  assert.equal(calls.length, 1);
  assert.equal((await invoke('POST',body,{'sec-fetch-site':'cross-site'})).code, 415);
  assert.equal(calls.length, 1);
});

test('missing storage configuration reports unavailable', async () => {
  const url = process.env.SUPABASE_URL;
  delete process.env.SUPABASE_URL;
  try {
    const result = await invoke('GET');
    assert.equal(result.code, 503);
    assert.equal(calls.length, 0);
  } finally {
    process.env.SUPABASE_URL = url;
  }
});
