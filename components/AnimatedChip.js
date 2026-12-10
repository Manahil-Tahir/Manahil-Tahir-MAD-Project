import { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import { colors, spacing, radii } from '../constants/theme';

// Filter / category chip whose background, border and text colour fade between states.
export default function AnimatedChip({ label, active, onPress }) {
  const a = useRef(new Animated.Value(active ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: active ? 1 : 0, duration: 200, useNativeDriver: false }).start();
  }, [active, a]);
  const bg = a.interpolate({ inputRange: [0, 1], outputRange: [colors.card, colors.primary] });
  const border = a.interpolate({ inputRange: [0, 1], outputRange: [colors.border, colors.primary] });
  const text = a.interpolate({ inputRange: [0, 1], outputRange: [colors.text, colors.white] });
  return (
    <AnimatedPressable onPress={onPress} scaleTo={0.94}>
      <Animated.View style={[styles.chip, { backgroundColor: bg, borderColor: border }]}>
        <Animated.Text style={[styles.text, { color: text }]}>{label}</Animated.Text>
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: spacing.md + 2, paddingVertical: spacing.sm, borderRadius: radii.pill, borderWidth: 1 },
  text: { fontSize: 12, fontWeight: '600' },
});
