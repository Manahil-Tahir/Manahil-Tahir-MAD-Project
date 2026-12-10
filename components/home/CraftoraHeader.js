import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii } from '../../constants/theme';

const GOLD = '#C4A46C';

// Put this inside a SafeAreaView (edges=['top']) so it never overlaps the status bar.
export default function CraftoraHeader({ onMenuPress }) {
  const { width } = useWindowDimensions();
  const nameSize = width < 360 ? 24 : 28;
  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Ionicons name="brush" size={20} color={GOLD} />
        </View>
        <View style={styles.textWrap}>
          <Text style={[styles.name, { fontSize: nameSize }]} numberOfLines={1}>Craftora</Text>
          <Text style={styles.tagline} numberOfLines={1}>Shop It. Create It. Love It.</Text>
        </View>
      </View>
      <Pressable
        onPress={onMenuPress}
        style={({ pressed }) => [styles.menuBtn, pressed && { opacity: 0.7 }]}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Open navigation menu"
      >
        <Ionicons name="menu" size={26} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  brand: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: spacing.md },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textWrap: { flexShrink: 1 },
  name: { fontWeight: '800', color: colors.primary, letterSpacing: 0.4 },
  tagline: { fontSize: 11, fontWeight: '500', letterSpacing: 0.8, color: colors.textSecondary, marginTop: 1 },
  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
