
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Schedule from './components/Schedule';
import Routines from './components/Routines';
import DietPlanner from './components/DietPlanner';
import Settings from './components/Settings';
import { AppRoute, AppSettings, WorkoutSession, WorkoutRoutine, Task, DietEntry, UserStats, NutritionalPlan } from './types';
import { ACCENT_COLORS, STORAGE_KEYS, DEFAULT_ROUTINES, DEFAULT_TASKS, DEFAULT_DIET, DEFAULT_STATS, DEFAULT_NUTRITIONAL_PLANS } from './constants';

const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : {
      hapticEnabled: true,
      soundEnabled: true,
      accentColor: ACCENT_COLORS.TITAN_GREEN,
      timeFormat: 'MS'
    };
  });

  const [history, setHistory] = useState<WorkoutSession[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return saved ? JSON.parse(saved) : [];
  });

  const [routines, setRoutines] = useState<WorkoutRoutine[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROUTINES);
    return saved ? JSON.parse(saved) : DEFAULT_ROUTINES;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });

  const [diet, setDiet] = useState<DietEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DIET);
    return saved ? JSON.parse(saved) : DEFAULT_DIET;
  });

  const [dietPlans, setDietPlans] = useState<NutritionalPlan[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DIET_PLANS);
    return saved ? JSON.parse(saved) : DEFAULT_NUTRITIONAL_PLANS;
  });

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STATS);
    return saved ? JSON.parse(saved) : DEFAULT_STATS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DIET, JSON.stringify(diet));
  }, [diet]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DIET_PLANS, JSON.stringify(dietPlans));
  }, [dietPlans]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  }, [stats]);

  const saveWorkout = useCallback((workout: WorkoutSession) => {
    setHistory(prev => [workout, ...prev]);
  }, []);

  const deleteWorkout = useCallback((id: string) => {
    setHistory(prev => prev.filter(w => w.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    if (window.confirm("Permanently delete all workout history?")) {
      setHistory([]);
    }
  }, []);

  const saveRoutine = useCallback((routine: WorkoutRoutine) => {
    setRoutines(prev => {
      const exists = prev.find(r => r.id === routine.id);
      if (exists) {
        return prev.map(r => r.id === routine.id ? routine : r);
      }
      return [routine, ...prev];
    });
  }, []);

  const duplicateRoutine = useCallback((routine: WorkoutRoutine) => {
    const newRoutine = {
      ...routine,
      id: Date.now().toString(),
      name: `${routine.name} (Copy)`
    };
    setRoutines(prev => [newRoutine, ...prev]);
  }, []);

  const deleteRoutine = useCallback((id: string) => {
    if (window.confirm("Delete this routine?")) {
      setRoutines(prev => prev.filter(r => r.id !== id));
    }
  }, []);

  const clearAllRoutines = useCallback(() => {
    if (window.confirm("Permanently delete ALL workout routines?")) {
      setRoutines([]);
    }
  }, []);

  const resetRoutines = useCallback(() => {
    if (window.confirm("Restore default workout routines? Your current ones will be deleted.")) {
      setRoutines(DEFAULT_ROUTINES);
    }
  }, []);

  const clearAllTasks = useCallback(() => {
    if (window.confirm("Clear all scheduled tasks?")) {
      setTasks([]);
    }
  }, []);

  const clearAllDietPlans = useCallback(() => {
    if (window.confirm("Delete ALL nutritional plans?")) {
      setDietPlans([]);
    }
  }, []);

  const clearAllDietLogs = useCallback(() => {
    if (window.confirm("Clear today's diet log?")) {
      setDiet([]);
    }
  }, []);

  return (
    <HashRouter>
      <Layout settings={settings}>
        <Routes>
          <Route path="/" element={<Navigate to={`/${AppRoute.SCHEDULE}`} replace />} />
          <Route 
            path={`/${AppRoute.SCHEDULE}`} 
            element={<Schedule settings={settings} tasks={tasks} setTasks={setTasks} onClearAll={clearAllTasks} />} 
          />
          <Route 
            path={`/${AppRoute.ROUTINES}`} 
            element={
              <Routines 
                settings={settings} 
                routines={routines} 
                onSaveWorkout={saveWorkout} 
                onSaveRoutine={saveRoutine}
                onDeleteRoutine={deleteRoutine}
                onDuplicateRoutine={duplicateRoutine}
                onClearAllRoutines={clearAllRoutines}
              />
            } 
          />
          <Route 
            path={`/${AppRoute.DIET}`} 
            element={
              <DietPlanner 
                settings={settings} 
                diet={diet} 
                setDiet={setDiet} 
                dietPlans={dietPlans}
                setDietPlans={setDietPlans}
                stats={stats} 
                setStats={setStats} 
              />
            } 
          />
          <Route 
            path={`/${AppRoute.SETTINGS}`} 
            element={
              <Settings 
                settings={settings} 
                onUpdate={setSettings} 
                onResetRoutines={resetRoutines} 
                onClearHistory={clearHistory}
                onClearRoutines={clearAllRoutines}
                onClearDietPlans={clearAllDietPlans}
                onClearTasks={clearAllTasks}
                onClearDietLogs={clearAllDietLogs}
              />
            } 
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
