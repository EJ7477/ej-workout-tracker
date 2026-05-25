import { SlLabel, Btn } from '../shared';

const TAGS = ['push', 'pull', 'legs', 'upper', 'full'];

export default function PlannerPage({ workouts, setWorkouts, cycles, setCycles, activeCycleId, setActiveCycleId }) {

  // --- Cycle helpers ---
  function addCycle() {
    const id = 'cycle' + Date.now();
    setCycles(prev => [...prev, { id, name: 'New Cycle', weeks: 8, workouts: [] }]);
    setActiveCycleId(id);
  }

  function updateCycle(id, field, val) {
    setCycles(prev => prev.map(c => c.id === id ? { ...c, [field]: val } : c));
  }

  function removeCycle(id) {
    if (!confirm('Delete this cycle?')) return;
    setCycles(prev => {
      const next = prev.filter(c => c.id !== id);
      if (activeCycleId === id && next.length) setActiveCycleId(next[0].id);
      return next;
    });
  }

  // --- Workout helpers ---
  function updateWorkout(wi, field, val) {
    setWorkouts(prev => prev.map((w, i) => i === wi ? { ...w, [field]: val } : w));
  }

  function removeWorkout(wi) {
    if (!confirm('Remove this workout?')) return;
    setWorkouts(prev => prev.filter((_, i) => i !== wi));
  }

  function updateExercise(wi, ei, field, val) {
    setWorkouts(prev => prev.map((w, i) => {
      if (i !== wi) return w;
      const exercises = w.exercises.map((ex, j) => j === ei ? { ...ex, [field]: val } : ex);
      return { ...w, exercises };
    }));
  }

  function removeExercise(wi, ei) {
    setWorkouts(prev => prev.map((w, i) => {
      if (i !== wi) return w;
      return { ...w, exercises: w.exercises.filter((_, j) => j !== ei) };
    }));
  }

  function addExercise(wi) {
    setWorkouts(prev => prev.map((w, i) => {
      if (i !== wi) return w;
      return { ...w, exercises: [...w.exercises, { name: 'NEW EXERCISE', sets: 3, reps: '10', cue: '', trackGlobal: false }] };
    }));
  }

  function addWorkout() {
    setWorkouts(prev => [...prev, {
      id: 'custom' + Date.now(), label: 'New Workout', tag: 'push', days: '',
      exercises: [{ name: 'EXERCISE 1', sets: 3, reps: '10', cue: '', trackGlobal: false }],
    }]);
  }

  return (
    <div>
      {/* ── Cycles ── */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <SlLabel style={{ marginBottom: 0 }}>Training cycles</SlLabel>
          <Btn size="sm" onClick={addCycle}>+ Add cycle</Btn>
        </div>

        {(cycles || []).map(cycle => {
          const isActive = cycle.id === activeCycleId;
          return (
            <div
              key={cycle.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: isActive ? 'rgba(var(--t-accent-rgb, 226,75,74),.08)' : 'var(--t-card)',
                border: `1px solid ${isActive ? 'var(--t-accent)' : 'var(--t-border)'}`,
                borderRadius: 10, padding: '8px 12px', marginBottom: 6,
              }}
            >
              <button
                onClick={() => setActiveCycleId(cycle.id)}
                title="Set active"
                style={{
                  width: 14, height: 14, borderRadius: '50%', flexShrink: 0, cursor: 'pointer',
                  background: isActive ? 'var(--t-accent)' : 'var(--t-border2)',
                  border: 'none', padding: 0,
                }}
              />
              <input
                type="text" value={cycle.name}
                onChange={e => updateCycle(cycle.id, 'name', e.target.value)}
                style={{ fontSize: 13, fontWeight: isActive ? 600 : 400, flex: 1, color: isActive ? 'var(--t-accent)' : 'var(--t-text)' }}
              />
              <span style={{ fontSize: 12, color: 'var(--t-muted)', whiteSpace: 'nowrap' }}>Weeks:</span>
              <input
                type="number" min={1} max={52} value={cycle.weeks}
                onChange={e => updateCycle(cycle.id, 'weeks', Math.max(1, parseInt(e.target.value) || 1))}
                style={{ width: 52, fontSize: 13, textAlign: 'center' }}
              />
              {(cycles || []).length > 1 && (
                <Btn size="xs" variant="danger" onClick={() => removeCycle(cycle.id)}>✕</Btn>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Workouts ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <SlLabel style={{ marginBottom: 0 }}>Workouts</SlLabel>
        <Btn size="sm" onClick={addWorkout}>+ Add workout</Btn>
      </div>

      {workouts.map((w, wi) => (
        <div key={w.id} style={{ background: 'var(--t-card)', border: '1px solid var(--t-border2)', borderRadius: 12, padding: '1rem 1.25rem', marginBottom: 10 }}>
          {/* Workout header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
              <input type="text" value={w.label} onChange={e => updateWorkout(wi, 'label', e.target.value)} style={{ fontSize: 14, fontWeight: 500, width: 110 }} />
              <input type="text" value={w.days || ''} onChange={e => updateWorkout(wi, 'days', e.target.value)} style={{ fontSize: 13, flex: 1 }} placeholder="Focus label" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <select value={w.tag} onChange={e => updateWorkout(wi, 'tag', e.target.value)} style={{ width: 'auto', fontSize: 12 }}>
                {TAGS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <Btn size="xs" variant="danger" onClick={() => removeWorkout(wi)}>✕</Btn>
            </div>
          </div>

          {/* Exercise column headers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 50px 70px 1fr 110px 36px', gap: 6, marginBottom: 6 }}>
            {['Exercise', 'Sets', 'Reps', 'Cue', 'Track global', ''].map((h, i) => (
              <div key={i} style={{ fontSize: 10, color: 'var(--t-hint)', textAlign: 'center', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.05em' }}>{h}</div>
            ))}
          </div>

          {/* Exercise rows */}
          {w.exercises.map((ex, ei) => (
            <div key={ei}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 50px 70px 1fr 110px 36px', gap: 6, alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--t-border)' }}>
                <input type="text" value={ex.name} onChange={e => updateExercise(wi, ei, 'name', e.target.value)} style={{ fontSize: 13 }} />
                <input type="number" value={ex.sets} onChange={e => updateExercise(wi, ei, 'sets', parseInt(e.target.value))} style={{ width: 50, fontSize: 13 }} />
                <input type="text" value={ex.reps} onChange={e => updateExercise(wi, ei, 'reps', e.target.value)} style={{ width: 70, fontSize: 13 }} />
                <input type="text" value={ex.cue || ''} onChange={e => updateExercise(wi, ei, 'cue', e.target.value)} style={{ fontSize: 12 }} />
                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, cursor: 'pointer', fontSize: 11, color: ex.trackGlobal ? 'var(--t-accent)' : 'var(--t-muted)' }}>
                  <input
                    type="checkbox"
                    checked={ex.trackGlobal || false}
                    onChange={e => updateExercise(wi, ei, 'trackGlobal', e.target.checked)}
                    style={{ accentColor: 'var(--t-accent)', cursor: 'pointer' }}
                  />
                  {ex.trackGlobal ? 'Any workout' : 'This workout'}
                </label>
                <Btn size="xs" variant="danger" onClick={() => removeExercise(wi, ei)}>✕</Btn>
              </div>
            </div>
          ))}

          <Btn size="xs" onClick={() => addExercise(wi)} style={{ marginTop: 8 }}>+ Add exercise</Btn>
        </div>
      ))}
    </div>
  );
}
