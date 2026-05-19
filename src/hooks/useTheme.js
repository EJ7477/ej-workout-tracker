import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { DEFAULT_THEMES } from '../data/themes';

function applyTheme(t) {
  const r = document.documentElement.style;
  r.setProperty('--t-bg', t.bg);
  r.setProperty('--t-card', t.bg2);
  r.setProperty('--t-card2', t.bg3);
  r.setProperty('--t-input', t.bg3);
  r.setProperty('--t-text', t.text);
  r.setProperty('--t-muted', t.muted);
  r.setProperty('--t-hint', t.hint);
  r.setProperty('--t-border', t.border);
  r.setProperty('--t-border2', t.border2);
  r.setProperty('--t-accent', t.accent);
  r.setProperty('--t-accent-text', t.accentText);
  r.setProperty('--t-green', t.green || '#22c55e');
  document.body.style.background = t.bg;
}

export function useTheme() {
  const [themes, setThemes] = useLocalStorage('ej_themes', DEFAULT_THEMES);
  const [activeId, setActiveId] = useLocalStorage('ej_theme_id', 'iron');

  const activeTheme = themes.find(t => t.id === activeId) || themes[0];

  const selectTheme = useCallback((id) => {
    setActiveId(id);
    const t = themes.find(x => x.id === id) || themes[0];
    applyTheme(t);
  }, [themes, setActiveId]);

  const updateAccent = useCallback((themeId, key, val) => {
    setThemes(prev => {
      const next = prev.map(t => t.id === themeId ? { ...t, [key]: val } : t);
      const updated = next.find(t => t.id === activeId);
      if (updated) applyTheme(updated);
      return next;
    });
  }, [setThemes, activeId]);

  const resetTheme = useCallback((themeId) => {
    const orig = DEFAULT_THEMES.find(t => t.id === themeId);
    if (!orig) return;
    setThemes(prev => prev.map(t => t.id === themeId ? { ...orig } : t));
    if (themeId === activeId) applyTheme(orig);
  }, [setThemes, activeId]);

  // Apply on mount
  const initTheme = useCallback(() => {
    applyTheme(activeTheme);
  }, [activeTheme]);

  return { themes, activeTheme, activeId, selectTheme, updateAccent, resetTheme, initTheme };
}
