// Maps exercise names to react-body-highlighter muscle IDs
export const MUSCLE_MAP = {
  'BENCH PRESS':              { primary: ['chest'], secondary: ['triceps', 'front-deltoids'] },
  'INCLINE DB PRESS':         { primary: ['chest'], secondary: ['front-deltoids', 'triceps'] },
  'OVERHEAD PRESS':           { primary: ['front-deltoids'], secondary: ['triceps'] },
  'ASSISTED DIPS':            { primary: ['chest'], secondary: ['triceps'] },
  'SEATED LATERAL RAISES':    { primary: ['front-deltoids'], secondary: [] },
  'SEATED DB LATERAL RAISE':  { primary: ['front-deltoids'], secondary: [] },
  'TRICEP PUSHDOWN':          { primary: ['triceps'], secondary: [] },
  'OVERHEAD TRICEP EXT.':     { primary: ['triceps'], secondary: [] },
  'TRICEP KICKBACK':          { primary: ['triceps'], secondary: [] },
  'PEC DECK':                 { primary: ['chest'], secondary: [] },
  'PULL UPS':                 { primary: ['upper-back'], secondary: ['biceps'] },
  'LAT PULLDOWN':             { primary: ['upper-back'], secondary: ['biceps'] },
  'CABLE ROW':                { primary: ['upper-back'], secondary: ['biceps', 'trapezius'] },
  'REVERSE PEC DECK':         { primary: ['back-deltoids'], secondary: ['upper-back'] },
  'INCLINE BENCH DB CURL':    { primary: ['biceps'], secondary: [] },
  'CABLE HAMMER CURL':        { primary: ['biceps'], secondary: [] },
  'DB ONE ARM ROW':           { primary: ['upper-back'], secondary: ['biceps'] },
  'MACHINE ROW':              { primary: ['upper-back'], secondary: ['biceps'] },
  'DB CURL':                  { primary: ['biceps'], secondary: [] },
  'BACK SQUAT':               { primary: ['quadriceps'], secondary: ['gluteal', 'hamstring'] },
  'ROMANIAN DEADLIFT':        { primary: ['hamstring'], secondary: ['gluteal', 'upper-back'] },
  'LEG EXTENSION':            { primary: ['quadriceps'], secondary: [] },
  'LEG CURL':                 { primary: ['hamstring'], secondary: [] },
  'CALF RAISE':               { primary: ['calves'], secondary: [] },
  'BACK EXTENSIONS':          { primary: ['lower-back'], secondary: ['gluteal'] },
  'DEADLIFT':                 { primary: ['hamstring'], secondary: ['upper-back', 'gluteal'] },
  'HIP THRUST MACHINE':       { primary: ['gluteal'], secondary: ['hamstring'] },
  'DB BULGARIAN SPLIT SQUAT': { primary: ['quadriceps'], secondary: ['gluteal'] },
};

// Aggregates muscles hit across all logged sets for heatmap
export function buildMuscleVolume(rows) {
  const vol = {};
  rows.forEach(r => {
    const map = MUSCLE_MAP[r.exercise];
    if (!map) return;
    const v = r.vol || 0;
    map.primary.forEach(m => { vol[m] = (vol[m] || 0) + v; });
    map.secondary.forEach(m => { vol[m] = (vol[m] || 0) + v * 0.4; });
  });
  return vol;
}
