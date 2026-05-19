import SetRow from './SetRow';
import MiniMuscleSnap from './MiniMuscleSnap';

function PrevDisplay({ prev }) {
  if (!prev || !prev.length) return <span style={{ color: 'var(--t-hint)', fontSize: 12 }}>No previous data</span>;
  const s = prev[0];
  const same = prev.every(x => x.w === s.w && x.r === s.r);
  if (same) return (
    <span>
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--t-text)' }}>{s.w || 'BW'} lbs × {s.r} reps</span>
      <span style={{ fontSize: 12, color: 'var(--t-muted)', marginLeft: 6 }}>RPE {s.rpe ?? '—'}</span>
    </span>
  );
  return (
    <div>
      {prev.map((s, i) => (
        <div key={i} style={{ fontSize: 12, color: 'var(--t-text)' }}>Set {i + 1}: {s.w || 'BW'}×{s.r} @ {s.rpe ?? '—'}</div>
      ))}
    </div>
  );
}

// savedNextLoad is now { w, r } or null
export default function ExerciseCard({
  exercise, prevSets, prevNotes, suggested, suggestedReps,
  savedNextLoad, savedSets, notes,
  onSetUpdate, onFillDown, onNextLoadChange, onNotesChange,
}) {
  const defW = savedNextLoad?.w ?? suggested;
  const defR = prevSets ? prevSets[0]?.r : exercise.reps;

  const nextW = savedNextLoad?.w ?? suggested ?? '';
  const nextR = savedNextLoad?.r ?? suggestedReps ?? '';

  return (
    <div style={{ border: '1px solid var(--t-border)', borderRadius: 12, padding: '.9rem 1rem', marginBottom: 10, background: 'var(--t-card)' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ flex: 1, marginRight: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--t-text)', marginBottom: 2 }}>{exercise.name}</div>
          {exercise.cue && <div style={{ fontSize: 12, color: 'var(--t-muted)' }}>{exercise.cue}</div>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--t-muted)', whiteSpace: 'nowrap' }}>{exercise.sets} × {exercise.reps}</span>
          <MiniMuscleSnap exerciseName={exercise.name} />
        </div>
      </div>

      {/* Last session */}
      <div style={{ background: 'var(--t-card2)', borderRadius: 8, padding: '.6rem .8rem', marginBottom: 8 }}>
        <div style={{ fontSize: 10, color: 'var(--t-hint)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 3 }}>Last session</div>
        <PrevDisplay prev={prevSets} />
        {prevNotes && (
          <div style={{ marginTop: 6, fontSize: 12, color: 'var(--t-muted)', fontStyle: 'italic', borderTop: '1px solid var(--t-border)', paddingTop: 5 }}>
            📝 {prevNotes}
          </div>
        )}
      </div>

      {/* Next week load — weight + reps target */}
      <div style={{ background: 'rgba(29,158,117,.08)', border: '1px solid rgba(29,158,117,.25)', borderRadius: 8, padding: '8px 10px', marginBottom: 10 }}>
        <div style={{ fontSize: 10, color: 'var(--t-green)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>
          Next week target {suggested ? <span style={{ opacity: 0.7 }}>· Auto: {suggested} lbs</span> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
            <input
              type="number"
              value={nextW}
              placeholder={suggested || 'lbs'}
              onChange={e => onNextLoadChange({ w: e.target.value === '' ? null : parseFloat(e.target.value), r: nextR || null })}
              style={{ width: '100%', fontSize: 13, fontWeight: 500 }}
            />
            <span style={{ fontSize: 11, color: 'var(--t-green)', whiteSpace: 'nowrap' }}>lbs</span>
          </div>
          <span style={{ fontSize: 13, color: 'var(--t-hint)' }}>×</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
            <input
              type="number"
              value={nextR}
              placeholder={suggestedReps || exercise.reps}
              onChange={e => onNextLoadChange({ w: nextW || null, r: e.target.value === '' ? null : parseInt(e.target.value) })}
              style={{ width: '100%', fontSize: 13, fontWeight: 500 }}
            />
            <span style={{ fontSize: 11, color: 'var(--t-green)', whiteSpace: 'nowrap' }}>reps</span>
          </div>
        </div>
      </div>

      {/* Set grid */}
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: '24px 70px 60px 60px 60px 55px auto', gap: 5, marginBottom: 4 }}>
          {['Set', 'Weight', 'Reps', 'RPE', 'Prev', '', ''].map((h, i) => (
            <div key={i} style={{ fontSize: 10, color: 'var(--t-hint)', textAlign: 'center', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.05em' }}>{h}</div>
          ))}
        </div>
        {Array.from({ length: exercise.sets }, (_, s) => (
          <SetRow
            key={s}
            setIndex={s}
            setData={savedSets?.[s]}
            prevSet={prevSets?.[s]}
            defaultWeight={defW}
            defaultReps={defR}
            onUpdate={onSetUpdate}
            onFillDown={onFillDown}
          />
        ))}
      </div>

      {/* Notes */}
      <div style={{ marginTop: 10 }}>
        <textarea
          value={notes || ''}
          onChange={e => onNotesChange(e.target.value)}
          placeholder="Notes — e.g. paused reps, bounced bar, felt easy, grip tweak…"
          rows={2}
          style={{
            width: '100%', fontSize: 12, fontFamily: 'inherit',
            background: 'var(--t-card2)', border: '1px solid var(--t-border)',
            borderRadius: 8, padding: '6px 8px', color: 'var(--t-text)',
            resize: 'vertical', outline: 'none', lineHeight: 1.5,
          }}
          onFocus={e => e.target.style.borderColor = 'var(--t-border2)'}
          onBlur={e => e.target.style.borderColor = 'var(--t-border)'}
        />
      </div>
    </div>
  );
}
