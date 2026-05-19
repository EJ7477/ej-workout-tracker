import { Card, Card2, SlLabel, Btn } from '../shared';
import ThemePicker from './ThemePicker';
import AccentEditor from './AccentEditor';
import ProgressionRules from './ProgressionRules';
import { exportJSON } from '../../utils/dataExport';

export default function SettingsPage({ themes, activeThemeId, activeTheme, onSelectTheme, onUpdateAccent, onResetTheme, workouts, progRules, setProgRules, logs, nextLoads, setLogs, setNextLoads }) {
  function handleExport() {
    exportJSON({ logs, nextLoads, progression: progRules, workouts, themes, activeTheme: activeThemeId });
  }

  function handleClear() {
    if (!confirm('Clear all workout logs?')) return;
    setLogs({});
    setNextLoads({});
  }

  return (
    <div>
      {/* Theme */}
      <Card>
        <SlLabel style={{ marginBottom: '.75rem' }}>Theme</SlLabel>
        <ThemePicker themes={themes} activeId={activeThemeId} onSelect={onSelectTheme} />
        <Card2 style={{ marginTop: '.5rem', marginBottom: 0 }}>
          <SlLabel style={{ marginBottom: '.75rem' }}>Accent color</SlLabel>
          <AccentEditor theme={activeTheme} onUpdate={onUpdateAccent} onReset={onResetTheme} />
        </Card2>
      </Card>

      {/* Progression */}
      <Card>
        <SlLabel style={{ marginBottom: '.75rem' }}>Progression rules</SlLabel>
        <p style={{ fontSize: 13, color: 'var(--t-muted)', marginBottom: '1rem' }}>
          Two modes: add weight each week, or build reps to a ceiling then jump weight.
        </p>
        <ProgressionRules workouts={workouts} progRules={progRules} setProgRules={setProgRules} />
      </Card>

      {/* Data */}
      <Card style={{ marginTop: '1rem' }}>
        <SlLabel style={{ marginBottom: '.75rem' }}>Data</SlLabel>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn size="sm" onClick={handleExport}>↓ Export JSON</Btn>
          <Btn size="sm" variant="danger" onClick={handleClear}>✕ Clear logs</Btn>
        </div>
      </Card>
    </div>
  );
}
