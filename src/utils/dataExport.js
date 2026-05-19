export function buildAllRows(logs, workouts, week1Seed) {
  const rows = [];
  workouts.forEach(w => {
    for (let wk = 1; wk <= 8; wk++) {
      const entry = logs[`w${wk}:${w.id}`];
      if (!entry) continue;
      w.exercises.forEach(ex => {
        const sets = entry[ex.name];
        if (!sets || !Array.isArray(sets)) return;
        sets.forEach((s, si) => {
          if (s.w === undefined && s.r === undefined) return;
          rows.push({
            week: wk, workout: w.label, tag: w.tag, exercise: ex.name,
            setNum: si + 1, w: s.w, r: s.r, rpe: s.rpe,
            vol: (s.w || 0) * (s.r || 0),
          });
        });
      });
    }
  });

  // Fall back to seed data if no logs exist
  if (!rows.length && week1Seed) {
    Object.entries(week1Seed).forEach(([k, sets]) => {
      const [wid, exName] = k.split(':');
      const w = workouts.find(x => x.id === wid);
      if (!w) return;
      sets.forEach((s, si) => rows.push({
        week: 1, workout: w.label, tag: w.tag, exercise: exName,
        setNum: si + 1, w: s.w, r: s.r, rpe: s.rpe,
        vol: (s.w || 0) * (s.r || 0),
      }));
    });
  }
  return rows;
}

export function exportCSV(rows) {
  if (!rows.length) return;
  const csv = [
    'Week,Workout,Exercise,Set,Weight,Reps,RPE,Volume',
    ...rows.map(r => `${r.week},${r.workout},${r.exercise},${r.setNum},${r.w ?? ''},${r.r ?? ''},${r.rpe ?? ''},${r.vol}`),
  ].join('\n');
  downloadBlob(csv, 'text/csv', 'ej_workout_log.csv');
}

export function exportJSON(data) {
  downloadBlob(JSON.stringify(data, null, 2), 'application/json', 'ej_workout_data.json');
}

function downloadBlob(content, type, filename) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}
