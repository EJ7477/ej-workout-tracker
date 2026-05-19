export default function ThemePicker({ themes, activeId, onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: '1rem' }}>
      {themes.map(t => (
        <div
          key={t.id}
          onClick={() => onSelect(t.id)}
          style={{
            borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
            border: t.id === activeId ? `2px solid ${t.accent}` : '2px solid transparent',
            transition: 'border-color .15s',
          }}
        >
          <div style={{ height: 60, padding: '8px 10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: t.bg }}>
            <div style={{ display: 'flex', gap: 3 }}>
              {[t.accent, t.green || '#22c55e', t.muted].map((c, i) => (
                <div key={i} style={{ width: 12, height: 4, borderRadius: 2, background: c }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 3 }}>
              <div style={{ height: 16, flex: 1, borderRadius: 4, background: t.bg2, border: `.5px solid ${t.border2}` }} />
              <div style={{ height: 16, flex: 1, borderRadius: 4, background: t.bg2, border: `.5px solid ${t.border2}` }} />
            </div>
          </div>
          <div style={{ padding: '5px 8px', background: t.bg2 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: t.text }}>{t.name}</div>
            <div style={{ fontSize: 9, opacity: 0.6, color: t.muted }}>{t.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
