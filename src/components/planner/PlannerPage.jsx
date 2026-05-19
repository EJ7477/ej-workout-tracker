import { SlLabel, Btn } from '../shared';

const TAGS = ['push', 'pull', 'legs', 'upper', 'full'];

export default function PlannerPage({ workouts, setWorkouts }) {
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
      return { ...w, exercises: [...w.exercises, { name: 'NEW EXERCISE', sets: 3, reps: '10', cue: '' }] };
    }));
  }

  function addWorkout() {
    setWorkouts(prev => [...prev, {
      id: 'custom' + Date.now(), label: 'New Workout', tag: 'push', days: '',
      exercises: [{ name: 'EXERCISE 1', sets: 3, reps: '10', cue: '' }],
    }]);
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <SlLabel style={{ marginBottom: 0 }}>Training cycle planner</SlLabel>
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

          {/* Exercise headers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 50px 70px 1fr 36px', gap: 6, marginBottom: 6 }}>
            {['Exercise', 'Sets', 'Reps', 'Cue', ''].map((h, i) => (
              <div key={i} style={{ fontSize: 10, color: 'var(--t-hint)', textAlign: 'center', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.05em' }}>{h}</div>
            ))}
          </div>

          {/* Exercise rows */}
          {w.exercises.map((ex, ei) => (
            <div key={ei} style={{ display: 'grid', gridTemplateColumns: '1fr 50px 70px 1fr 36px', gap: 6, alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--t-border)' }}>
              <input type="text" value={ex.name} onChange={e => updateExercise(wi, ei, 'name', e.target.value)} style={{ fontSize: 13 }} />
              <input type="number" value={ex.sets} onChange={e => updateExercise(wi, ei, 'sets', parseInt(e.target.value))} style={{ width: 50, fontSize: 13 }} />
              <input type="text" value={ex.reps} onChange={e => updateExercise(wi, ei, 'reps', e.target.value)} style={{ width: 70, fontSize: 13 }} />
              <input type="text" value={ex.cue || ''} onChange={e => updateExercise(wi, ei, 'cue', e.target.value)} style={{ fontSize: 12 }} />
              <Btn size="xs" variant="danger" onClick={() => removeExercise(wi, ei)}>✕</Btn>
            </div>
          ))}

          <Btn size="xs" onClick={() => addExercise(wi)} style={{ marginTop: 8 }}>+ Add exercise</Btn>
        </div>
      ))}
    </div>
  );
}
