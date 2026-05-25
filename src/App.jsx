import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import WorkoutPicker from './components/log/WorkoutPicker';
import ActiveWorkout from './components/log/ActiveWorkout';
import ProgressPage from './components/progress/ProgressPage';
import PlannerPage from './components/planner/PlannerPage';
import SettingsPage from './components/settings/SettingsPage';
import LoginPage from './components/auth/LoginPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSyncedLogs } from './hooks/useSyncedLogs';
import { useSyncedNextLoads } from './hooks/useSyncedNextLoads';
import { useTheme } from './hooks/useTheme';
import { DEFAULT_WORKOUTS } from './data/defaultWorkouts';
import { DEFAULT_PROG } from './data/defaultProgression';
import { supabase } from './lib/supabase';

export default function App() {
  const [session, setSession] = useState(undefined) // undefined = loading, null = logged out
  const [activeTab, setActiveTab] = useState('log');
  const [activeWeek, setActiveWeek] = useState(1);
  const [activeWid, setActiveWid] = useState(null);

  const [workouts, setWorkouts] = useLocalStorage('ej_workouts', DEFAULT_WORKOUTS);
  const [logs, setLogs] = useSyncedLogs(session);
  const [nextLoads, setNextLoads] = useSyncedNextLoads(session);
  const [progRules, setProgRules] = useLocalStorage('ej_prog', DEFAULT_PROG);
  const [cycles, setCycles] = useLocalStorage('ej_cycles', [{ id: 'default', name: 'PPL Block 1', weeks: 8 }]);
  const [activeCycleId, setActiveCycleId] = useLocalStorage('ej_active_cycle', 'default');

  const { themes, activeTheme, activeId: activeThemeId, selectTheme, updateAccent, resetTheme, initTheme } = useTheme();

  useEffect(() => { initTheme(); }, []);

  // Auth: resolve initial session then listen for changes
  useEffect(() => {
    if (!supabase) { setSession(null); return; }
    supabase.auth.getSession().then(({ data }) => setSession(data.session ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s ?? null));
    return () => subscription.unsubscribe();
  }, []);

  // Loading state while resolving session
  if (session === undefined) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--t-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 13, color: 'var(--t-muted)' }}>Loading…</div>
      </div>
    );
  }

  // Not logged in (and Supabase is configured)
  if (supabase && !session) {
    return <LoginPage />;
  }

  const activeCycle = cycles.find(c => c.id === activeCycleId) || cycles[0] || { weeks: 8 };
  const block = Math.ceil(activeWeek / 4);
  const activeWorkout = activeWid ? workouts.find(w => w.id === activeWid) : null;

  function handleSignOut() {
    supabase?.auth.signOut();
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '.5rem 1rem 3rem', background: 'var(--t-bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: 18, fontWeight: 500, color: 'var(--t-text)' }}>EJ's PPL Tracker</p>
          <p style={{ fontSize: 13, color: 'var(--t-muted)' }}>Week {activeWeek} · Block {block}</p>
        </div>
        {session && (
          <button onClick={handleSignOut} style={{ fontSize: 11, color: 'var(--t-hint)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0' }}>
            Sign out
          </button>
        )}
      </div>

      <Nav activeTab={activeTab} onTabChange={tab => { setActiveTab(tab); if (tab === 'log') setActiveWid(null); }} />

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
            cycleWeeks={activeCycle.weeks}
          />
        )
      )}

      {activeTab === 'progress' && (
        <ProgressPage
          logs={logs}
          workouts={workouts}
          themes={themes}
          activeThemeId={activeThemeId}
          activeTheme={activeTheme}
        />
      )}

      {activeTab === 'planner' && (
        <PlannerPage
          workouts={workouts} setWorkouts={setWorkouts}
          cycles={cycles} setCycles={setCycles}
          activeCycleId={activeCycleId} setActiveCycleId={setActiveCycleId}
        />
      )}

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
