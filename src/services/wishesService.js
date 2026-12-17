import { INVITATION_CONFIG } from '../config.js';

const RSVP_ID = 'sa_invitation_rsvp_id';
const RSVP_RECEIPT = 'sa_invitation_rsvp_receipt';
const LIKES_KEY = 'sa_invitation_wish_likes';
const { templateMode, screens } = INVITATION_CONFIG;
let demoReceipt = null;
let demoWishes = [];

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Optional device storage only. */ }
}

export function makeSubmissionId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const text = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [text.slice(0, 8), text.slice(8, 12), text.slice(12, 16), text.slice(16, 20), text.slice(20)].join('-');
}

async function guestRequest(body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12500);
  let response;
  try {
    response = await fetch('/api/guest', {
      signal: controller.signal,
      ...(body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || (body && result.saved !== true)) {
      throw new Error(result.error || 'Could not confirm. Please try again.');
    }
    return result;
  } catch (error) {
    if (error.name === 'AbortError' || error instanceof TypeError) {
      throw new Error('Connection interrupted. Please try again.');
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export const wishesService = {
  async list() {
    const { wishes } = templateMode
      ? { wishes: [...demoWishes, ...screens.wishes.defaultWishes] }
      : await guestRequest();
    if (!Array.isArray(wishes)) throw new Error('Could not load wishes.');
    const likes = load(LIKES_KEY, {});
    return wishes.map((wish) => ({
      ...wish, liked: likes[wish.id] === true,
    }));
  },
  async add({ id, name, message }) {
    if (templateMode) {
      if (!demoWishes.some((wish) => wish.id === id)) {
        demoWishes = [{ id, name: name || 'Guest', message }, ...demoWishes].slice(0, 20);
      }
      return;
    }
    await guestRequest({ kind: 'wish', id, name, message });
  },
  toggleLike(id, current) {
    const likes = load(LIKES_KEY, {});
    const liked = !current;
    save(LIKES_KEY, { ...likes, [id]: liked });
    return liked;
  },
};

let pageId;
export const rsvpService = {
  get() { return templateMode ? demoReceipt : load(RSVP_RECEIPT, null); },
  startAnother() {
    if (templateMode) { demoReceipt = null; return; }
    pageId = makeSubmissionId();
    save(RSVP_ID, pageId);
    save(RSVP_RECEIPT, null);
  },
  async set(status, name) {
    if (templateMode) { demoReceipt = { status, name }; return demoReceipt; }
    pageId = pageId || load(RSVP_ID, null) || makeSubmissionId();
    save(RSVP_ID, pageId);
    const result = await guestRequest({ kind: 'rsvp', id: pageId, name, status });
    if (result.status !== status) throw new Error('Your RSVP was not confirmed. Please try again.');
    const receipt = { status, name };
    save(RSVP_RECEIPT, receipt);
    return receipt;
  },
};
