import { TagBadge } from '../shared';

export default function WorkoutPicker({ workouts, week, logs, themes, activeThemeId, onSelect, onWeekChange, onSkipWorkout, cycleWeeks }) {
  const totalWeeks = cycleWeeks || 8;
  const allDone = workouts.length > 0 && workouts.every(w => logs[`w${week}:${w.id}`]?._completed);
  const canAdvance = allDone && week < totalWeeks;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <p style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--t-hint)' }}>Select workout</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: 'var(--t-muted)' }}>Week</span>
          <select value={week} onChange={e => onWeekChange(parseInt(e.target.value))} style={{ width: 70 }}>
            {Array.from({ length: totalWeeks }, (_, i) => i + 1).map(w => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </div>
      </div>

      {/* All done banner */}
      {canAdvance && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(34,197,94,.1)', border: '1px solid rgba(34,197,94,.3)',
          borderRadius: 10, padding: '10px 14px', marginBottom: 12,
        }}>
          <span style={{ fontSize: 13, color: 'var(--t-green)', fontWeight: 500 }}>
            ✓ Week {week} complete
          </span>
          <button
            onClick={() => onWeekChange(week + 1)}
            style={{
              fontSize: 13, fontWeight: 600, color: 'var(--t-green)',
              background: 'rgba(34,197,94,.15)', border: '1px solid rgba(34,197,94,.4)',
              borderRadius: 8, padding: '5px 12px', cursor: 'pointer',
            }}
          >
            → Week {week + 1}
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '1rem' }}>
        {workouts.map(w => {
          const log = logs[`w${week}:${w.id}`];
          const done = log?._completed;
          const skipped = log?._skipped;
          return (
            <div key={w.id} style={{ position: 'relative' }}>
              <div
                onClick={() => onSelect(w.id)}
                style={{
                  background: 'var(--t-card)', border: '1px solid var(--t-border)', borderRadius: 12,
                  padding: '1rem 1rem .6rem', cursor: 'pointer', opacity: done ? 0.65 : 1,
                  transition: 'border-color .15s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--t-border2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--t-border)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--t-text)' }}>{w.label}</span>
                  <TagBadge tag={w.tag} themes={themes} activeId={activeThemeId} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--t-muted)' }}>{w.days || ''}</div>
                <div style={{ fontSize: 12, color: 'var(--t-muted)', marginTop: 4 }}>
                  {w.exercises.length} exercises
                  {done && !skipped && <span style={{ color: 'var(--t-green)' }}> · ✓ done</span>}
                  {skipped && <span style={{ color: 'var(--t-hint)' }}> · skipped</span>}
                </div>
              </div>
              {/* Skip button */}
              {!done && (
                <button
                  onClick={e => { e.stopPropagation(); if (confirm(`Skip ${w.label} this week?`)) onSkipWorkout(w.id); }}
                  style={{
                    position: 'absolute', bottom: 8, right: 8,
                    fontSize: 11, color: 'var(--t-hint)', background: 'none',
                    border: '1px solid var(--t-border)', borderRadius: 6,
                    padding: '2px 8px', cursor: 'pointer',
                  }}
                >
                  Skip
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
