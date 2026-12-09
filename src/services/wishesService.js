import { INVITATION_CONFIG } from '../config';

const STORAGE_KEY = 'sa_wedding_wishes_v1';
const RSVP_STORAGE_KEY = 'sa_wedding_rsvp_v1';

/**
 * Clean persistence layer for Guest Wishes.
 * Uses localStorage by default; swap implementation here for Firebase / Supabase.
 */
export const wishesService = {
  async list() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors and fall back to defaults
    }
    return INVITATION_CONFIG.screens.wishes.defaultWishes;
  },

  async add({ name, message }) {
    const existing = await this.list();
    const newWish = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name?.trim() || 'Guest',
      message: message.trim(),
      liked: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [newWish, ...existing];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    return updated;
  },

  async toggleLike(id) {
    const existing = await this.list();
    const updated = existing.map((w) =>
      w.id === id ? { ...w, liked: !w.liked } : w
    );
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    return updated;
  },
};

export const rsvpService = {
  get() {
    try {
      return localStorage.getItem(RSVP_STORAGE_KEY);
    } catch {
      return null;
    }
  },
  set(status) {
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, status);
    } catch {
      // Ignore storage errors
    }
    return status;
  },
};
