import { useState, useMemo } from 'react';
import Model from 'react-body-highlighter';
import { buildMuscleVolume, MUSCLE_MAP } from '../../data/muscleMap';

const MUSCLE_LABELS = {
  chest: 'Chest', triceps: 'Triceps', 'front-deltoids': 'Front Delts',
  deltoids: 'Deltoids', 'back-deltoids': 'Rear Delts',
  'upper-back': 'Upper Back', biceps: 'Biceps', trapezius: 'Trapezius',
  quadriceps: 'Quadriceps', hamstring: 'Hamstrings', gluteal: 'Glutes',
  calves: 'Calves', 'lower-back': 'Lower Back', abs: 'Abs',
};

// Map volume to 1–5 frequency levels for color bands
function volToFreq(vol, maxVol) {
  if (!vol || !maxVol) return 0;
  return Math.ceil((vol / maxVol) * 5);
}

export default function MuscleHeatmap({ rows, accentColor }) {
  const [range, setRange] = useState('all');
  const [selected, setSelected] = useState(null);

  const accent = accentColor || '#E24B4A';

  const filteredRows = useMemo(() => {
    if (range === 'all') return rows;
    const maxWeek = Math.max(...rows.map(r => r.week), 1);
    if (range === 'week') return rows.filter(r => r.week === maxWeek);
    if (range === 'month') return rows.filter(r => r.week >= maxWeek - 3);
    return rows;
  }, [rows, range]);

  const volMap = useMemo(() => buildMuscleVolume(filteredRows), [filteredRows]);
  const maxVol = Math.max(...Object.values(volMap), 1);

  // Build highlightedColors: 5 levels from faint to full accent
  const highlightedColors = useMemo(() => {
    return [
      accent + '33',
      accent + '66',
      accent + '99',
      accent + 'bb',
      accent,
    ];
  }, [accent]);

  // Build data array: one entry per muscle with frequency 1–5
  const modelData = useMemo(() => {
    return Object.entries(volMap)
      .filter(([, vol]) => vol > 0)
      .map(([muscle, vol]) => ({
        name: muscle,
        muscles: [muscle],
        frequency: volToFreq(vol, maxVol),
      }));
  }, [volMap, maxVol]);

  // When a muscle is selected, dim everything else
  const displayData = useMemo(() => {
    if (!selected) return modelData;
    return modelData.map(d => ({
      ...d,
      frequency: d.name === selected ? d.frequency : 1,
    }));
  }, [modelData, selected]);

  const muscleSummary = useMemo(() =>
    Object.entries(volMap)
      .sort((a, b) => b[1] - a[1])
      .map(([muscle, vol]) => ({
        muscle,
        label: MUSCLE_LABELS[muscle] || muscle,
        vol,
        sets: filteredRows.filter(r => {
          const m = MUSCLE_MAP[r.exercise];
          return m && (m.primary.includes(muscle) || m.secondary.includes(muscle));
        }).length,
      })),
    [volMap, filteredRows]
  );

  const handleModelClick = ({ muscle }) => {
    setSelected(prev => prev === muscle ? null : muscle);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <p style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--t-hint)' }}>Muscle heatmap</p>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['week', 'Week'], ['month', 'Month'], ['all', 'All']].map(([id, lbl]) => (
            <button key={id} onClick={() => setRange(id)} style={{
              background: range === id ? 'var(--t-text)' : 'none',
              color: range === id ? 'var(--t-bg)' : 'var(--t-muted)',
              border: '1px solid var(--t-border2)', borderRadius: 8, cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 12, padding: '4px 10px', transition: 'all .12s',
            }}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Body diagrams */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: selected ? 8 : '1rem' }}>
        <div style={{ width: 140 }}>
          <Model data={displayData} highlightedColors={highlightedColors} type="anterior" onClick={handleModelClick} style={{ width: '100%' }} />
        </div>
        <div style={{ width: 140 }}>
          <Model data={displayData} highlightedColors={highlightedColors} type="posterior" onClick={handleModelClick} style={{ width: '100%' }} />
        </div>
      </div>

      {selected && (
        <p style={{ fontSize: 12, color: 'var(--t-accent)', textAlign: 'center', marginBottom: '1rem' }}>
          {MUSCLE_LABELS[selected] || selected} — click again to deselect
        </p>
      )}

      {/* Volume table */}
      {muscleSummary.length > 0 && (
        <div style={{ border: '1px solid var(--t-border)', borderRadius: 8, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>
                {['Muscle', 'Sets', 'Volume'].map((h, i) => (
                  <th key={h} style={{ padding: '6px 10px', textAlign: i === 0 ? 'left' : i === 1 ? 'center' : 'right', fontSize: 10, color: 'var(--t-hint)', textTransform: 'uppercase', letterSpacing: '.05em', background: 'var(--t-card2)', borderBottom: '1px solid var(--t-border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {muscleSummary.map(({ muscle, label, vol, sets }) => (
                <tr key={muscle} onClick={() => setSelected(selected === muscle ? null : muscle)}
                  style={{ cursor: 'pointer', opacity: selected && selected !== muscle ? 0.35 : 1, transition: 'opacity .15s' }}>
                  <td style={{ padding: '6px 10px', color: 'var(--t-text)', borderBottom: '1px solid var(--t-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: accent, opacity: Math.max(0.2, vol / maxVol), flexShrink: 0 }} />
                      {label}
                    </div>
                  </td>
                  <td style={{ padding: '6px 10px', textAlign: 'center', color: 'var(--t-muted)', borderBottom: '1px solid var(--t-border)' }}>{sets}</td>
                  <td style={{ padding: '6px 10px', textAlign: 'right', color: 'var(--t-text)', borderBottom: '1px solid var(--t-border)' }}>
                    {vol.toLocaleString()} <span style={{ color: 'var(--t-hint)' }}>lbs</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {muscleSummary.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--t-muted)', fontSize: 13, padding: '1.5rem 0' }}>Log workouts to see muscle volume here.</p>
      )}
    </div>
  );
}
