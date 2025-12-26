
import { WorkoutRoutine, IntervalConfig, Task, DietEntry, UserStats, NutritionalPlan } from './types';

export const ACCENT_COLORS = {
  TITAN_GREEN: '#CCFF00',
  CRIMSON: '#FF3B30',
  AZURE: '#007AFF',
  ORANGE: '#FF9500',
  PURPLE: '#AF52DE'
};

export const DEFAULT_TASKS: Task[] = [
  { id: 't1', time: '07:00', description: 'Wake Up & Hydrate', isCompleted: false },
  { id: 't2', time: '07:30', description: 'Morning Mobility', isCompleted: false },
  { id: 't3', time: '08:30', description: 'Deep Work Session', isCompleted: false },
  { id: 't4', time: '12:00', description: 'Post-Workout Meal', isCompleted: false }
];

export const DEFAULT_DIET: DietEntry[] = [
  { id: 'd1', time: '08:00', description: 'Oatmeal with Berries', isCompleted: false },
  { id: 'd2', time: '13:00', description: 'Grilled Chicken Salad', isCompleted: false },
  { id: 'd3', time: '16:00', description: 'Protein Shake & Nuts', isCompleted: false },
  { id: 'd4', time: '19:30', description: 'Salmon & Steamed Veggies', isCompleted: false }
];

export const DEFAULT_NUTRITIONAL_PLANS: NutritionalPlan[] = [
  {
    id: 'plan-1',
    name: 'Standard Clean Bulk',
    entries: [
      { time: '07:00', description: '6 Egg Whites, 1 Whole Egg, Oats' },
      { time: '10:00', description: 'Protein Shake, Almonds' },
      { time: '13:00', description: 'Chicken Breast, Brown Rice, Broccoli' },
      { time: '16:00', description: 'Greek Yogurt, Blueberries' },
      { time: '19:00', description: 'Salmon, Sweet Potato, Asparagus' }
    ]
  },
  {
    id: 'plan-2',
    name: 'Keto Maintenance',
    entries: [
      { time: '08:00', description: 'Bulletproof Coffee, Avocado' },
      { time: '13:00', description: 'Steak with Spinach and Butter' },
      { time: '18:00', description: 'Baked Cod with Olive Oil and Greens' }
    ]
  }
];

export const DEFAULT_STATS: UserStats = {
  weight: 75,
  height: 180
};

export const INTERVAL_PRESETS: Record<string, IntervalConfig> = {
  TABATA: { prepare: 10, work: 20, rest: 10, rounds: 8 },
  HIIT: { prepare: 15, work: 45, rest: 15, rounds: 10 },
  BOXING: { prepare: 60, work: 180, rest: 60, rounds: 12 }
};

export const DEFAULT_ROUTINES: WorkoutRoutine[] = [
  { 
    id: '1', 
    name: 'Morning Circuit', 
    prepare: 10,
    segments: [
      { id: 's1', name: 'Pushups', work: 30, rest: 10, sets: 3 },
      { id: 's2', name: 'Squats', work: 40, rest: 15, sets: 5 }
    ]
  },
  { 
    id: '2', 
    name: 'Tabata Burn', 
    prepare: 15,
    segments: [
      { id: 's3', name: 'High Intensity', work: 20, rest: 10, sets: 8 }
    ]
  }
];

export const STORAGE_KEYS = {
  HISTORY: 'titan_workout_history',
  SETTINGS: 'titan_app_settings',
  ROUTINES: 'titan_workout_routines',
  TASKS: 'titan_daily_tasks',
  DIET: 'titan_diet_entries',
  DIET_PLANS: 'titan_diet_plans',
  STATS: 'titan_user_stats'
};
