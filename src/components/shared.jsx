// Lightweight shared UI primitives

export function TagBadge({ tag, themes, activeId }) {
  const th = themes?.find(t => t.id === activeId) || {};
  const map = {
    push: th.push || ['#2d1a1a', '#f87171'],
    pull: th.pull || ['#1a1e2d', '#7ba7f0'],
    legs: th.legs || ['#1a2d1e', '#6fcf8a'],
    upper: ['#2a1a00', '#f59e0b'],
    full: ['#1a1a2d', '#c4b5fd'],
  };
  const [bg, color] = map[tag] || ['#222', '#aaa'];
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 20,
      background: bg, color,
    }}>
      {tag.charAt(0).toUpperCase() + tag.slice(1)}
    </span>
  );
}

export function Btn({ children, onClick, variant = 'default', size = 'md', style: sx, disabled }) {
  const base = {
    fontFamily: 'inherit', cursor: disabled ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap',
    border: '1px solid var(--t-border2)', borderRadius: 8,
    background: 'transparent', color: 'var(--t-text)', transition: 'background .12s',
    opacity: disabled ? 0.5 : 1,
  };
  const sizes = { sm: { fontSize: 12, padding: '4px 10px' }, xs: { fontSize: 11, padding: '3px 8px' }, md: { fontSize: 13, fontWeight: 500, padding: '7px 14px' } };
  const variants = {
    primary: { background: 'var(--t-accent)', borderColor: 'var(--t-accent)', color: 'var(--t-accent-text)' },
    danger: { color: '#e05050', borderColor: 'transparent' },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...sizes[size], ...(variants[variant] || {}), ...sx }}>
      {children}
    </button>
  );
}

export function SlLabel({ children, style: sx }) {
  return (
    <p style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--t-hint)', marginBottom: 8, ...sx }}>
      {children}
    </p>
  );
}

export function Card({ children, style: sx }) {
  return (
    <div style={{ background: 'var(--t-card)', border: '1px solid var(--t-border2)', borderRadius: 12, padding: '1rem 1.25rem', marginBottom: 12, ...sx }}>
      {children}
    </div>
  );
}

export function Card2({ children, style: sx }) {
  return (
    <div style={{ background: 'var(--t-card2)', borderRadius: 8, padding: '.75rem 1rem', marginBottom: 8, ...sx }}>
      {children}
    </div>
  );
}
