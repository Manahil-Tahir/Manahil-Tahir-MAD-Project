import { ScrollView, View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import AppImage from '../../components/AppImage';
import EmptyState from '../../components/EmptyState';
import SummaryRow from '../../components/SummaryRow';
import { colors, spacing, radii, typography } from '../../constants/theme';
import { getKit, getKitAvailability } from '../../data/kits';
import { useCart } from '../../context/CartContext';
import { BUNDLE_RULE, calcTotals, formatPrice, getCartLines } from '../../services/cartLogic';
import { setLastShoppingRoute } from '../../services/navigationMemory';

export default function KitDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addKitToCart } = useCart();
  const kit = getKit(Array.isArray(id) ? id[0] : id);
  if (id) setLastShoppingRoute(`/kit/${Array.isArray(id) ? id[0] : id}`);

  if (!kit) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Kit not found" message="This kit is not available." />
      </View>
    );
  }

  const lines = getCartLines(kit.items);
  const totals = calcTotals(kit.items, '');
  const avail = getKitAvailability(kit);
  const eligible = kit.itemsCount >= BUNDLE_RULE.minItems;

  const onAdd = () => {
    if (!avail.available) {
      Alert.alert(
        'Kit not fully available',
        avail.shortages.map((s) => `- ${s.name}: needs ${s.needed}, only ${s.available} in stock`).join('\n')
      );
      return;
    }
    const res = addKitToCart(kit.id, 1);
    if (!res?.added) { Alert.alert('Kit already in cart limit', 'You can add up to 20 of this kit.'); return; }
    Alert.alert('Kit added to cart', `${kit.name} has been added as one complete kit. Total: ${formatPrice(kit.price)}.`, [
      { text: 'Keep shopping' },
      { text: 'View cart', onPress: () => router.push({ pathname: '/cart', params: { returnTo: `/kit/${kit.id}` } }) },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <AppImage assetId={kit.imageId} style={styles.image} />
      <Text style={styles.title}>{kit.name}</Text>
      <View style={styles.metaRow}>
        <View style={styles.badge}><Text style={styles.badgeText}>{kit.level}</Text></View>
        <Text style={styles.meta}>{kit.itemsCount} items</Text>
        <Text style={[styles.meta, { color: avail.available ? colors.success : colors.danger, fontWeight: '800' }]}>
          {avail.available ? 'Available' : 'Limited stock'}
        </Text>
      </View>
      <Text style={styles.desc}>{kit.description}</Text>

      <Text style={styles.section}>What is inside</Text>
      {lines.map((l) => (
        <Pressable key={l.product.id} style={styles.itemCard} onPress={() => router.push(`/product/${l.product.id}`)}>
          <AppImage assetId={`img-${l.product.id}`} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.itemName} numberOfLines={2}>{l.product.name}</Text>
            <Text style={styles.itemMeta}>{l.quantity} x {formatPrice(l.product.price)}</Text>
            <Text style={[styles.itemStock, { color: l.product.stock >= l.quantity ? colors.success : colors.danger }]}>
              {l.product.stock <= 0 ? 'Out of stock' : l.product.stock < l.quantity ? `Only ${l.product.stock} in stock` : 'In stock'}
            </Text>
          </View>
          <Text style={styles.itemTotal}>{formatPrice(l.lineTotal)}</Text>
        </Pressable>
      ))}

      <Text style={styles.section}>Price summary</Text>
      <View style={styles.card}>
        <SummaryRow label={`Kit price (${kit.itemsCount} items)`} value={formatPrice(totals.subtotal)} />
        {totals.discount ? (
          <SummaryRow label={`${totals.discount.label} - applied in your cart`} value={`- ${formatPrice(totals.discountAmount)}`} color={colors.success} />
        ) : (
          <SummaryRow label="Bundle discount" value="Not eligible" />
        )}
        <View style={styles.divider} />
        <SummaryRow label="You pay (before delivery)" value={formatPrice(totals.total)} bold />
      </View>
      <Text style={styles.rule}>
        Bundle rule: {BUNDLE_RULE.percent}% off when your cart has {BUNDLE_RULE.minItems} or more items.{' '}
        {eligible
          ? `This kit has ${kit.itemsCount} items, so it qualifies.`
          : `This kit has only ${kit.itemsCount} items, so it does not qualify on its own - add more items to your cart to get the discount.`}{' '}
        The student code (15%) and the bundle discount do not stack - the larger one applies.
      </Text>

      {!avail.available && (
        <View style={styles.warn}>
          <Text style={styles.warnTitle}>Not fully available right now</Text>
          {avail.shortages.map((s) => (
            <Text key={s.productId} style={styles.warnText}>- {s.name}: needs {s.needed}, only {s.available} in stock</Text>
          ))}
        </View>
      )}

      <Pressable style={[styles.btn, !avail.available && styles.btnDisabled]} disabled={!avail.available} onPress={onAdd}>
        <Ionicons name="cart-outline" size={20} color={colors.white} />
        <Text style={styles.btnText}>Add Kit to Cart - {formatPrice(kit.price)}</Text>
      </Pressable>
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  image: { height: 250, borderRadius: radii.xl },
  title: { ...typography.h1, marginTop: spacing.md },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm, flexWrap: 'wrap' },
  badge: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: 3 },
  badgeText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  meta: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  desc: { ...typography.body, color: colors.textSecondary, marginTop: spacing.md, lineHeight: 21 },
  section: { ...typography.h2, marginTop: spacing.xl, marginBottom: spacing.md },
  itemCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.card, borderRadius: radii.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md,
  },
  thumb: { width: 60, height: 60 },
  itemName: { fontSize: 13, fontWeight: '700', color: colors.text },
  itemMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  itemStock: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  itemTotal: { fontSize: 13, fontWeight: '800', color: colors.primary },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  rule: { fontSize: 11, color: colors.textSecondary, marginTop: spacing.sm, lineHeight: 16 },
  warn: { marginTop: spacing.lg, padding: spacing.md, backgroundColor: '#FBEAE6', borderRadius: radii.md, borderWidth: 1, borderColor: colors.danger },
  warnTitle: { fontWeight: '800', color: colors.danger, marginBottom: 4 },
  warnText: { fontSize: 12, color: colors.text, marginTop: 2 },
  btn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.primary,
    borderRadius: radii.pill, paddingVertical: spacing.lg, marginTop: spacing.xl,
  },
  btnDisabled: { backgroundColor: colors.textSecondary },
  btnText: { color: colors.white, fontSize: 15, fontWeight: '800' },
});
