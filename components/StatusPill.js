import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radii } from '../constants/theme';

export default function StatusPill({ status }) {
  const done = status === 'Delivered';
  const cancelled = status === 'Cancelled';
  return (
    <View style={[styles.pill, done ? styles.done : cancelled ? styles.cancelled : styles.active]}>
      <Text style={[styles.text, done || cancelled ? styles.doneText : styles.activeText]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { alignSelf: 'flex-start', borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: 3 },
  active: { backgroundColor: colors.primary },
  done: { backgroundColor: colors.success },
  cancelled: { backgroundColor: colors.danger },
  text: { fontSize: 11, fontWeight: '800' },
  activeText: { color: colors.white },
  doneText: { color: colors.white },
});
