/**
 * ui.js — Rendering & Event Layer
 *
 * Responsibilities:
 *   • Render workout cards with animated entrance + reroll flash
 *   • Render muscle-coverage bar
 *   • Render the saved-workouts drawer (event delegation bound ONCE — BUG 1 fix)
 *   • Save modal (name input)
 *   • Toast notifications
 *   • Saved-count badge on the header button (U11 fix)
 *
 * Dependencies: Engine, Exporter, Storage, App (state holder — boot.js)
 * All public methods are called by boot.js.  This module never writes to
 * localStorage directly — it delegates to App / Storage.
 */

const UI = (() => {

  /* ── element cache (populated once at boot) ─────────────── */
  let els = {};

  function cacheElements() {
    els = {
      workoutDisplay:   document.getElementById('workout-display'),
      btnGenerate:      document.getElementById('btn-generate'),
      btnRerollAll:     document.getElementById('btn-reroll'),
      btnSaved:         document.getElementById('btn-saved'),
      savedBadge:       document.getElementById('saved-badge'),
      savedOverlay:     document.getElementById('saved-overlay'),
      savedDrawer:      document.getElementById('saved-drawer'),
      savedList:        document.getElementById('saved-list'),
      btnCloseSaved:    document.getElementById('btn-close-saved'),
      modalOverlay:     document.getElementById('modal-overlay'),
      saveNameInput:    document.getElementById('save-name-input'),
      btnModalCancel:   document.getElementById('btn-modal-cancel'),
      btnModalSave:     document.getElementById('btn-modal-save'),
      toast:            document.getElementById('toast'),
      printFooter:      document.getElementById('print-footer')
    };
  }

  /* ── toast ────────────────────────────────────────────── */
  let toastTimer = null;

  function showToast(msg, type = '') {
    const el = els.toast;
    if (!el) return;
    el.textContent = msg;
    el.className   = 'toast toast--show' + (type ? ' toast--' + type : '');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, 2600);
  }

  /* ── saved-count badge ────────────────────────────────── */
  function updateSavedBadge(count) {
    if (!els.savedBadge) return;
    els.savedBadge.textContent = count > 0 ? String(count) : '';
    els.savedBadge.style.display = count > 0 ? 'inline-flex' : 'none';
  }

  /* ── muscle coverage bar ──────────────────────────────── */

  /**
   * Builds and returns the muscle-coverage HTML fragment.
   * Each muscle group gets a coloured pill whose width is proportional
   * to how often it appears in the workout.
   */
  function buildMuscleBar(exercises) {
    const map   = Engine.getMuscleMap(exercises);
    if (map.length === 0) return '';

    const max = map[0].count; // highest count → full width
    const pills = map.map(({ muscle, count }) => {
      const pct   = Math.round((count / max) * 100);
      const label = muscle.replace(/-/g, ' ');
      return `<div class="muscle-pill">
                <span class="muscle-pill__label">${label}</span>
                <div class="muscle-pill__track">
                  <div class="muscle-pill__fill tag--${muscle}" style="width:${pct}%"></div>
                </div>
              </div>`;
    }).join('');

    return `<div class="muscle-coverage">${pills}</div>`;
  }

  /* ── workout rendering ────────────────────────────────── */

  /**
   * Full workout render.  Replaces the contents of #workout-display.
   * Event listeners on the rendered buttons are bound via a SINGLE
   * delegated listener on #workout-display (set up in bindDelegation).
   */
  function renderWorkout(workout) {
    if (!workout) return;

    const goal  = workout.settings.goal;
    const diff  = workout.settings.difficulty;
    const goalCap = goal.charAt(0).toUpperCase() + goal.slice(1);
    const diffCap = diff.charAt(0).toUpperCase() + diff.slice(1);

    // stats breakdown
    const totalSec  = workout.estimatedTimeSec;
    const restSec   = workout.exercises.reduce((s, ex) => s + ex.restSec * (ex.sets - 1), 0);
    const activeSec = totalSec - restSec;

    els.workoutDisplay.innerHTML = `
      <section class="workout-section" aria-label="Generated workout">

        <!-- header row: title + badges -->
        <div class="workout-header">
          <div class="workout-header__left">
            <h2 class="workout-title">WORKOUT</h2>
            <span class="badge badge--${goal}">${goalCap}</span>
            <span class="badge badge--diff badge--diff-${diff}">${diffCap}</span>
          </div>
        </div>

        <!-- stats strip -->
        <div class="stats-strip">
          <div class="stats-strip__item">
            <svg class="stats-strip__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="stats-strip__val">${Engine.formatTime(totalSec)}</span>
            <span class="stats-strip__lbl">Total</span>
          </div>
          <div class="stats-strip__divider"></div>
          <div class="stats-strip__item">
            <svg class="stats-strip__icon stats-strip__icon--green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <span class="stats-strip__val">${Engine.formatTime(activeSec)}</span>
            <span class="stats-strip__lbl">Active</span>
          </div>
          <div class="stats-strip__divider"></div>
          <div class="stats-strip__item">
            <svg class="stats-strip__icon stats-strip__icon--blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            <span class="stats-strip__val">${workout.exercises.length}</span>
            <span class="stats-strip__lbl">Exercises</span>
          </div>
        </div>

        <!-- muscle coverage -->
        ${buildMuscleBar(workout.exercises)}

        <!-- exercise cards -->
        <div class="exercise-list" id="exercise-list"></div>

        <!-- action row -->
        <div class="workout-actions">
          <button class="btn btn--secondary" data-action="save">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            Save
          </button>
          <button class="btn btn--secondary" data-action="export-txt">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            Export TXT
          </button>
          <button class="btn btn--secondary" data-action="export-pdf">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6M9 18h3"/></svg>
            Export PDF
          </button>
        </div>
      </section>`;

    // render exercise cards into the list slot
    renderExerciseCards(workout);

    // show the "Reroll All" button
    els.btnRerollAll.style.display = 'inline-flex';
  }

  /* ── exercise cards ─────────────────────────────────── */

  function renderExerciseCards(workout) {
    const list = document.getElementById('exercise-list');
    if (!list) return;
    list.innerHTML = '';

    workout.exercises.forEach((ex, i) => {
      const tags = (ex.muscleGroups || [])
        .map(m => `<span class="tag tag--${m}">${m.replace(/-/g, ' ')}</span>`)
        .join('');

      const card = document.createElement('article');
      card.className = 'ex-card';
      card.dataset.index = String(i);
      card.style.animationDelay = (i * 0.055) + 's';

      // left accent colour by type
      card.dataset.type = ex.type;

      card.innerHTML = `
        <span class="ex-card__num">${i + 1}</span>
        <div class="ex-card__body">
          <div class="ex-card__name">${ex.name}</div>
          <div class="ex-card__detail">${ex.sets} × ${ex.repsOrTime}</div>
          <div class="ex-card__tags">${tags}</div>
        </div>
        <button class="ex-card__reroll" data-action="reroll-one" title="Swap this exercise">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 4 23 10 17 10"/>
            <polyline points="1 20 1 14 7 14"/>
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
          </svg>
        </button>`;

      list.appendChild(card);
    });
  }

  /* ── saved drawer ─────────────────────────────────────── */

  function openSavedDrawer() {
    els.savedOverlay.classList.add('saved-overlay--open');
    els.savedDrawer.classList.add('saved-drawer--open');
    renderSavedList();
  }

  function closeSavedDrawer() {
    els.savedOverlay.classList.remove('saved-overlay--open');
    els.savedDrawer.classList.remove('saved-drawer--open');
  }

  /**
   * Renders the saved workout list.
   * Does NOT bind any event listeners — delegation on #saved-list
   * is bound ONCE in bindDelegation() (BUG 1 fix).
   */
  function renderSavedList() {
    const list = els.savedList;
    if (!list) return;

    const workouts = App.state.savedWorkouts;
    if (workouts.length === 0) {
      list.innerHTML = `
        <div class="saved-empty">
          <svg class="saved-empty__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          <p>No saved workouts yet.<br><span>Generate one and hit Save!</span></p>
        </div>`;
      return;
    }

    list.innerHTML = workouts.map((w, i) => {
      const goalCap = w.settings.goal.charAt(0).toUpperCase() + w.settings.goal.slice(1);
      const date    = new Date(w.createdAt).toLocaleDateString();
      return `
        <div class="saved-item">
          <div class="saved-item__info">
            <div class="saved-item__name"></div>
            <div class="saved-item__meta">
              <span class="badge badge--${w.settings.goal} badge--sm">${goalCap}</span>
              ${w.settings.difficulty} · ${Engine.formatTime(w.estimatedTimeSec)} · ${date}
            </div>
          </div>
          <div class="saved-item__actions">
            <button class="saved-item__btn saved-item__btn--load" data-action="load" data-index="${i}" title="Load workout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </button>
            <button class="saved-item__btn saved-item__btn--del" data-action="delete" data-index="${i}" title="Delete workout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>`;
    }).join('');

    // Workout names are user input, including names restored from localStorage.
    // Assign text after creating the cards so the browser never parses them as HTML.
    list.querySelectorAll('.saved-item__name').forEach((element, index) => {
      element.textContent = workouts[index].name || 'Workout';
    });
  }

  /* ── save modal ───────────────────────────────────────── */

  function openSaveModal() {
    els.saveNameInput.value = '';
    els.modalOverlay.classList.add('modal-overlay--open');
    setTimeout(() => els.saveNameInput.focus(), 80);
  }

  function closeSaveModal() {
    els.modalOverlay.classList.remove('modal-overlay--open');
  }

  /* ── reroll-one card animation ────────────────────────── */

  /**
   * Briefly adds a "flash" class to the card at `index`
   * to give tactile feedback when it swaps (U9 fix).
   */
  function flashCard(index) {
    const card = document.querySelector(`.ex-card[data-index="${index}"]`);
    if (!card) return;
    card.classList.add('ex-card--flash');
    // one-shot: remove after animation completes
    card.addEventListener('animationend', () => card.classList.remove('ex-card--flash'), { once: true });
  }

  /* ── spin the reroll icon ─────────────────────────────── */

  function spinRerollIcon(index, on) {
    const card = document.querySelector(`.ex-card[data-index="${index}"]`);
    if (!card) return;
    const btn = card.querySelector('.ex-card__reroll');
    if (btn) btn.classList.toggle('ex-card__reroll--spinning', on);
  }

  /* ── event delegation (bind ONCE) ─────────────────────── */

  /**
   * All click handlers in the app are wired through two delegation
   * roots: #workout-display (workout actions + per-card rerolls)
   * and #saved-list (load / delete).
   *
   * This completely eliminates the stacking-listener bug (BUG 1).
   */
  function bindDelegation() {
    /* workout display delegation */
    els.workoutDisplay.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      switch (btn.dataset.action) {
        case 'save':        openSaveModal();                          break;
        case 'export-txt':  Exporter.exportTXT(App.state.lastWorkout); break;
        case 'export-pdf':  Exporter.exportPDF(App.state.lastWorkout); break;
        case 'reroll-one': {
          const card  = btn.closest('.ex-card');
          const index = parseInt(card.dataset.index, 10);
          spinRerollIcon(index, true);

          // micro delay so the spin renders before the synchronous reroll
          setTimeout(() => {
            const ok = Engine.rerollOne(App.state.lastWorkout, index);
            if (!ok) {
              showToast('No other exercises available to swap.');
              spinRerollIcon(index, false);
              return;
            }
            Storage.set(Storage.KEYS.LAST_WORKOUT, App.state.lastWorkout);
            // re-render cards + update stats
            renderWorkout(App.state.lastWorkout);
            // flash the new card after render
            requestAnimationFrame(() => flashCard(index));
          }, 120);
          break;
        }
      }
    });

    /* saved-list delegation (BUG 1 FIX — bound exactly once) */
    els.savedList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const idx    = parseInt(btn.dataset.index, 10);

      if (action === 'load') {
        // BUG 5 FIX: deep-clone so rerolls don't mutate the saved copy
        const clone = structuredClone(App.state.savedWorkouts[idx]);
        App.state.goal       = clone.settings.goal;
        App.state.difficulty = clone.settings.difficulty;
        App.state.equipment  = clone.settings.equipment;
        App.syncChipsToState();
        App.saveSettings();
        App.state.lastWorkout = clone;
        Storage.set(Storage.KEYS.LAST_WORKOUT, clone);
        renderWorkout(clone);
        closeSavedDrawer();
        showToast('Workout loaded', 'success');

      } else if (action === 'delete') {
        App.state.savedWorkouts.splice(idx, 1);
        Storage.set(Storage.KEYS.SAVED_WORKOUTS, App.state.savedWorkouts);
        updateSavedBadge(App.state.savedWorkouts.length);
        renderSavedList();
        showToast('Workout deleted');
      }
    });

    /* modal overlay close-on-backdrop */
    els.modalOverlay.addEventListener('click', (e) => {
      if (e.target === els.modalOverlay) closeSaveModal();
    });

    /* modal buttons */
    els.btnModalCancel.addEventListener('click', closeSaveModal);
    els.btnModalSave.addEventListener('click', commitSave);

    /* modal Enter key */
    els.saveNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') commitSave();
    });

    /* saved drawer open / close */
    els.btnSaved.addEventListener('click', openSavedDrawer);
    els.savedOverlay.addEventListener('click', closeSavedDrawer);
    els.btnCloseSaved.addEventListener('click', closeSavedDrawer);

    /* global Escape */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (els.modalOverlay.classList.contains('modal-overlay--open'))  closeSaveModal();
      else if (els.savedDrawer.classList.contains('saved-drawer--open')) closeSavedDrawer();
    });
  }

  /* ── save commit (used by modal) ──────────────────────── */
  function commitSave() {
    if (!App.state.lastWorkout) return;
    const raw  = els.saveNameInput.value.trim();
    const name = raw || ('Workout ' + (App.state.savedWorkouts.length + 1));
    App.state.savedWorkouts.push({ ...structuredClone(App.state.lastWorkout), name });
    Storage.set(Storage.KEYS.SAVED_WORKOUTS, App.state.savedWorkouts);
    updateSavedBadge(App.state.savedWorkouts.length);
    closeSaveModal();
    showToast('Workout saved!', 'success');
  }

  /* ── public API ───────────────────────────────────────── */
  return {
    init: cacheElements,
    bindDelegation,
    renderWorkout,
    renderSavedList,
    openSavedDrawer,
    closeSavedDrawer,
    openSaveModal,
    closeSaveModal,
    showToast,
    updateSavedBadge
  };
})();
