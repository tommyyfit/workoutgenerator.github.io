/**
 * data.js — Exercise Database
 * 
 * Every exercise object follows the canonical data model:
 *   id, name, muscleGroups, primaryMuscle, type, difficulty,
 *   equipment, avgTimeSec, restSec, setsByGoal, repsByGoal
 *
 * avgTimeSec is the SINGLE-SET active-time used by the estimator.
 * For cardio-machine exercises we use avgTimeByGoal to allow goal-
 * dependent durations (a 10-min treadmill run in cardio mode vs
 * a 5-min warm-up jog in strength mode).
 */

const EXERCISES = [

  /* ─────────────────────────────────────────────
     STRENGTH — Bodyweight
     ───────────────────────────────────────────── */
  {
    id: 'bw_pushups',
    name: 'Push-Ups',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    primaryMuscle: 'chest',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '12–15', cardio: '40 sec' }
  },
  {
    id: 'bw_dips',
    name: 'Tricep Dips',
    muscleGroups: ['triceps', 'chest', 'shoulders'],
    primaryMuscle: 'triceps',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 55,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '12–15', cardio: '35 sec' }
  },
  {
    id: 'bw_squats',
    name: 'Bodyweight Squats',
    muscleGroups: ['quads', 'glutes', 'hamstrings'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–14', maintenance: '12–16', cardio: '45 sec' }
  },
  {
    id: 'bw_lunges',
    name: 'Reverse Lunges',
    muscleGroups: ['quads', 'glutes', 'hamstrings'],
    primaryMuscle: 'legs',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 55,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–10 each', maintenance: '10–12 each', cardio: '35 sec' }
  },
  {
    id: 'bw_plank',
    name: 'Plank Hold',
    muscleGroups: ['core', 'shoulders'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 45,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 3, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '30–45 sec', maintenance: '40–60 sec', cardio: '30 sec' }
  },
  {
    id: 'bw_glute_bridge',
    name: 'Glute Bridge',
    muscleGroups: ['glutes', 'hamstrings', 'core'],
    primaryMuscle: 'glutes',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 50,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–14', maintenance: '12–15', cardio: '40 sec' }
  },
  {
    id: 'bw_crunches',
    name: 'Crunches',
    muscleGroups: ['core'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 40,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '12–16', maintenance: '15–20', cardio: '35 sec' }
  },
  {
    id: 'bw_dead_bug',
    name: 'Dead Bug',
    muscleGroups: ['core', 'hip-flexors'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 40,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 3, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–12 each', maintenance: '12–14 each', cardio: '35 sec' }
  },
  {
    id: 'bw_diamond_pushups',
    name: 'Diamond Push-Ups',
    muscleGroups: ['triceps', 'chest'],
    primaryMuscle: 'triceps',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–14', cardio: '35 sec' }
  },
  {
    id: 'bw_leg_raises',
    name: 'Leg Raises',
    muscleGroups: ['core', 'hip-flexors'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 45,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–14', cardio: '35 sec' }
  },
  {
    id: 'bw_side_plank',
    name: 'Side Plank Hold',
    muscleGroups: ['core', 'shoulders'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 40,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 3, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '25–35 sec each', maintenance: '30–40 sec each', cardio: '30 sec each' }
  },
  {
    id: 'bw_pullups',
    name: 'Pull-Ups',
    muscleGroups: ['back', 'biceps', 'shoulders'],
    primaryMuscle: 'back',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['pull-up bar'],
    avgTimeSec: 30,
    restSec: 70,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '6–10', maintenance: '8–12', cardio: '30 sec' }
  },
  {
    id: 'bw_pistol_squats',
    name: 'Pistol Squats',
    muscleGroups: ['quads', 'glutes', 'core'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'advanced',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 75,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '4–8 each', maintenance: '6–10 each', cardio: '30 sec' }
  },

  /* ─────────────────────────────────────────────
     STRENGTH — Dumbbells
     ───────────────────────────────────────────── */
  {
    id: 'db_bench_press',
    name: 'Dumbbell Bench Press',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    primaryMuscle: 'chest',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['dumbbells'],
    avgTimeSec: 40,
    restSec: 65,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–14', cardio: '40 sec' }
  },
  {
    id: 'db_rows',
    name: 'Dumbbell Bent-Over Rows',
    muscleGroups: ['back', 'biceps'],
    primaryMuscle: 'back',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['dumbbells'],
    avgTimeSec: 40,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12 each', maintenance: '10–14 each', cardio: '40 sec' }
  },
  {
    id: 'db_ohp',
    name: 'Dumbbell Overhead Press',
    muscleGroups: ['shoulders', 'triceps'],
    primaryMuscle: 'shoulders',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['dumbbells'],
    avgTimeSec: 38,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–14', cardio: '38 sec' }
  },
  {
    id: 'db_bicep_curl',
    name: 'Dumbbell Bicep Curls',
    muscleGroups: ['biceps', 'forearms'],
    primaryMuscle: 'biceps',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['dumbbells'],
    avgTimeSec: 35,
    restSec: 50,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–15', cardio: '35 sec' }
  },
  {
    id: 'db_goblet_squat',
    name: 'Goblet Squat',
    muscleGroups: ['quads', 'glutes', 'core'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['dumbbells'],
    avgTimeSec: 42,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–15', cardio: '45 sec' }
  },
  {
    id: 'db_lunges',
    name: 'Dumbbell Walking Lunges',
    muscleGroups: ['quads', 'glutes', 'hamstrings'],
    primaryMuscle: 'legs',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['dumbbells'],
    avgTimeSec: 45,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '8–10 each', maintenance: '10–12 each', cardio: '40 sec' }
  },
  {
    id: 'db_farmer_carry',
    name: "Farmer's Carry",
    muscleGroups: ['core', 'forearms', 'shoulders', 'back'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['dumbbells'],
    avgTimeSec: 30,
    restSec: 45,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 3, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '30 sec', maintenance: '40 sec', cardio: '30 sec' }
  },

  /* ─────────────────────────────────────────────
     STRENGTH — Barbell
     ───────────────────────────────────────────── */
  {
    id: 'bb_squat',
    name: 'Barbell Back Squat',
    muscleGroups: ['quads', 'glutes', 'hamstrings', 'core'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['barbell'],
    avgTimeSec: 45,
    restSec: 90,
    setsByGoal: {
      strength:    { beginner: 4, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '5–8', maintenance: '8–12', cardio: '45 sec' }
  },
  {
    id: 'bb_deadlift',
    name: 'Barbell Deadlift',
    muscleGroups: ['back', 'glutes', 'hamstrings', 'core'],
    primaryMuscle: 'back',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['barbell'],
    avgTimeSec: 40,
    restSec: 90,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '4–6', maintenance: '6–8', cardio: '40 sec' }
  },
  {
    id: 'bb_bench',
    name: 'Barbell Bench Press',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    primaryMuscle: 'chest',
    type: 'strength',
    difficulty: 'intermediate',
    equipment: ['barbell'],
    avgTimeSec: 40,
    restSec: 80,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '5–8', maintenance: '8–12', cardio: '40 sec' }
  },

  /* ─────────────────────────────────────────────
     STRENGTH — Kettlebell
     ───────────────────────────────────────────── */
  {
    id: 'kb_swing',
    name: 'Kettlebell Swing',
    muscleGroups: ['glutes', 'hamstrings', 'back', 'core'],
    primaryMuscle: 'glutes',
    type: 'hybrid',
    difficulty: 'beginner',
    equipment: ['kettlebell'],
    avgTimeSec: 40,
    restSec: 55,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 2, intermediate: 2, advanced: 2 }
    },
    repsByGoal: { strength: '10–15', maintenance: '15–20', cardio: '40 sec' }
  },
  {
    id: 'kb_goblet',
    name: 'Kettlebell Goblet Squat',
    muscleGroups: ['quads', 'glutes', 'core'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['kettlebell'],
    avgTimeSec: 40,
    restSec: 55,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 5 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 4 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–14', maintenance: '12–16', cardio: '40 sec' }
  },
  {
    id: 'kb_turkish_getup',
    name: 'Turkish Get-Up',
    muscleGroups: ['core', 'shoulders', 'glutes', 'full-body'],
    primaryMuscle: 'core',
    type: 'strength',
    difficulty: 'advanced',
    equipment: ['kettlebell'],
    avgTimeSec: 50,
    restSec: 80,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 3, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '3–5 each', maintenance: '4–6 each', cardio: '45 sec' }
  },
  {
    id: 'kb_cleans',
    name: 'Kettlebell Cleans',
    muscleGroups: ['back', 'shoulders', 'core', 'glutes'],
    primaryMuscle: 'back',
    type: 'hybrid',
    difficulty: 'intermediate',
    equipment: ['kettlebell'],
    avgTimeSec: 40,
    restSec: 60,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 2, intermediate: 2, advanced: 2 }
    },
    repsByGoal: { strength: '8–12', maintenance: '10–14', cardio: '40 sec' }
  },

  /* ─────────────────────────────────────────────
     STRENGTH — Resistance Bands
     ───────────────────────────────────────────── */
  {
    id: 'rb_pull_apart',
    name: 'Band Pull-Aparts',
    muscleGroups: ['back', 'shoulders'],
    primaryMuscle: 'back',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['resistance bands'],
    avgTimeSec: 35,
    restSec: 45,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '12–16', maintenance: '14–18', cardio: '35 sec' }
  },
  {
    id: 'rb_bicep_curl',
    name: 'Resistance Band Bicep Curls',
    muscleGroups: ['biceps'],
    primaryMuscle: 'biceps',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['resistance bands'],
    avgTimeSec: 35,
    restSec: 45,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–14', maintenance: '12–16', cardio: '35 sec' }
  },
  {
    id: 'rb_squat',
    name: 'Banded Squat',
    muscleGroups: ['quads', 'glutes'],
    primaryMuscle: 'quads',
    type: 'strength',
    difficulty: 'beginner',
    equipment: ['resistance bands'],
    avgTimeSec: 40,
    restSec: 50,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 2, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '10–14', maintenance: '12–16', cardio: '40 sec' }
  },

  /* ─────────────────────────────────────────────
     CARDIO — Bodyweight
     ───────────────────────────────────────────── */
  {
    id: 'c_jumping_jacks',
    name: 'Jumping Jacks',
    muscleGroups: ['cardio', 'full-body'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 20,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '40 sec', maintenance: '40 sec', cardio: '45 sec' }
  },
  {
    id: 'c_high_knees',
    name: 'High Knees',
    muscleGroups: ['cardio', 'legs', 'core'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 20,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '35 sec', maintenance: '40 sec', cardio: '45 sec' }
  },
  {
    id: 'c_mountain_climbers',
    name: 'Mountain Climbers',
    muscleGroups: ['cardio', 'core', 'shoulders'],
    primaryMuscle: 'core',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 25,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '40 sec', maintenance: '40 sec', cardio: '45 sec' }
  },
  {
    id: 'c_star_jumps',
    name: 'Star Jumps',
    muscleGroups: ['cardio', 'full-body'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 20,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '35 sec', maintenance: '40 sec', cardio: '45 sec' }
  },
  {
    id: 'c_burpees',
    name: 'Burpees',
    muscleGroups: ['cardio', 'full-body', 'core'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'intermediate',
    equipment: ['bodyweight'],
    avgTimeSec: 45,
    restSec: 25,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '40 sec', maintenance: '45 sec', cardio: '50 sec' }
  },
  {
    id: 'c_jump_squats',
    name: 'Jump Squats',
    muscleGroups: ['cardio', 'quads', 'glutes'],
    primaryMuscle: 'legs',
    type: 'cardio',
    difficulty: 'intermediate',
    equipment: ['bodyweight'],
    avgTimeSec: 40,
    restSec: 30,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '40 sec', maintenance: '40 sec', cardio: '45 sec' }
  },
  {
    id: 'c_box_jumps',
    name: 'Box Jumps',
    muscleGroups: ['cardio', 'quads', 'glutes', 'calves'],
    primaryMuscle: 'legs',
    type: 'cardio',
    difficulty: 'advanced',
    equipment: ['bodyweight'],
    avgTimeSec: 35,
    restSec: 30,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 2, intermediate: 2, advanced: 2 },
      cardio:      { beginner: 2, intermediate: 3, advanced: 3 }
    },
    repsByGoal: { strength: '35 sec', maintenance: '40 sec', cardio: '45 sec' }
  },

  /* ─────────────────────────────────────────────
     CARDIO — Machines
     BUG 3 FIX: avgTimeByGoal overrides avgTimeSec per goal.
     Strength/maintenance use 300s (5 min warm-up); cardio uses
     600s (10 min session). The estimator checks for this key.
     ───────────────────────────────────────────── */
  {
    id: 'c_treadmill',
    name: 'Treadmill Run',
    muscleGroups: ['cardio', 'legs'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['cardio machines'],
    avgTimeSec: 600,
    avgTimeByGoal: { strength: 300, maintenance: 480, cardio: 600 },
    restSec: 0,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 1, intermediate: 1, advanced: 1 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '5 min', maintenance: '8 min', cardio: '10 min' }
  },
  {
    id: 'c_statbike',
    name: 'Stationary Bike',
    muscleGroups: ['cardio', 'quads', 'calves'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['cardio machines'],
    avgTimeSec: 480,
    avgTimeByGoal: { strength: 300, maintenance: 480, cardio: 600 },
    restSec: 0,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 1, intermediate: 1, advanced: 1 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '5 min', maintenance: '8 min', cardio: '10 min' }
  },
  {
    id: 'c_rowing',
    name: 'Rowing Machine',
    muscleGroups: ['cardio', 'back', 'core', 'legs'],
    primaryMuscle: 'cardio',
    type: 'cardio',
    difficulty: 'beginner',
    equipment: ['cardio machines'],
    avgTimeSec: 480,
    avgTimeByGoal: { strength: 300, maintenance: 480, cardio: 600 },
    restSec: 0,
    setsByGoal: {
      strength:    { beginner: 1, intermediate: 1, advanced: 1 },
      maintenance: { beginner: 1, intermediate: 1, advanced: 1 },
      cardio:      { beginner: 1, intermediate: 1, advanced: 1 }
    },
    repsByGoal: { strength: '5 min', maintenance: '8 min', cardio: '10 min' }
  },

  /* ─────────────────────────────────────────────
     HYBRID
     ───────────────────────────────────────────── */
  {
    id: 'h_db_thrusters',
    name: 'Dumbbell Thrusters',
    muscleGroups: ['quads', 'shoulders', 'triceps', 'core'],
    primaryMuscle: 'full-body',
    type: 'hybrid',
    difficulty: 'intermediate',
    equipment: ['dumbbells'],
    avgTimeSec: 45,
    restSec: 55,
    setsByGoal: {
      strength:    { beginner: 3, intermediate: 4, advanced: 4 },
      maintenance: { beginner: 3, intermediate: 3, advanced: 3 },
      cardio:      { beginner: 2, intermediate: 2, advanced: 2 }
    },
    repsByGoal: { strength: '8–10', maintenance: '10–14', cardio: '40 sec' }
  }
];
