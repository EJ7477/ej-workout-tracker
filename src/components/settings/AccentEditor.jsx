export default function AccentEditor({ theme, onUpdate, onReset }) {
  if (!theme) return null;

  const accents = [
    { key: 'accent', label: 'Primary accent', desc: 'Buttons, active nav, highlights' },
    { key: 'green', label: 'Progress / next load', desc: 'Next week load box, PRs, completion' },
    { key: 'accentText', label: 'Button text color', desc: 'Text on primary accent buttons' },
  ];

  return (
    <div>
      <p style={{ fontSize: 12, color: 'var(--t-muted)', marginBottom: 10 }}>
        Editing accents for <strong style={{ color: 'var(--t-text)' }}>{theme.name}</strong>
      </p>
      {accents.map(a => (
        <div key={a.key} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--t-border)' }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: theme[a.key] || '#888', flexShrink: 0 }} />
          <div style={{ flex: 1, margin: '0 10px' }}>
            <div style={{ fontSize: 13, color: 'var(--t-text)' }}>{a.label}</div>
            <div style={{ fontSize: 11, color: 'var(--t-muted)' }}>{a.desc}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input
              type="color"
              value={theme[a.key] || '#888888'}
              onChange={e => onUpdate(theme.id, a.key, e.target.value)}
            />
            <input
              type="text"
              value={theme[a.key] || '#888888'}
              onChange={e => { if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) onUpdate(theme.id, a.key, e.target.value); }}
              style={{ width: 90, fontSize: 12, fontFamily: 'monospace' }}
            />
          </div>
        </div>
      ))}
      <button
        onClick={() => onReset(theme.id)}
        style={{ marginTop: 10, fontFamily: 'inherit', fontSize: 11, padding: '3px 8px', borderRadius: 8, border: '1px solid var(--t-border2)', background: 'transparent', color: 'var(--t-text)', cursor: 'pointer' }}
      >
        ↺ Reset to default
      </button>
    </div>
  );
}
