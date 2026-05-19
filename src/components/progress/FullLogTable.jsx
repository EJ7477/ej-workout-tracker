import { useState } from 'react';
import { TagBadge } from '../shared';
import { buildAllRows, exportCSV } from '../../utils/dataExport';
import { WEEK1_SEED } from '../../data/week1Seed';

function rpeColor(rpe) {
  if (rpe >= 9) return '#E24B4A';
  if (rpe >= 7) return '#EF9F27';
  return '#1D9E75';
}

export default function FullLogTable({ logs, workouts, themes, activeThemeId }) {
  const [filterWorkout, setFilterWorkout] = useState('');
  const [filterExercise, setFilterExercise] = useState('');
  const [filterWeek, setFilterWeek] = useState('');

  let rows = buildAllRows(logs, workouts, WEEK1_SEED);
  if (filterWorkout) rows = rows.filter(r => r.workout === filterWorkout);
  if (filterExercise) rows = rows.filter(r => r.exercise === filterExercise);
  if (filterWeek) rows = rows.filter(r => r.week === parseInt(filterWeek.replace('Week ', '')));

  const allEx = [...new Set(workouts.flatMap(w => w.exercises.map(e => e.name)))].sort();
  const totalVol = rows.reduce((a, r) => a + (r.vol || 0), 0);

  let lastGroup = '';

  return (
    <div>
      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1rem', alignItems: 'center' }}>
        <select value={filterWorkout} onChange={e => setFilterWorkout(e.target.value)} style={{ width: 'auto', fontSize: 12, minWidth: 110 }}>
          <option value="">All workouts</option>
          {workouts.map(w => <option key={w.id} value={w.label}>{w.label}</option>)}
        </select>
        <select value={filterExercise} onChange={e => setFilterExercise(e.target.value)} style={{ width: 'auto', fontSize: 12, minWidth: 140 }}>
          <option value="">All exercises</option>
          {allEx.map(e => <option key={e} value={e}>{e}</option>)}
        </select>
        <select value={filterWeek} onChange={e => setFilterWeek(e.target.value)} style={{ width: 'auto', fontSize: 12, minWidth: 90 }}>
          <option value="">All weeks</option>
          {[1,2,3,4,5,6,7,8].map(w => <option key={w} value={`Week ${w}`}>Week {w}</option>)}
        </select>
        <button onClick={() => exportCSV(rows)} style={{ fontFamily: 'inherit', fontSize: 11, padding: '3px 8px', borderRadius: 8, border: '1px solid var(--t-border2)', background: 'transparent', color: 'var(--t-text)', cursor: 'pointer' }}>
          ↓ CSV
        </button>
      </div>

      <div style={{ border: '1px solid var(--t-border)', borderRadius: 12, overflow: 'hidden', overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: 'var(--t-text)' }}>
          <thead>
            <tr>
              {['Week','Workout','Exercise','Set','Weight','Reps','RPE','Volume'].map((h, i) => (
                <th key={h} style={{ fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--t-hint)', padding: '6px 10px', textAlign: i >= 3 ? 'center' : 'left', borderBottom: '1px solid var(--t-border)', whiteSpace: 'nowrap', background: 'var(--t-card2)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!rows.length ? (
              <tr><td colSpan={8} style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--t-muted)' }}>No data yet — complete workouts to populate this log.</td></tr>
            ) : rows.map((r, i) => {
              const gk = `Week ${r.week} · ${r.workout}`;
              const isNewGroup = gk !== lastGroup;
              lastGroup = gk;
              return [
                isNewGroup && (
                  <tr key={`g-${i}`}>
                    <td colSpan={8} style={{ background: 'var(--t-card2)', fontSize: 11, fontWeight: 500, color: 'var(--t-muted)', padding: '5px 10px', borderBottom: '1px solid var(--t-border)' }}>
                      {gk} <TagBadge tag={r.tag} themes={themes} activeId={activeThemeId} />
                    </td>
                  </tr>
                ),
                <tr key={i} style={{ ':hover': { background: 'var(--t-card2)' } }}>
                  <td style={{ padding: '7px 10px', color: 'var(--t-muted)', borderBottom: '1px solid var(--t-border)' }}>W{r.week}</td>
                  <td style={{ padding: '7px 10px', borderBottom: '1px solid var(--t-border)' }}>{r.workout}</td>
                  <td style={{ padding: '7px 10px', fontWeight: 500, borderBottom: '1px solid var(--t-border)' }}>{r.exercise}</td>
                  <td style={{ padding: '7px 10px', textAlign: 'center', color: 'var(--t-muted)', borderBottom: '1px solid var(--t-border)' }}>{r.setNum}</td>
                  <td style={{ padding: '7px 10px', textAlign: 'center', fontWeight: 500, borderBottom: '1px solid var(--t-border)' }}>{r.w !== undefined ? (r.w === 0 ? 'BW' : r.w) : '—'}</td>
                  <td style={{ padding: '7px 10px', textAlign: 'center', borderBottom: '1px solid var(--t-border)' }}>{r.r ?? '—'}</td>
                  <td style={{ padding: '7px 10px', textAlign: 'center', borderBottom: '1px solid var(--t-border)' }}>
                    {r.rpe !== undefined ? <span style={{ color: rpeColor(r.rpe), fontWeight: 500 }}>{r.rpe}</span> : '—'}
                  </td>
                  <td style={{ padding: '7px 10px', textAlign: 'right', borderBottom: '1px solid var(--t-border)' }}>
                    {r.vol ? (
                      <span>{r.vol} <span style={{ display: 'inline-block', height: 3, width: Math.min(Math.round(r.vol / 30), 60), borderRadius: 2, background: 'var(--t-green)', verticalAlign: 'middle', marginLeft: 4 }} /></span>
                    ) : '—'}
                  </td>
                </tr>,
              ];
            })}
          </tbody>
        </table>
      </div>
      {rows.length > 0 && (
        <p style={{ fontSize: 12, color: 'var(--t-muted)', textAlign: 'right' }}>
          {rows.length} sets · {totalVol.toLocaleString()} lbs total volume
        </p>
      )}
    </div>
  );
}
