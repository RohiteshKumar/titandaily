
export enum TimerMode {
  STOPWATCH = 'stopwatch',
  ROUTINE = 'routine'
}

export enum AppRoute {
  SCHEDULE = 'schedule',
  ROUTINES = 'routines',
  DIET = 'diet',
  SETTINGS = 'settings'
}

export interface Lap {
  id: string;
  number: number;
  time: number;
  total: number;
}

export interface Task {
  id: string;
  time: string;
  description: string;
  isCompleted: boolean;
}

export interface DietEntry {
  id: string;
  time: string;
  description: string;
  isCompleted: boolean;
}

export interface NutritionalPlan {
  id: string;
  name: string;
  entries: { time: string; description: string }[];
}

export interface UserStats {
  weight: number; // kg
  height: number; // cm
}

export interface IntervalConfig {
  prepare: number;
  work: number;
  rest: number;
  rounds: number;
}

export interface WorkoutSession {
  id: string;
  date: string;
  type: TimerMode;
  duration: number;
  laps: Lap[];
  routineName?: string;
  segments?: WorkoutSegment[];
  intervalConfig?: IntervalConfig;
}

export interface WorkoutSegment {
  id: string;
  name: string;
  work: number;
  rest: number;
  sets: number;
}

export interface WorkoutRoutine {
  id: string;
  name: string;
  prepare: number;
  segments: WorkoutSegment[];
}

export interface AppSettings {
  hapticEnabled: boolean;
  soundEnabled: boolean;
  accentColor: string;
  timeFormat: 'MS' | 'SEC';
}
