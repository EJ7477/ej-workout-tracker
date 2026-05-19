import { DEFAULT_PROG } from '../../data/defaultProgression';

export default function ProgressionRules({ workouts, progRules, setProgRules }) {
  const allEx = [...new Set(workouts.flatMap(w => w.exercises.map(e => e.name)))];

  function update(ex, field, val) {
    setProgRules(prev => {
      const existing = prev[ex] || { ...DEFAULT_PROG['default'] };
      return { ...prev, [ex]: { ...existing, [field]: val } };
    });
  }

  return (
    <div>
      {allEx.map(ex => {
        const rule = progRules[ex] || progRules['default'] || DEFAULT_PROG['default'];
        const isWeight = rule.mode === 'weight';
        return (
          <div key={ex} style={{ padding: '10px 0', borderBottom: '1px solid var(--t-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--t-text)' }}>{ex}</span>
              <select
                value={rule.mode}
                onChange={e => update(ex, 'mode', e.target.value)}
                style={{ width: 'auto', fontSize: 12 }}
              >
                <option value="weight">Add weight</option>
                <option value="reps">Build reps first</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--t-muted)' }}>
              {isWeight ? (
                <>
                  <span>+</span>
                  <input type="number" value={rule.increment || 5} step={2.5} onChange={e => update(ex, 'increment', parseFloat(e.target.value))} style={{ width: 65, fontSize: 12 }} />
                  <span>lbs/week · Rep target:</span>
                  <input type="number" value={rule.repTarget || 8} onChange={e => update(ex, 'repTarget', parseInt(e.target.value))} style={{ width: 55, fontSize: 12 }} />
                </>
              ) : (
                <>
                  <span>Rep ceiling:</span>
                  <input type="number" value={rule.repCeiling || 15} onChange={e => update(ex, 'repCeiling', parseInt(e.target.value))} style={{ width: 60, fontSize: 12 }} />
                  <span>then +</span>
                  <input type="number" value={rule.weightJump || 5} step={2.5} onChange={e => update(ex, 'weightJump', parseFloat(e.target.value))} style={{ width: 65, fontSize: 12 }} />
                  <span>lbs</span>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
