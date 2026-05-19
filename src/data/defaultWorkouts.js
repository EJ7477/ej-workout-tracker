export const DEFAULT_WORKOUTS = [
  {
    id: 'pushA', label: 'Push A', tag: 'push', days: 'Chest / Shoulders / Triceps',
    exercises: [
      { name: 'BENCH PRESS', sets: 3, reps: '8', cue: 'Drive feet into floor, arch back, bar to lower chest' },
      { name: 'INCLINE DB PRESS', sets: 3, reps: '10', cue: '~30° incline, control descent, mind-muscle upper pecs' },
      { name: 'OVERHEAD PRESS', sets: 3, reps: '10', cue: 'Squeeze glutes, press straight up' },
      { name: 'ASSISTED DIPS', sets: 3, reps: '10', cue: 'Tuck elbows 45°, lean torso forward 15°' },
      { name: 'SEATED LATERAL RAISES', sets: 3, reps: '12', cue: "Raise 'out' not 'up', lead with elbows" },
      { name: 'TRICEP PUSHDOWN', sets: 3, reps: '12', cue: 'Keep elbows pinned, squeeze at bottom' },
    ],
  },
  {
    id: 'pullA', label: 'Pull A', tag: 'pull', days: 'Back / Biceps',
    exercises: [
      { name: 'PULL UPS', sets: 3, reps: 'AMRAP', cue: 'Full hang at bottom, chin over bar, no kipping' },
      { name: 'LAT PULLDOWN', sets: 3, reps: '10', cue: 'Pull elbows down and in, 1.5x shoulder width grip' },
      { name: 'CABLE ROW', sets: 3, reps: '10', cue: 'Drive elbows back, squeeze shoulder blades' },
      { name: 'REVERSE PEC DECK', sets: 3, reps: '15', cue: 'Sweep arms out and back, mind-muscle rear delts' },
      { name: 'INCLINE BENCH DB CURL', sets: 3, reps: '12', cue: 'Full stretch at bottom, supinate at top, slow eccentric' },
      { name: 'CABLE HAMMER CURL', sets: 3, reps: '12', cue: 'Neutral grip, prevent upper arm from moving' },
    ],
  },
  {
    id: 'legsA', label: 'Legs A', tag: 'legs', days: 'Squat Focus',
    exercises: [
      { name: 'BACK SQUAT', sets: 3, reps: '8', cue: 'Sit back and down, 15° toe flare, drive knees out' },
      { name: 'ROMANIAN DEADLIFT', sets: 3, reps: '10', cue: 'Neutral lower back, set hips back, feel the stretch' },
      { name: 'LEG EXTENSION', sets: 3, reps: '12', cue: 'Squeeze quads at top, control eccentric' },
      { name: 'LEG CURL', sets: 3, reps: '12', cue: 'Squeeze hamstrings, controlled eccentric' },
      { name: 'CALF RAISE', sets: 3, reps: '12', cue: 'Full ROM — all the way up and down, no bouncing' },
      { name: 'BACK EXTENSIONS', sets: 3, reps: '15', cue: "Control the movement, don't hyperextend at top" },
    ],
  },
  {
    id: 'pushB', label: 'Push B', tag: 'push', days: 'Chest / Shoulders / Triceps',
    exercises: [
      { name: 'BENCH PRESS', sets: 3, reps: '8', cue: 'Drive feet into floor, arch back, bar to lower chest' },
      { name: 'INCLINE DB PRESS', sets: 3, reps: '10', cue: 'Control descent, squeeze upper pecs at top' },
      { name: 'PEC DECK', sets: 3, reps: '12', cue: 'Nice stretch at bottom, full squeeze at top' },
      { name: 'SEATED DB LATERAL RAISE', sets: 3, reps: '15', cue: 'Lean slightly away, arm straight out to side' },
      { name: 'OVERHEAD TRICEP EXT.', sets: 3, reps: '12', cue: 'Keep elbows tucked, full stretch overhead' },
      { name: 'TRICEP KICKBACK', sets: 3, reps: '15', cue: 'Upper arm parallel to floor, squeeze at end' },
    ],
  },
  {
    id: 'pullB', label: 'Pull B', tag: 'pull', days: 'Back / Biceps',
    exercises: [
      { name: 'PULL UPS', sets: 3, reps: 'AMRAP', cue: 'Supinated grip, pull elbows down and back' },
      { name: 'LAT PULLDOWN', sets: 3, reps: '10', cue: 'Wide grip, chest tall, controlled eccentric' },
      { name: 'DB ONE ARM ROW', sets: 3, reps: '12', cue: 'Brace on bench, pull elbow to hip, full ROM' },
      { name: 'MACHINE ROW', sets: 3, reps: '12', cue: 'Supinate at top, no swinging, strict form' },
      { name: 'DB CURL', sets: 3, reps: '12', cue: 'Wide grip, elbows forward at top, peak contraction' },
      { name: 'CABLE HAMMER CURL', sets: 2, reps: '15', cue: 'Neutral grip, full ROM, no momentum' },
    ],
  },
  {
    id: 'legsB', label: 'Legs B', tag: 'legs', days: 'Hinge / Glute Focus',
    exercises: [
      { name: 'DEADLIFT', sets: 3, reps: '12', cue: 'Brace lats, chest tall, hips high, pull slack out' },
      { name: 'HIP THRUST MACHINE', sets: 3, reps: '12', cue: 'Tuck chin and ribs, only hips move, squeeze at top' },
      { name: 'DB BULGARIAN SPLIT SQUAT', sets: 3, reps: '10', cue: '10 reps each leg, torso slightly forward, control descent' },
      { name: 'LEG EXTENSION', sets: 3, reps: '15', cue: 'Squeeze quads, slow and controlled' },
      { name: 'LEG CURL', sets: 3, reps: '12', cue: 'Squeeze hamstrings, controlled eccentric' },
      { name: 'CALF RAISE', sets: 2, reps: '12', cue: 'Full ROM every rep, press all the way to toes' },
    ],
  },
];
