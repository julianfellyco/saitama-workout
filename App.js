import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  StatusBar,
  AppState,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { theme, EXERCISES } from './src/theme';
import { loadState, saveState, addReps, resetToday, helpers } from './src/storage';
import ExerciseCard from './src/components/ExerciseCard';
import DayHeader from './src/components/DayHeader';

export default function App() {
  const [state, setState] = useState(null);

  useEffect(() => {
    loadState().then(setState);
  }, []);

  useEffect(() => {
    if (!state) return;
    saveState(state);
  }, [state]);

  // Rollover when app comes back from background and date changed
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') {
        loadState().then(setState);
      }
    });
    return () => sub.remove();
  }, []);

  const onBump = useCallback((id, delta) => {
    setState((prev) => {
      if (!prev) return prev;
      const wasDone = EXERCISES.every((e) => (prev.reps[e.id] || 0) >= e.goal);
      const next = addReps(prev, id, delta);
      const isDone = EXERCISES.every((e) => (next.reps[e.id] || 0) >= e.goal);
      if (!wasDone && isDone) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return next;
    });
  }, []);

  const onReset = useCallback(() => {
    Alert.alert(
      'Reset today?',
      'This clears today’s reps. Streak is kept.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => setState((p) => (p ? resetToday(p) : p)),
        },
      ]
    );
  }, []);

  const totalProgress = useMemo(() => {
    if (!state) return 0;
    const totalGoal = EXERCISES.reduce((s, e) => s + e.goal, 0);
    const totalDone = EXERCISES.reduce(
      (s, e) => s + Math.min(e.goal, state.reps[e.id] || 0),
      0
    );
    return totalDone / totalGoal;
  }, [state]);

  const allDone = useMemo(
    () => state && EXERCISES.every((e) => (state.reps[e.id] || 0) >= e.goal),
    [state]
  );

  if (!state) {
    return (
      <SafeAreaProvider>
        <View style={[styles.root, { justifyContent: 'center', alignItems: 'center' }]}>
          <StatusBar barStyle="light-content" />
          <Text style={{ color: theme.inkDim }}>Loading…</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <DayHeader
            totalProgress={totalProgress}
            streak={state.streak || 0}
            allDone={allDone}
          />

          <View style={styles.list}>
            {EXERCISES.map((e) => (
              <ExerciseCard
                key={e.id}
                exercise={e}
                count={state.reps[e.id] || 0}
                onChange={(d) => onBump(e.id, d)}
              />
            ))}
          </View>

          {allDone ? (
            <View style={styles.quoteBox}>
              <Text style={styles.quoteHero}>OK.</Text>
              <Text style={styles.quoteSub}>
                100 push-ups, 100 sit-ups, 100 squats. Every. Single. Day.
              </Text>
            </View>
          ) : (
            <View style={styles.quoteBox}>
              <Text style={styles.quote}>
                “The only way to truly become strong is to train your body and mind.”
              </Text>
              <Text style={styles.quoteAttr}>— Saitama</Text>
            </View>
          )}

          <Pressable onPress={onReset} style={styles.resetBtn}>
            <Text style={styles.resetTxt}>Reset today</Text>
          </Pressable>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: 24 },
  list: { paddingHorizontal: 16 },
  quoteBox: {
    marginTop: 18,
    marginHorizontal: 16,
    padding: 22,
    backgroundColor: theme.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.line,
  },
  quote: {
    color: theme.inkDim,
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  quoteAttr: {
    marginTop: 10,
    color: theme.inkFaint,
    fontSize: 12,
    letterSpacing: 1,
  },
  quoteHero: {
    color: theme.accent,
    fontSize: 48,
    fontWeight: '700',
    letterSpacing: -1,
  },
  quoteSub: {
    marginTop: 8,
    color: theme.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  resetBtn: {
    alignSelf: 'center',
    marginTop: 28,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  resetTxt: {
    color: theme.inkFaint,
    fontSize: 13,
    letterSpacing: 1,
  },
});
