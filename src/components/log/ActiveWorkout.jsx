import { useState, useEffect } from 'react';
import ExerciseCard from './ExerciseCard';
import { TagBadge, Btn } from '../shared';
import { calcSuggestedNext } from '../../utils/progressionEngine';
import { DEFAULT_PROG } from '../../data/defaultProgression';
import { WEEK1_SEED } from '../../data/week1Seed';

function getPrevSetsFor(wid, exName, week, logs, trackGlobal) {
  if (trackGlobal) {
    // Include same-week OTHER workouts (e.g. Push A on Monday when logging Push B on Thursday)
    let bestWeek = -1, bestTs = 0, bestSets = null;
    Object.entries(logs).forEach(([key, entry]) => {
      if (!entry || !entry[exName]) return;
      const m = key.match(/^w(\d+):(.+)$/);
      if (!m) return;
      const pw = parseInt(m[1]);
      const kwid = m[2];
      // Skip the current session itself
      if (pw === week && kwid === wid) return;
      // Only consider this week or earlier
      if (pw > week) return;
      const ts = entry._completed || 0;
      if (pw > bestWeek || (pw === bestWeek && ts > bestTs)) {
        bestWeek = pw; bestTs = ts; bestSets = entry[exName];
      }
    });
    return bestSets;
  }
  if (week === 1) return WEEK1_SEED[`${wid}:${exName}`] || null;
  for (let pw = week - 1; pw >= 1; pw--) {
    const entry = logs[`w${pw}:${wid}`];
    if (entry && entry[exName]) return entry[exName];
  }
  return null;
}

function getPrevNotesFor(wid, exName, week, logs, trackGlobal) {
  if (trackGlobal) {
    let bestWeek = -1, bestTs = 0, bestNote = null;
    Object.entries(logs).forEach(([key, entry]) => {
      if (!entry?._notes?.[exName]) return;
      const m = key.match(/^w(\d+):(.+)$/);
      if (!m) return;
      const pw = parseInt(m[1]);
      const kwid = m[2];
      if (pw === week && kwid === wid) return;
      if (pw > week) return;
      const ts = entry._completed || 0;
      if (pw > bestWeek || (pw === bestWeek && ts > bestTs)) {
        bestWeek = pw; bestTs = ts; bestNote = entry._notes[exName];
      }
    });
    return bestNote;
  }
  if (week === 1) return null;
  for (let pw = week - 1; pw >= 1; pw--) {
    const entry = logs[`w${pw}:${wid}`];
    if (entry?._notes?.[exName]) return entry._notes[exName];
  }
  return null;
}

function calcSuggestedReps(exName, prevSets, progRules) {
  const prog = progRules || DEFAULT_PROG;
  const rule = prog[exName] || prog['default'];
  if (!prevSets || !prevSets.length) return null;
  if (rule.mode === 'weight') return rule.repTarget || prevSets[0]?.r || null;
  const maxR = Math.max(...prevSets.map(s => s.r || 0));
  return maxR >= (rule.repCeiling || 15) ? null : maxR + 1;
}

function parseNextLoad(raw) {
  if (raw === undefined || raw === null) return null;
  if (typeof raw === 'number') return { w: raw, r: null, note: null };
  return raw;
}

function getBestNextLoadFor(wid, exName, week, nextLoads, logs, trackGlobal) {
  if (!trackGlobal) {
    // Non-global: look at same workout, previous week only
    const prevNlKey = week > 1 ? `w${week - 1}:${wid}:${exName}` : null;
    return prevNlKey ? parseNextLoad(nextLoads[prevNlKey]) : null;
  }
  // Global: search all workouts, prefer most recently completed within same week, then previous weeks
  let bestWeek = -1, bestTs = 0, bestNl = null;
  Object.entries(nextLoads).forEach(([key, val]) => {
    const m = key.match(/^w(\d+):([^:]+):(.+)$/);
    if (!m) return;
    const pw = parseInt(m[1]);
    const kwid = m[2];
    const kex = m[3];
    if (kex !== exName) return;
    if (pw === week && kwid === wid) return; // skip current session's own key
    if (pw > week) return;
    const logEntry = logs[`w${pw}:${kwid}`];
    const ts = logEntry?._completed || 0;
    if (pw > bestWeek || (pw === bestWeek && ts > bestTs)) {
      bestWeek = pw; bestTs = ts; bestNl = parseNextLoad(val);
    }
  });
  return bestNl;
}

function buildInitialLogData(workout, week, logs, nextLoads, progRules) {
  const key = `w${week}:${workout.id}`;
  const existing = logs[key];
  if (existing) return JSON.parse(JSON.stringify(existing));

  const seeded = {};
  workout.exercises.forEach(ex => {
    const prev = getPrevSetsFor(workout.id, ex.name, week, logs, ex.trackGlobal);
    const suggested = calcSuggestedNext(ex.name, prev, progRules);

    // Find best next-load target — for global exercises, also check same-week other workouts
    const nl = getBestNextLoadFor(workout.id, ex.name, week, nextLoads, logs, ex.trackGlobal);
    const weight = nl?.w ?? suggested;
    const reps = nl?.r ?? (prev ? prev[0]?.r : (isNaN(parseInt(ex.reps)) ? null : parseInt(ex.reps)));

    if (weight || reps) {
      seeded[ex.name] = Array.from({ length: ex.sets }, () => {
        const set = {};
        if (weight) set.w = weight;
        if (reps) set.r = reps;
        return set;
      });
    }
  });
  return seeded;
}

export default function ActiveWorkout({ workout, week, logs, setLogs, nextLoads, setNextLoads, progRules, themes, activeThemeId, onBack }) {
  const key = `w${week}:${workout.id}`;

  const [logData, setLogData] = useState(() =>
    buildInitialLogData(workout, week, logs, nextLoads, progRules)
  );
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setLogData(buildInitialLogData(workout, week, logs, nextLoads, progRules));
    setCompleted(false);
  }, [key]);

  function getPrevSets(exName, trackGlobal) {
    return getPrevSetsFor(workout.id, exName, week, logs, trackGlobal);
  }

  function getPrevNotes(exName, trackGlobal) {
    return getPrevNotesFor(workout.id, exName, week, logs, trackGlobal);
  }

  function handleSetUpdate(exName, si, field, val) {
    const updated = { ...logData };
    if (!updated[exName]) updated[exName] = [];
    if (!updated[exName][si]) updated[exName][si] = {};
    if (val === undefined || val === null || val === '') delete updated[exName][si][field];
    else updated[exName][si][field] = val;
    setLogData(updated);
    setLogs(prev => ({ ...prev, [key]: updated }));
  }

  function handleNotes(exName, text) {
    const updated = { ...logData };
    if (!updated._notes) updated._notes = {};
    if (text) updated._notes[exName] = text;
    else delete updated._notes[exName];
    setLogData(updated);
    setLogs(prev => ({ ...prev, [key]: updated }));
  }

  function handleFillDown(exName, fromIdx, total) {
    const src = (logData[exName] || [])[fromIdx] || {};
    const updated = { ...logData };
    if (!updated[exName]) updated[exName] = [];
    for (let s = fromIdx + 1; s < total; s++) updated[exName][s] = { ...src };
    setLogData(updated);
    setLogs(prev => ({ ...prev, [key]: updated }));
  }

  function handleNextLoadChange(exName, val) {
    const nlKey = `${key}:${exName}`;
    setNextLoads(prev => ({ ...prev, [nlKey]: val }));
  }

  function handleSkipExercise(exName, skip) {
    const updated = { ...logData };
    const skipped = new Set(updated._skippedExercises || []);
    if (skip) skipped.add(exName); else skipped.delete(exName);
    updated._skippedExercises = [...skipped];
    setLogData(updated);
    setLogs(prev => ({ ...prev, [key]: updated }));
  }

  function handleSkipWorkout() {
    if (!confirm('Skip this entire workout?')) return;
    setLogs(prev => ({ ...prev, [key]: { ...(prev[key] || logData), _completed: Date.now(), _skipped: true } }));
    setCompleted(true);
  }

  function handleComplete() {
    setLogs(prev => ({ ...prev, [key]: { ...(prev[key] || logData), _completed: Date.now() } }));
    setCompleted(true);
  }

  const skippedSet = new Set(logData._skippedExercises || []);

  if (completed) {
    return (
      <div style={{ background: 'var(--t-card)', border: '1px solid var(--t-border2)', borderRadius: 12, padding: '2rem 1rem', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: '1rem' }}>💪</div>
        <div style={{ fontSize: 20, fontWeight: 500, color: 'var(--t-text)', marginBottom: '.5rem' }}>Workout logged</div>
        <div style={{ fontSize: 14, color: 'var(--t-muted)', marginBottom: '1.5rem' }}>Week {week} complete</div>
        <Btn variant="primary" onClick={onBack}>Back to workouts</Btn>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--t-text)' }}>{workout.label}</span>
            <TagBadge tag={workout.tag} themes={themes} activeId={activeThemeId} />
          </div>
          <p style={{ fontSize: 13, color: 'var(--t-muted)' }}>Week {week} · {workout.days || ''}</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn size="sm" variant="danger" onClick={handleSkipWorkout}>Skip workout</Btn>
          <Btn size="sm" onClick={onBack}>← Back</Btn>
        </div>
      </div>

      {workout.exercises.map(ex => {
        const prev = getPrevSets(ex.name, ex.trackGlobal);
        const suggested = calcSuggestedNext(ex.name, prev, progRules);
        const suggestedReps = calcSuggestedReps(ex.name, prev, progRules);
        const nlKey = `${key}:${ex.name}`;
        const rawNL = nextLoads[nlKey] !== undefined ? nextLoads[nlKey] : null;
        const savedNextLoad = rawNL !== null ? parseNextLoad(rawNL) : { w: suggested, r: suggestedReps, note: null };
        const notes = logData._notes?.[ex.name] || '';
        const prevNotes = getPrevNotes(ex.name, ex.trackGlobal);
        const isSkipped = skippedSet.has(ex.name);

        return (
          <ExerciseCard
            key={ex.name}
            exercise={ex}
            prevSets={prev}
            prevNotes={prevNotes}
            suggested={suggested}
            suggestedReps={suggestedReps}
            savedNextLoad={savedNextLoad}
            savedSets={logData[ex.name] || []}
            notes={notes || ''}
            skipped={isSkipped}
            onSetUpdate={(si, field, val) => handleSetUpdate(ex.name, si, field, val)}
            onFillDown={(fromIdx) => handleFillDown(ex.name, fromIdx, ex.sets)}
            onNextLoadChange={(val) => handleNextLoadChange(ex.name, val)}
            onNotesChange={(text) => handleNotes(ex.name, text)}
            onSkipToggle={(skip) => handleSkipExercise(ex.name, skip)}
          />
        );
      })}

      <Btn variant="primary" onClick={handleComplete} style={{ width: '100%', padding: 11, fontSize: 14, marginTop: '.5rem' }}>
        ✓ Complete workout
      </Btn>
    </div>
  );
}
