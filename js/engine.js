/**
 * engine.js — Workout Generation Engine
 *
 * Responsibilities:
 *   • Filter exercises by equipment + difficulty
 *   • Select a balanced set respecting goal-type ratios
 *   • Build the output workout object
 *   • Calculate time estimates (with BUG 3 fix: avgTimeByGoal)
 *   • Reroll a single exercise (returns success boolean — BUG 4 fix)
 *
 * Dependencies: EXERCISES (data.js — must be loaded first)
 * Exports: window.Engine
 */

const Engine = (() => {

  /* ── constants ────────────────────────────────────────── */
  const DIFF_RANK = Object.freeze({ beginner: 1, intermediate: 2, advanced: 3 });

  // How many exercises each goal targets  [min, max]
  const TARGET_COUNTS = Object.freeze({
    strength:    [5, 6],
    cardio:      [7, 9],
    maintenance: [6, 7]
  });

  // What fraction of the workout should be each exercise type
  const GOAL_RATIOS = Object.freeze({
    strength:    { strength: 0.70, cardio: 0.15, hybrid: 0.15 },
    cardio:      { cardio: 0.70,   strength: 0.15, hybrid: 0.15 },
    maintenance: { strength: 0.45, cardio: 0.40,   hybrid: 0.15 }
  });

  const TRANSITION_BUFFER_SEC = 10; // seconds between exercises

  /* ── helpers ──────────────────────────────────────────── */
  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ── filtering ────────────────────────────────────────── */

  /**
   * Returns every exercise whose equipment is a subset of `equipment`
   * AND whose difficulty rank ≤ the user's chosen difficulty.
   */
  function filterPool(difficulty, equipment) {
    const maxRank = DIFF_RANK[difficulty];
    return EXERCISES.filter(ex =>
      DIFF_RANK[ex.difficulty] <= maxRank &&
      ex.equipment.every(e => equipment.includes(e))
    );
  }

  /* ── time estimation ──────────────────────────────────── */

  /**
   * Per-exercise active + rest time.
   *
   * BUG 3 FIX: if the exercise has `avgTimeByGoal`, use the value
   * for the current goal instead of the flat `avgTimeSec`.
   *
   * @param {object} ex   – exercise snapshot in the workout
   * @param {string} goal – 'strength' | 'cardio' | 'maintenance'
   */
  function calcExerciseTime(ex, goal) {
    const activePerSet = (ex.avgTimeByGoal && ex.avgTimeByGoal[goal])
      ? ex.avgTimeByGoal[goal]
      : ex.avgTimeSec;
    return (activePerSet * ex.sets) + (ex.restSec * (ex.sets - 1));
  }

  /**
   * Total workout duration = Σ exerciseTime + transition buffer.
   */
  function calcTotalTime(exercises, goal) {
    const sum = exercises.reduce((acc, ex) => acc + calcExerciseTime(ex, goal), 0);
    return sum + (TRANSITION_BUFFER_SEC * exercises.length);
  }

  /**
   * Formats seconds → "X min" (rounded).
   */
  function formatTime(sec) {
    return Math.round(sec / 60) + ' min';
  }

  /* ── selection ────────────────────────────────────────── */

  /**
   * Muscle-balance scorer.
   * Exercises that introduce muscles not yet present in the selection
   * get a higher score. Ties are broken by randomised shuffle.
   */
  function muscleScore(ex, muscleUsed) {
    return ex.muscleGroups.reduce(
      (s, m) => s + 1 / (1 + (muscleUsed[m] || 0)),
      0
    );
  }

  /**
   * Core generation function.
   * Returns a full workout object or `null` if the filtered pool is empty.
   */
  function generate(goal, difficulty, equipment) {
    const pool = filterPool(difficulty, equipment);
    if (pool.length === 0) return null;

    const [minCount, maxCount] = TARGET_COUNTS[goal];
    const count = minCount + Math.floor(Math.random() * (maxCount - minCount + 1));
    const ratio = GOAL_RATIOS[goal];

    /* partition pool by type */
    const byType = { strength: [], cardio: [], hybrid: [] };
    pool.forEach(ex => {
      (byType[ex.type] || (byType[ex.type] = [])).push(ex);
    });

    /* how many of each type to aim for */
    const desired = {};
    let total = 0;
    for (const t of ['strength', 'cardio', 'hybrid']) {
      desired[t] = Math.round((ratio[t] || 0) * count);
      total += desired[t];
    }
    // fix rounding drift
    while (total < count) { desired[pickRandom(['strength', 'cardio', 'hybrid'])]++; total++; }
    while (total > count) {
      const available = Object.keys(desired).filter(k => desired[k] > 0);
      desired[pickRandom(available)]--;
      total--;
    }
    // clamp to actual pool size
    for (const t of ['strength', 'cardio', 'hybrid']) {
      desired[t] = Math.min(desired[t], byType[t].length);
    }

    /* greedy muscle-balanced selection */
    const selected = [];
    const usedIds  = new Set();
    const muscleUsed = {};

    function selectFrom(typeArr, need) {
      const candidates = shuffle(typeArr.filter(ex => !usedIds.has(ex.id)));
      // stable sort by muscle score (shuffle already randomises ties)
      candidates.sort((a, b) => muscleScore(b, muscleUsed) - muscleScore(a, muscleUsed));
      let added = 0;
      for (const ex of candidates) {
        if (added >= need) break;
        selected.push(ex);
        usedIds.add(ex.id);
        ex.muscleGroups.forEach(m => { muscleUsed[m] = (muscleUsed[m] || 0) + 1; });
        added++;
      }
    }

    selectFrom(byType.strength, desired.strength);
    selectFrom(byType.cardio,   desired.cardio);
    selectFrom(byType.hybrid,   desired.hybrid);

    // top-up if clamping left us short
    if (selected.length < minCount) {
      for (const ex of shuffle(pool.filter(ex => !usedIds.has(ex.id)))) {
        if (selected.length >= count) break;
        selected.push(ex);
        usedIds.add(ex.id);
      }
    }

    /* build exercise snapshots */
    const exercises = selected.map(ex => {
      const sets        = (ex.setsByGoal[goal] || ex.setsByGoal.maintenance)[difficulty] || 3;
      const repsOrTime  = ex.repsByGoal[goal] || ex.repsByGoal.maintenance || '—';
      return {
        id:            ex.id,
        name:          ex.name,
        sets,
        repsOrTime,
        avgTimeSec:    ex.avgTimeSec,
        avgTimeByGoal: ex.avgTimeByGoal || null,   // carry through for estimator
        restSec:       ex.restSec,
        muscleGroups:  ex.muscleGroups,
        type:          ex.type
      };
    });

    return {
      id:               Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      createdAt:        new Date().toISOString(),
      settings:         { goal, difficulty, equipment },
      exercises,
      estimatedTimeSec: calcTotalTime(exercises, goal)
    };
  }

  /* ── single-exercise reroll ───────────────────────────── */

  /**
   * Replaces workout.exercises[index] with a new exercise from the pool.
   * Returns `true` on success, `false` if no swap candidate exists
   * (BUG 4 FIX — caller can show feedback).
   *
   * Mutates the workout object in place and recalculates time.
   */
  function rerollOne(workout, index) {
    const { goal, difficulty, equipment } = workout.settings;
    const pool = filterPool(difficulty, equipment);

    // IDs already in the workout (excluding the slot we're replacing)
    const usedIds = new Set(
      workout.exercises.map((e, i) => i !== index ? e.id : null).filter(Boolean)
    );
    const candidates = pool.filter(ex => !usedIds.has(ex.id));
    if (candidates.length === 0) return false;   // BUG 4 FIX

    /* muscle balance: prefer exercises that fill gaps */
    const muscleUsed = {};
    workout.exercises.forEach((e, i) => {
      if (i !== index && e.muscleGroups) {
        e.muscleGroups.forEach(m => { muscleUsed[m] = (muscleUsed[m] || 0) + 1; });
      }
    });

    const scored = candidates.map(ex => ({
      ex,
      score: muscleScore(ex, muscleUsed)
    }));
    scored.sort((a, b) => b.score - a.score);

    // pick randomly from the top-3 scored for variety
    const top    = scored.slice(0, Math.min(3, scored.length));
    const chosen = pickRandom(top).ex;

    const sets       = (chosen.setsByGoal[goal] || chosen.setsByGoal.maintenance)[difficulty] || 3;
    const repsOrTime = chosen.repsByGoal[goal] || chosen.repsByGoal.maintenance || '—';

    workout.exercises[index] = {
      id:            chosen.id,
      name:          chosen.name,
      sets,
      repsOrTime,
      avgTimeSec:    chosen.avgTimeSec,
      avgTimeByGoal: chosen.avgTimeByGoal || null,
      restSec:       chosen.restSec,
      muscleGroups:  chosen.muscleGroups,
      type:          chosen.type
    };

    workout.estimatedTimeSec = calcTotalTime(workout.exercises, goal);
    return true;   // BUG 4 FIX
  }

  /* ── muscle coverage summary ──────────────────────────── */

  /**
   * Returns an array of { muscle, count } sorted by count desc.
   * Used by the UI to render the muscle-coverage bar.
   */
  function getMuscleMap(exercises) {
    const map = {};
    exercises.forEach(ex => {
      (ex.muscleGroups || []).forEach(m => {
        map[m] = (map[m] || 0) + 1;
      });
    });
    return Object.entries(map)
      .map(([muscle, count]) => ({ muscle, count }))
      .sort((a, b) => b.count - a.count);
  }

  /* ── public API ───────────────────────────────────────── */
  return {
    generate,
    rerollOne,
    calcTotalTime,
    formatTime,
    getMuscleMap
  };
})();
