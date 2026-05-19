import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import WorkoutPicker from './components/log/WorkoutPicker';
import ActiveWorkout from './components/log/ActiveWorkout';
import ProgressPage from './components/progress/ProgressPage';
import PlannerPage from './components/planner/PlannerPage';
import SettingsPage from './components/settings/SettingsPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { DEFAULT_WORKOUTS } from './data/defaultWorkouts';
import { DEFAULT_PROG } from './data/defaultProgression';

export default function App() {
  const [activeTab, setActiveTab] = useState('log');
  const [activeWeek, setActiveWeek] = useState(1);
  const [activeWid, setActiveWid] = useState(null);

  const [workouts, setWorkouts] = useLocalStorage('ej_workouts', DEFAULT_WORKOUTS);
  const [logs, setLogs] = useLocalStorage('ej_logs', {});
  const [nextLoads, setNextLoads] = useLocalStorage('ej_nextloads', {});
  const [progRules, setProgRules] = useLocalStorage('ej_prog', DEFAULT_PROG);

  const { themes, activeTheme, activeId: activeThemeId, selectTheme, updateAccent, resetTheme, initTheme } = useTheme();

  useEffect(() => { initTheme(); }, []);

  const block = activeWeek <= 4 ? 1 : 2;
  const activeWorkout = activeWid ? workouts.find(w => w.id === activeWid) : null;

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '.5rem 1rem 3rem', background: 'var(--t-bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ fontSize: 18, fontWeight: 500, color: 'var(--t-text)' }}>EJ's PPL Tracker</p>
        <p style={{ fontSize: 13, color: 'var(--t-muted)' }}>Week {activeWeek} · Block {block}</p>
      </div>

      <Nav activeTab={activeTab} onTabChange={tab => { setActiveTab(tab); if (tab === 'log') setActiveWid(null); }} />

      {/* Log tab */}
      {activeTab === 'log' && (
        activeWorkout ? (
          <ActiveWorkout
            workout={activeWorkout}
            week={activeWeek}
            logs={logs}
            setLogs={setLogs}
            nextLoads={nextLoads}
            setNextLoads={setNextLoads}
            progRules={progRules}
            themes={themes}
            activeThemeId={activeThemeId}
            onBack={() => setActiveWid(null)}
          />
        ) : (
          <WorkoutPicker
            workouts={workouts}
            week={activeWeek}
            logs={logs}
            themes={themes}
            activeThemeId={activeThemeId}
            onSelect={setActiveWid}
            onWeekChange={setActiveWeek}
          />
        )
      )}

      {/* Progress tab */}
      {activeTab === 'progress' && (
        <ProgressPage
          logs={logs}
          workouts={workouts}
          themes={themes}
          activeThemeId={activeThemeId}
          activeTheme={activeTheme}
        />
      )}

      {/* Planner tab */}
      {activeTab === 'planner' && (
        <PlannerPage workouts={workouts} setWorkouts={setWorkouts} />
      )}

      {/* Settings tab */}
      {activeTab === 'settings' && (
        <SettingsPage
          themes={themes}
          activeThemeId={activeThemeId}
          activeTheme={activeTheme}
          onSelectTheme={selectTheme}
          onUpdateAccent={updateAccent}
          onResetTheme={resetTheme}
          workouts={workouts}
          progRules={progRules}
          setProgRules={setProgRules}
          logs={logs}
          nextLoads={nextLoads}
          setLogs={setLogs}
          setNextLoads={setNextLoads}
        />
      )}
    </div>
  );
}
