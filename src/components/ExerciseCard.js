import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme';
import CircleProgress from './CircleProgress';

export default function ExerciseCard({ exercise, count, onChange }) {
  const progress = count / exercise.goal;
  const done = count >= exercise.goal;
  const color = done ? theme.done : theme.accent;

  const bump = (delta) => {
    if (delta > 0) {
      Haptics.impactAsync(
        delta >= 10 ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light
      );
    } else {
      Haptics.selectionAsync();
    }
    onChange(delta);
  };

  return (
    <View style={[styles.card, done && styles.cardDone]}>
      <View style={styles.row}>
        <CircleProgress size={84} stroke={7} progress={progress} color={color}>
          <Text style={styles.emoji}>{exercise.emoji}</Text>
        </CircleProgress>

        <View style={styles.info}>
          <Text style={styles.name}>{exercise.name}</Text>
          <Text style={styles.count}>
            <Text style={[styles.countNum, { color }]}>{count}</Text>
            <Text style={styles.countGoal}> / {exercise.goal}</Text>
          </Text>
          {done && <Text style={styles.doneLabel}>COMPLETE</Text>}
        </View>
      </View>

      <View style={styles.buttons}>
        <Pressable
          onPress={() => bump(-1)}
          style={({ pressed }) => [styles.btn, styles.btnSm, pressed && styles.pressed]}
        >
          <Text style={styles.btnTxt}>−1</Text>
        </Pressable>
        <Pressable
          onPress={() => bump(1)}
          style={({ pressed }) => [styles.btn, styles.btnPrimary, pressed && styles.pressed]}
        >
          <Text style={[styles.btnTxt, styles.btnTxtPrimary]}>+1</Text>
        </Pressable>
        <Pressable
          onPress={() => bump(10)}
          style={({ pressed }) => [styles.btn, styles.btnSecondary, pressed && styles.pressed]}
        >
          <Text style={styles.btnTxt}>+10</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: theme.line,
  },
  cardDone: {
    borderColor: theme.done,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  emoji: { fontSize: 30 },
  info: { flex: 1 },
  name: {
    color: theme.ink,
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 4,
  },
  count: { fontSize: 28, fontWeight: '300' },
  countNum: { fontSize: 36, fontWeight: '500' },
  countGoal: { color: theme.inkFaint, fontSize: 20 },
  doneLabel: {
    marginTop: 4,
    color: theme.done,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '600',
  },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 18 },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: theme.surfaceHi,
    borderWidth: 1,
    borderColor: theme.line,
  },
  btnSm: { flex: 0.7 },
  btnPrimary: {
    flex: 1.4,
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  btnSecondary: {
    backgroundColor: theme.surfaceHi,
  },
  btnTxt: { color: theme.ink, fontSize: 16, fontWeight: '500' },
  btnTxtPrimary: { color: theme.bg, fontWeight: '700' },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
});
