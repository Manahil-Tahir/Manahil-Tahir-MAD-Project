import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../constants/theme';

export default function GlobalHeader({ onMenuPress }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top, height: 64 + insets.top }]}>
      <Pressable
        style={styles.brand}
        onPress={() => router.replace('/(tabs)')}
        accessibilityRole="button"
        accessibilityLabel="Go to Craftora home"
      >
        <View style={styles.logo}>
          <Ionicons name="brush" size={20} color="#C4A46C" />
        </View>
        <View style={styles.brandText}>
          <Text style={[styles.name, width < 360 && styles.nameCompact]}>Craftora</Text>
          <Text style={[styles.tagline, width < 360 && styles.taglineCompact]} numberOfLines={1}>Shop It. Create It. Love It.</Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onMenuPress}
        style={({ pressed }) => [styles.menu, pressed && styles.pressed]}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Open navigation menu"
      >
        <Ionicons name="menu" size={25} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: 7,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  brand: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 11 },
  logo: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  brandText: { justifyContent: 'center' },
  name: {
    fontFamily: 'GreatVibes_400Regular',
    fontSize: 34,
    lineHeight: 38,
    color: colors.primary,
    includeFontPadding: false,
  },
  nameCompact: { fontSize: 29, lineHeight: 33 },
  taglineCompact: { fontSize: 9, letterSpacing: 0.3 },
  tagline: { fontSize: 10, letterSpacing: 0.65, color: colors.textSecondary, marginTop: -1 },
  menu: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
});
