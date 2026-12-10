import { View, Text, FlatList, Pressable, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import AppImage from '../components/AppImage';
import EmptyState from '../components/EmptyState';
import { colors, spacing, radii, shadows } from '../constants/theme';
import { getProduct } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../services/cartLogic';
import { describeAddResults } from '../services/addSummary';

export default function WishlistScreen() {
  const router = useRouter();
  const { ids, toggle } = useWishlist();
  const { addMany } = useCart();
  const products = ids.map(getProduct).filter(Boolean);
  const available = products.filter((p) => p.stock > 0);

  const addEntries = (entries, title) => {
    const res = addMany(entries);
    Alert.alert(res.addedTotal > 0 ? title : 'Nothing was added', describeAddResults(res.results), [
      { text: 'Keep browsing' },
      { text: 'View cart', onPress: () => router.push('/cart') },
    ]);
  };

  if (products.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="heart-outline" title="Your wishlist is empty" message="Tap the heart on a product to save it here." />
        <Pressable style={styles.browseBtn} onPress={() => router.push('/store')}>
          <Text style={styles.browseText}>Browse the store</Text>
        </Pressable>
        <View style={{ height: spacing.xxl }} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      data={products}
      keyExtractor={(p) => p.id}
      contentContainerStyle={styles.content}
      ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      ListHeaderComponent={
        <View style={styles.headRow}>
          <Text style={styles.count}>{products.length} saved item{products.length === 1 ? '' : 's'}</Text>
          {available.length > 0 && (
            <Pressable onPress={() => addEntries(available.map((p) => ({ productId: p.id, quantity: 1 })), 'Added to cart')}>
              <Text style={styles.addAll}>Add all available to cart</Text>
            </Pressable>
          )}
        </View>
      }
      renderItem={({ item: p }) => {
        const out = p.stock <= 0;
        return (
          <View style={styles.card}>
            <Pressable onPress={() => router.push(`/product/${p.id}`)}>
              <AppImage assetId={`img-${p.id}`} style={styles.thumb} />
            </Pressable>
            <View style={{ flex: 1 }}>
              <Pressable onPress={() => router.push(`/product/${p.id}`)}>
                <Text style={styles.name} numberOfLines={2}>{p.name}</Text>
              </Pressable>
              <Text style={styles.price}>{formatPrice(p.price)}</Text>
              <Text style={[styles.stock, { color: out ? colors.danger : colors.success }]}>
                {out ? 'Out of stock' : p.stock <= 10 ? `Only ${p.stock} left` : 'In stock'}
              </Text>
              <View style={styles.actions}>
                <Pressable
                  style={[styles.cartBtn, out && styles.cartBtnDisabled]}
                  disabled={out}
                  onPress={() => addEntries([{ productId: p.id, quantity: 1 }], 'Added to cart')}
                >
                  <Ionicons name="cart-outline" size={16} color={colors.white} />
                  <Text style={styles.cartText}>Add to Cart</Text>
                </Pressable>
                <Pressable style={styles.removeBtn} onPress={() => toggle(p.id)} hitSlop={6} accessibilityLabel={`Remove ${p.name}`}>
                  <Ionicons name="heart-dislike-outline" size={18} color={colors.danger} />
                </Pressable>
              </View>
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  count: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  addAll: { fontSize: 13, fontWeight: '800', color: colors.primary },
  card: {
    flexDirection: 'row', gap: spacing.md, backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, ...shadows.card,
  },
  thumb: { width: 92, height: 92 },
  name: { fontSize: 14, fontWeight: '700', color: colors.text },
  price: { fontSize: 15, fontWeight: '800', color: colors.primary, marginTop: 2 },
  stock: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  cartBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.sm + 2 },
  cartBtnDisabled: { backgroundColor: colors.textSecondary },
  cartText: { color: colors.white, fontWeight: '800', fontSize: 12 },
  removeBtn: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: colors.danger, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  browseBtn: { alignSelf: 'center', backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.xxl, paddingVertical: spacing.md },
  browseText: { color: colors.white, fontWeight: '800' },
});
