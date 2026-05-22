import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const FMT = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
});

export default function DayHeader({ totalProgress, streak, allDone }) {
  const pct = Math.round(totalProgress * 100);
  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>DAILY ROUTINE</Text>
        {streak > 0 && (
          <View style={styles.streak}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakNum}>{streak}</Text>
          </View>
        )}
      </View>

      <Text style={styles.title}>
        {allDone ? (
          <>
            One Punch<Text style={styles.titleAccent}>.</Text>
          </>
        ) : (
          'Train.'
        )}
      </Text>

      <Text style={styles.date}>{FMT.format(new Date())}</Text>

      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${pct}%` }, allDone && styles.barDone]} />
      </View>
      <Text style={styles.barLabel}>
        {pct}% · {allDone ? 'mission complete' : 'keep going'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: {
    color: theme.accent,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '600',
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: theme.surface,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: theme.line,
  },
  streakIcon: { fontSize: 14 },
  streakNum: { color: theme.ink, fontWeight: '600', fontSize: 14 },
  title: {
    color: theme.ink,
    fontSize: 52,
    fontWeight: '300',
    marginTop: 18,
    letterSpacing: -1.5,
  },
  titleAccent: { color: theme.accent },
  date: {
    color: theme.inkFaint,
    fontSize: 14,
    marginTop: 6,
    marginBottom: 22,
  },
  barTrack: {
    height: 4,
    backgroundColor: theme.line,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: theme.accent,
    borderRadius: 2,
  },
  barDone: { backgroundColor: theme.done },
  barLabel: {
    marginTop: 10,
    color: theme.inkFaint,
    fontSize: 12,
    letterSpacing: 1,
  },
});
