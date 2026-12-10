import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../constants/theme';
import { getKitAvailability } from '../data/kits';
import { BUNDLE_RULE, formatPrice } from '../services/cartLogic';
import AnimatedPressable from './AnimatedPressable';
import AppImage from './AppImage';

export default function KitCard({ kit, onPress, width }) {
  const avail = getKitAvailability(kit);
  const bundle = kit.itemsCount >= BUNDLE_RULE.minItems;
  return (
    <AnimatedPressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, width ? { width } : null, pressed && styles.pressed]}
    >
      <AppImage assetId={kit.imageId || `img-${kit.id}`} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>{kit.name}</Text>
        <Text style={styles.items}>{kit.itemsCount} items - {kit.level}</Text>
        <Text style={styles.price}>{formatPrice(kit.price)}</Text>
        <View style={styles.badges}>
          <View style={[styles.badge, avail.available ? styles.badgeOk : styles.badgeWarn]}>
            <Text style={[styles.badgeText, { color: avail.available ? colors.success : colors.danger }]}>
              {avail.available ? 'Available' : 'Limited stock'}
            </Text>
          </View>
          {bundle && (
            <View style={styles.badge}>
              <Text style={[styles.badgeText, { color: colors.secondary }]}>{BUNDLE_RULE.percent}% bundle</Text>
            </View>
          )}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border,
    overflow: 'hidden', ...shadows.card,
  },
  pressed: { opacity: 0.8 },
  image: { height: 130, borderRadius: 0 },
  body: { padding: spacing.md },
  name: { fontSize: 14, fontWeight: '700', color: colors.text, minHeight: 38 },
  items: { fontSize: 12, color: colors.textSecondary, marginTop: spacing.xs },
  price: { ...typography.price, marginTop: spacing.xs },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm },
  badge: { borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, paddingHorizontal: 8, paddingVertical: 2 },
  badgeOk: {},
  badgeWarn: { borderColor: colors.danger },
  badgeText: { fontSize: 10, fontWeight: '800' },
});
