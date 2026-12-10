import { useMemo, useState } from 'react';
import { ScrollView, View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import AppImage from '../../components/AppImage';
import EmptyState from '../../components/EmptyState';
import QuantityStepper from '../../components/QuantityStepper';
import { colors, spacing, radii } from '../../constants/theme';
import { getTutorial, resolveMaterials } from '../../data/tutorials';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../services/cartLogic';
import { describeAddResults } from '../../services/addSummary';
import { setLastShoppingRoute } from '../../services/navigationMemory';

export default function ShopCraftScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, addMany } = useCart();
  const tutorial = getTutorial(Array.isArray(id) ? id[0] : id);
  if (tutorial) setLastShoppingRoute(`/shop-craft/${tutorial.id}`);
  const [selected, setSelected] = useState({}); // productId -> true/false (default true)
  const [qtyMap, setQtyMap] = useState({}); // productId -> chosen quantity

  const rows = useMemo(() => {
    if (!tutorial) return [];
    return resolveMaterials(tutorial).map((m) => {
      if (m.kind !== 'product') return m;
      const p = m.product;
      const entry = items.find((i) => i.productId === p.id);
      const inCart = entry ? entry.quantity : 0;
      const remaining = Math.max(0, p.stock - inCart);
      const state = p.stock <= 0 ? 'out' : remaining <= 0 ? 'maxed' : 'ok';
      const wanted = qtyMap[p.id] !== undefined ? qtyMap[p.id] : m.quantity;
      const qty = Math.min(Math.max(wanted, 1), Math.max(remaining, 1));
      const isSelected = state === 'ok' && (selected[p.id] !== undefined ? selected[p.id] : true);
      return { ...m, inCart, remaining, state, qty, isSelected };
    });
  }, [tutorial, items, selected, qtyMap]);

  if (!tutorial) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Tutorial not found" message="We could not find this craft." />
      </View>
    );
  }

  const productRows = rows.filter((r) => r.kind === 'product');
  const selectable = productRows.filter((r) => r.state === 'ok');
  const chosen = productRows.filter((r) => r.isSelected);
  const total = chosen.reduce((s, r) => s + r.product.price * r.qty, 0);
  const unitCount = chosen.reduce((s, r) => s + r.qty, 0);
  const allSelected = selectable.length > 0 && selectable.every((r) => r.isSelected);
  const others = rows.filter((r) => r.kind !== 'product');

  const toggleAll = () => {
    const next = { ...selected };
    selectable.forEach((r) => { next[r.product.id] = !allSelected; });
    setSelected(next);
  };

  const onAdd = () => {
    if (chosen.length === 0) return;
    const res = addMany(chosen.map((r) => ({ productId: r.product.id, quantity: r.qty })));
    const addedIds = res.results.filter((r) => r.added > 0).map((r) => r.productId);
    setSelected((prev) => {
      const n = { ...prev };
      addedIds.forEach((pid) => { n[pid] = false; });
      return n;
    });
    setQtyMap({});
    const buttons = [{ text: 'Keep shopping' }, { text: 'View cart', onPress: () => router.push({ pathname: '/cart', params: { returnTo: `/shop-craft/${tutorial.id}` } }) }];
    if (res.addedTotal === 0) {
      Alert.alert('Nothing was added', describeAddResults(res.results), buttons);
    } else {
      Alert.alert('Added to cart', describeAddResults(res.results), buttons);
    }
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Shop This Craft' }} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>{tutorial.title}</Text>
        <Text style={styles.sub}>Choose the materials you need. Items you already have in your cart are merged, never duplicated.</Text>

        <View style={styles.selectRow}>
          <Text style={styles.selectInfo}>{chosen.length} of {selectable.length} available selected</Text>
          {selectable.length > 0 && (
            <Pressable onPress={toggleAll} hitSlop={8}>
              <Text style={styles.selectAll}>{allSelected ? 'Clear selection' : 'Select all available'}</Text>
            </Pressable>
          )}
        </View>

        {productRows.map((r) => {
          const p = r.product;
          const disabled = r.state !== 'ok';
          let stockText = 'In stock';
          let stockColor = colors.success;
          if (r.state === 'out') { stockText = 'Out of stock - cannot be added'; stockColor = colors.danger; }
          else if (r.state === 'maxed') { stockText = `Maximum already in your cart (${r.inCart})`; stockColor = colors.danger; }
          else if (p.stock <= 10) { stockText = `Only ${p.stock} left in stock`; stockColor = colors.danger; }
          return (
            <View key={p.id} style={[styles.card, disabled && styles.cardDisabled]}>
              <Pressable
                disabled={disabled}
                onPress={() => setSelected((prev) => ({ ...prev, [p.id]: !r.isSelected }))}
                hitSlop={8}
                accessibilityLabel={`Select ${p.name}`}
              >
                <Ionicons
                  name={disabled ? 'close-circle-outline' : r.isSelected ? 'checkbox' : 'square-outline'}
                  size={26}
                  color={disabled ? colors.textSecondary : colors.primary}
                />
              </Pressable>
              <Pressable onPress={() => router.push(`/product/${p.id}`)}>
                <AppImage assetId={`img-${p.id}`} style={styles.thumb} />
              </Pressable>
              <View style={{ flex: 1 }}>
                <Text style={styles.name} numberOfLines={2}>{p.name}</Text>
                <Text style={styles.need}>Needed for this craft: {r.quantity}</Text>
                <Text style={styles.price}>{formatPrice(p.price)} each</Text>
                <Text style={[styles.stock, { color: stockColor }]}>{stockText}</Text>
                {r.state === 'ok' && r.inCart > 0 && (
                  <Text style={styles.inCart}>In your cart: {r.inCart} (you can add up to {r.remaining} more)</Text>
                )}
                {r.state === 'ok' && (
                  <View style={styles.bottomRow}>
                    <QuantityStepper
                      value={r.qty}
                      min={1}
                      max={r.remaining}
                      onChange={(q) => setQtyMap((prev) => ({ ...prev, [p.id]: q }))}
                    />
                    <Text style={styles.lineTotal}>{formatPrice(p.price * r.qty)}</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        {others.length > 0 && (
          <View>
            <Text style={styles.otherTitle}>Also needed (cannot be added to the cart)</Text>
            {others.map((m, i) => (
              <View key={i} style={styles.otherRow}>
                <Ionicons name={m.kind === 'missing' ? 'alert-circle-outline' : 'home-outline'} size={20} color={m.kind === 'missing' ? colors.danger : colors.textSecondary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.otherName}>{m.name} x {m.quantity}</Text>
                  <Text style={[styles.otherNote, m.kind === 'missing' && { color: colors.danger }]}>
                    {m.kind === 'missing' ? 'Not in the Craftora store yet - not added' : m.note}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
        <View style={{ height: 130 }} />
      </ScrollView>

      <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.md }]}>
        <View>
          <Text style={styles.barLabel}>Selected total ({unitCount} item{unitCount === 1 ? '' : 's'})</Text>
          <Text style={styles.barTotal}>{formatPrice(total)}</Text>
        </View>
        <Pressable style={[styles.addBtn, chosen.length === 0 && styles.addBtnDisabled]} disabled={chosen.length === 0} onPress={onAdd}>
          <Ionicons name="cart" size={18} color={colors.white} />
          <Text style={styles.addText}>Add Selected to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  heading: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 17 },
  selectRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: spacing.lg },
  selectInfo: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  selectAll: { fontSize: 13, fontWeight: '800', color: colors.primary },
  card: {
    flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, backgroundColor: colors.card, borderRadius: radii.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md,
  },
  cardDisabled: { opacity: 0.7 },
  thumb: { width: 70, height: 70 },
  name: { fontSize: 14, fontWeight: '700', color: colors.text },
  need: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  price: { fontSize: 12, fontWeight: '700', color: colors.primary, marginTop: 2 },
  stock: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  inCart: { fontSize: 11, color: colors.secondary, fontWeight: '600', marginTop: 2 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  lineTotal: { fontSize: 14, fontWeight: '800', color: colors.primary },
  otherTitle: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  otherRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center', paddingVertical: spacing.sm },
  otherName: { fontSize: 13, fontWeight: '600', color: colors.text },
  otherNote: { fontSize: 11, color: colors.textSecondary, marginTop: 1 },
  bar: {
    position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: spacing.lg, paddingTop: spacing.md,
  },
  barLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '600' },
  barTotal: { fontSize: 20, fontWeight: '800', color: colors.primary },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.lg, paddingVertical: spacing.md + 2 },
  addBtnDisabled: { backgroundColor: colors.textSecondary },
  addText: { color: colors.white, fontWeight: '800', fontSize: 13 },
});
