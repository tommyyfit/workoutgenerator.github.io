/**
 * storage.js — localStorage Wrapper
 *
 * Provides a typed, safe interface over localStorage.
 * All reads return null on failure (parse errors, quota errors, etc.).
 * All writes fail silently (graceful degradation when storage is blocked).
 *
 * Keys are namespaced under "wg_" to avoid collisions.
 */

const Storage = (() => {
  const KEYS = Object.freeze({
    SETTINGS:       'wg_settings',
    LAST_WORKOUT:   'wg_lastWorkout',
    SAVED_WORKOUTS: 'wg_savedWorkouts'
  });

  function get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (_) {
      return false;
    }
  }

  return { KEYS, get, set, remove };
})();
