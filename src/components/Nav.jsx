const TABS = [
  { id: 'log', label: 'Log' },
  { id: 'progress', label: 'Progress' },
  { id: 'planner', label: 'Planner' },
  { id: 'settings', label: 'Settings' },
];

export default function Nav({ activeTab, onTabChange }) {
  return (
    <nav
      style={{
        display: 'flex', gap: 2, borderBottom: '1px solid var(--t-border)',
        background: 'var(--t-bg)', marginBottom: '1.5rem',
      }}
    >
      {TABS.map(t => (
        <button
          key={t.id}
          onClick={() => onTabChange(t.id)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'inherit', fontSize: 13,
            color: activeTab === t.id ? 'var(--t-text)' : 'var(--t-muted)',
            padding: '8px 14px',
            borderBottom: activeTab === t.id ? '2px solid var(--t-accent)' : '2px solid transparent',
            marginBottom: -1,
            fontWeight: activeTab === t.id ? 500 : 400,
            transition: 'color .15s',
          }}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
