import { TagBadge } from '../shared';

export default function WorkoutPicker({ workouts, week, logs, themes, activeThemeId, onSelect, onWeekChange, cycleWeeks }) {
  const totalWeeks = cycleWeeks || 8;
  const block = Math.ceil(week / 4);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <p style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--t-hint)' }}>Select workout</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: 'var(--t-muted)' }}>Week</span>
          <select
            value={week}
            onChange={e => onWeekChange(parseInt(e.target.value))}
            style={{ width: 70 }}
          >
            {Array.from({ length: totalWeeks }, (_, i) => i + 1).map(w => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '1rem' }}>
        {workouts.map(w => {
          const done = logs[`w${week}:${w.id}`]?._completed;
          return (
            <div
              key={w.id}
              onClick={() => onSelect(w.id)}
              style={{
                background: 'var(--t-card)', border: '1px solid var(--t-border)', borderRadius: 12,
                padding: '1rem', cursor: 'pointer', opacity: done ? 0.65 : 1,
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
                {done && <span style={{ color: 'var(--t-green)' }}> · ✓ done</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
