import AsyncStorage from '@react-native-async-storage/async-storage';
import { EXERCISES } from './theme';

const KEY = 'saitama:v1';

const todayKey = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const emptyDay = () =>
  EXERCISES.reduce((acc, e) => ({ ...acc, [e.id]: 0 }), {});

const defaultState = () => ({
  current: todayKey(),
  reps: emptyDay(),
  streak: 0,
  lastCompleted: null,
  history: {},
});

export async function loadState() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return rollover(parsed);
  } catch {
    return defaultState();
  }
}

export async function saveState(state) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

const isDayComplete = (reps) =>
  EXERCISES.every((e) => (reps[e.id] || 0) >= e.goal);

const yesterdayKey = (todayStr) => {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return todayKey(dt);
};

function rollover(state) {
  const t = todayKey();
  if (state.current === t) return state;

  const yesterdayWasComplete = isDayComplete(state.reps);
  const history = { ...(state.history || {}) };
  history[state.current] = state.reps;

  let streak = state.streak || 0;
  if (yesterdayWasComplete && state.lastCompleted === state.current) {
    // already counted
  } else if (yesterdayWasComplete) {
    streak = streak + 1;
  } else {
    streak = 0;
  }

  return {
    ...state,
    current: t,
    reps: emptyDay(),
    history,
    streak,
  };
}

export function addReps(state, id, delta) {
  const next = Math.max(0, (state.reps[id] || 0) + delta);
  const reps = { ...state.reps, [id]: next };
  const justCompleted =
    isDayComplete(reps) && state.lastCompleted !== state.current;
  return {
    ...state,
    reps,
    lastCompleted: justCompleted ? state.current : state.lastCompleted,
    streak: justCompleted ? (state.streak || 0) + 1 : state.streak,
  };
}

export function resetToday(state) {
  return { ...state, reps: emptyDay(), lastCompleted: null };
}

export const helpers = { todayKey, isDayComplete };
