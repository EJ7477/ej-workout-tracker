import { Btn } from '../shared';

export default function SetRow({ setIndex, setData, prevSet, defaultWeight, defaultReps, onUpdate, onFillDown }) {
  const handleChange = (field, val) => {
    const parsed = val === '' ? undefined : (isNaN(parseFloat(val)) ? val : parseFloat(val));
    onUpdate(setIndex, field, parsed);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '24px 70px 60px 60px 60px 55px auto', gap: 5, alignItems: 'center', marginBottom: 4 }}>
      <div style={{ fontSize: 10, color: 'var(--t-muted)', textAlign: 'center', fontWeight: 500 }}>{setIndex + 1}</div>

      <input
        type="number"
        placeholder={defaultWeight || 'lbs'}
        value={setData?.w ?? ''}
        onChange={e => handleChange('w', e.target.value)}
        style={{ minWidth: 0 }}
      />
      <input
        type="number"
        placeholder={defaultReps || '—'}
        value={setData?.r ?? ''}
        onChange={e => handleChange('r', e.target.value)}
        style={{ minWidth: 0 }}
      />
      <input
        type="number"
        placeholder="RPE"
        min={1}
        max={10}
        step={0.5}
        value={setData?.rpe ?? ''}
        onChange={e => handleChange('rpe', e.target.value)}
        style={{ minWidth: 0 }}
      />

      <div style={{ fontSize: 11, background: 'var(--t-card2)', borderRadius: 6, padding: '4px 6px', color: 'var(--t-muted)', textAlign: 'center', whiteSpace: 'nowrap' }}>
        {prevSet ? `${prevSet.w || 'BW'}×${prevSet.r}` : '—'}
      </div>

      <Btn size="xs" onClick={() => onFillDown(setIndex)} style={{ padding: '3px 6px', fontSize: 11 }}>↓ fill</Btn>
    </div>
  );
}
