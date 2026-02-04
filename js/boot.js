/**
 * boot.js — Application Bootstrap
 *
 * This is the ONLY file that runs top-level imperative code.
 * It creates the `App` singleton (state + chip-sync helpers) that
 * ui.js references, then boots everything in order.
 *
 * Load order (enforced by <script> tags in index.html):
 *   1. data.js      → EXERCISES[]
 *   2. storage.js   → Storage
 *   3. engine.js    → Engine
 *   4. export.js    → Exporter
 *   5. ui.js        → UI
 *   6. boot.js      → App  ← you are here
 */

const App = (() => {

  /* ── state ──────────────────────────────────────────── */
  const state = {
    goal:           'strength',
    difficulty:     'beginner',
    equipment:      ['bodyweight'],
    lastWorkout:    null,
    savedWorkouts:  []
  };

  /* ── persist / restore settings ─────────────────────── */
  function loadSettings() {
    const s = Storage.get(Storage.KEYS.SETTINGS);
    if (s && s.goal && s.difficulty && Array.isArray(s.equipment)) {
      state.goal       = s.goal;
      state.difficulty = s.difficulty;
      state.equipment  = s.equipment;
    }
  }

  function saveSettings() {
    Storage.set(Storage.KEYS.SETTINGS, {
      goal:       state.goal,
      difficulty: state.difficulty,
      equipment:  state.equipment
    });
  }

  /* ── chip sync ──────────────────────────────────────── */

  /**
   * Reads state → pushes active classes onto the DOM chips.
   */
  function syncChipsToState() {
    document.querySelectorAll('#chips-goal .chip').forEach(c => {
      c.classList.toggle('chip--active', c.dataset.value === state.goal);
    });
    document.querySelectorAll('#chips-difficulty .chip').forEach(c => {
      c.classList.toggle('chip--active', c.dataset.value === state.difficulty);
    });
    document.querySelectorAll('#chips-equipment .chip').forEach(c => {
      c.classList.toggle('chip--active', state.equipment.includes(c.dataset.value));
    });
  }

  /**
   * Binds click handlers on all chip groups.
   * Goal + Difficulty = single-select.
   * Equipment         = multi-select (minimum 1).
   */
  function initChips() {
    // ── single-select groups ──
    ['chips-goal', 'chips-difficulty'].forEach(containerId => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        // deactivate siblings
        container.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
        chip.classList.add('chip--active');
        // update state
        if (containerId === 'chips-goal')       state.goal       = chip.dataset.value;
        if (containerId === 'chips-difficulty') state.difficulty = chip.dataset.value;
        saveSettings();
      });
    });

    // ── multi-select: equipment ──
    const eqContainer = document.getElementById('chips-equipment');
    if (eqContainer) {
      eqContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        const val  = chip.dataset.value;
        const idx  = state.equipment.indexOf(val);

        if (idx > -1) {
          // trying to deselect
          if (state.equipment.length === 1) {
            UI.showToast('Keep at least one equipment type selected');
            return;
          }
          state.equipment.splice(idx, 1);
          chip.classList.remove('chip--active');
        } else {
          state.equipment.push(val);
          chip.classList.add('chip--active');
        }
        saveSettings();
      });
    }
  }

  /* ── generate / reroll handlers ─────────────────────── */
  function bindGenerateButtons() {
    document.getElementById('btn-generate').addEventListener('click', () => {
      const workout = Engine.generate(state.goal, state.difficulty, state.equipment);
      if (!workout) {
        UI.showToast('No exercises match — try adding more equipment.');
        return;
      }
      state.lastWorkout = workout;
      Storage.set(Storage.KEYS.LAST_WORKOUT, workout);
      UI.renderWorkout(workout);
    });

    document.getElementById('btn-reroll').addEventListener('click', () => {
      const workout = Engine.generate(state.goal, state.difficulty, state.equipment);
      if (!workout) {
        UI.showToast('No exercises available.');
        return;
      }
      state.lastWorkout = workout;
      Storage.set(Storage.KEYS.LAST_WORKOUT, workout);
      UI.renderWorkout(workout);
    });
  }

  /* ── boot sequence ──────────────────────────────────── */
  function boot() {
    // 1. hydrate state from localStorage
    loadSettings();
    state.lastWorkout   = Storage.get(Storage.KEYS.LAST_WORKOUT);
    state.savedWorkouts = Storage.get(Storage.KEYS.SAVED_WORKOUTS) || [];

    // 2. init UI layer (cache DOM refs, bind delegation)
    UI.init();
    UI.bindDelegation();
    UI.updateSavedBadge(state.savedWorkouts.length);

    // 3. sync chips to loaded state
    syncChipsToState();
    initChips();

    // 4. wire generate / reroll buttons
    bindGenerateButtons();

    // 5. restore last workout if one exists
    if (state.lastWorkout) {
      UI.renderWorkout(state.lastWorkout);
    }
  }

  /* ── kick off ─────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', boot);

  /* ── public surface (used by ui.js) ─────────────────── */
  return {
    state,
    saveSettings,
    syncChipsToState
  };
})();
