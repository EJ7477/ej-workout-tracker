import { useState } from 'react';
import { Card, SlLabel } from '../shared';
import ProgressChart from './ProgressChart';
import MuscleHeatmap from './MuscleHeatmap';
import FullLogTable from './FullLogTable';
import { buildAllRows } from '../../utils/dataExport';
import { WEEK1_SEED } from '../../data/week1Seed';

export default function ProgressPage({ logs, workouts, themes, activeThemeId, activeTheme }) {
  const [subTab, setSubTab] = useState('overview');
  const [selectedEx, setSelectedEx] = useState('');

  const allEx = [...new Set(workouts.flatMap(w => w.exercises.map(e => e.name)))];
  const exName = selectedEx || allEx[0] || '';

  // Stats
  let sessions = 0, volume = 0;
  const prs = {};
  Object.entries(logs).forEach(([, v]) => {
    if (!v._completed) return;
    sessions++;
    Object.entries(v).forEach(([ex, sets]) => {
      if (ex.startsWith('_') || !Array.isArray(sets)) return;
      sets.forEach(s => {
        if (s.w && s.r) {
          volume += s.w * s.r;
          if (!prs[ex] || s.w > prs[ex]) prs[ex] = s.w;
        }
      });
    });
  });

  const rows = buildAllRows(logs, workouts, WEEK1_SEED);
  const prArr = Object.entries(prs).sort((a, b) => b[1] - a[1]);

  const SUBNAV = ['overview', 'logtable'];

  return (
    <div>
      {/* Sub-nav */}
      <div style={{ display: 'flex', gap: 4, marginBottom: '1rem' }}>
        {[['overview', 'Overview'], ['logtable', 'Full log']].map(([id, label]) => (
          <button key={id} onClick={() => setSubTab(id)} style={{
            background: subTab === id ? 'var(--t-text)' : 'none',
            color: subTab === id ? 'var(--t-bg)' : 'var(--t-muted)',
            border: '1px solid var(--t-border2)', borderRadius: 8, cursor: 'pointer',
            fontFamily: 'inherit', fontSize: 12, padding: '5px 12px', transition: 'all .12s',
          }}>
            {label}
          </button>
        ))}
      </div>

      {subTab === 'overview' && (
        <>
          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: '1.5rem' }}>
            {[
              [sessions, 'Sessions'],
              [`${Math.round(volume / 1000)}k`, 'Lbs moved'],
              [Object.keys(prs).length, 'Tracked'],
            ].map(([val, lbl]) => (
              <div key={lbl} style={{ background: 'var(--t-card2)', borderRadius: 8, padding: '.75rem', textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--t-text)' }}>{val}</div>
                <div style={{ fontSize: 11, color: 'var(--t-muted)', marginTop: 2 }}>{lbl}</div>
              </div>
            ))}
          </div>

          {/* Muscle Heatmap */}
          <Card>
            <MuscleHeatmap rows={rows} accentColor={activeTheme?.accent} />
          </Card>

          {/* Chart */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <SlLabel style={{ marginBottom: 0 }}>Exercise progress</SlLabel>
              <select value={exName} onChange={e => setSelectedEx(e.target.value)} style={{ width: 'auto', fontSize: 13 }}>
                {allEx.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div style={{ background: 'var(--t-card2)', borderRadius: 12, padding: '1rem' }}>
              <ProgressChart logs={logs} workouts={workouts} selectedExercise={exName} />
            </div>
          </Card>

          {/* PRs */}
          <Card>
            <SlLabel style={{ marginBottom: '.75rem' }}>All-time PRs</SlLabel>
            {prArr.length ? prArr.map(([ex, w]) => (
              <div key={ex} style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--t-border)' }}>
                <span style={{ fontSize: 13, flex: 1, color: 'var(--t-text)' }}>{ex}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--t-green)' }}>{w} lbs</span>
              </div>
            )) : <p style={{ fontSize: 13, color: 'var(--t-muted)' }}>Log workouts to see PRs here.</p>}
          </Card>
        </>
      )}

      {subTab === 'logtable' && (
        <FullLogTable logs={logs} workouts={workouts} themes={themes} activeThemeId={activeThemeId} />
      )}
    </div>
  );
}
