import { useEffect, useRef } from 'react';
import { View, Animated, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadows } from '../constants/theme';

export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Search stationery, tutorials, kits',
}) {
  const focus = useRef(new Animated.Value(0)).current;
  const clear = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(clear, { toValue: value ? 1 : 0, duration: 160, useNativeDriver: true }).start();
  }, [value, clear]);

  const setFocus = (v) => Animated.timing(focus, { toValue: v, duration: 200, useNativeDriver: false }).start();
  const borderColor = focus.interpolate({ inputRange: [0, 1], outputRange: [colors.border, colors.primary] });
  const borderWidth = focus.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] });

  return (
    <Animated.View style={[styles.wrap, { borderColor, borderWidth }]}>
      <Ionicons name="search-outline" size={20} color={colors.textSecondary} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        onFocus={() => setFocus(1)}
        onBlur={() => setFocus(0)}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        returnKeyType="search"
        autoCorrect={false}
      />
      <Animated.View
        pointerEvents={value ? 'auto' : 'none'}
        style={{ opacity: clear, transform: [{ scale: clear.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }}
      >
        <Pressable onPress={() => onChangeText('')} hitSlop={10}>
          <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    height: 48,
    ...shadows.card,
  },
  input: { flex: 1, marginHorizontal: spacing.sm, fontSize: 14, color: colors.text },
});
