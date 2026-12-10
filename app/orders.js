import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import EmptyState from '../components/EmptyState';
import StatusPill from '../components/StatusPill';
import { colors, radii, shadows, spacing } from '../constants/theme';
import { useOrders } from '../context/OrdersContext';
import { formatDateTime, formatPrice } from '../services/cartLogic';

export default function OrdersScreen() {
  const router = useRouter();
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="receipt-outline" title="No orders yet" message="Your placed orders will appear here." />
        <Pressable style={styles.btn} onPress={() => router.push('/store')}>
          <Text style={styles.btnText}>Start shopping</Text>
        </Pressable>
        <View style={{ height: spacing.xxl }} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      data={orders}
      keyExtractor={(o) => o.id}
      contentContainerStyle={styles.content}
      ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      ListFooterComponent={<Text style={styles.footer}>Your order history is saved on this device.</Text>}
      renderItem={({ item }) => {
        const qty = item.lines.reduce((s, l) => s + l.quantity, 0);
        return (
          <Pressable style={styles.card} onPress={() => router.push(`/order/${item.id}`)}>
            <View style={styles.rowTop}>
              <Text style={styles.id}>{item.id}</Text>
              <StatusPill status={item.status} />
            </View>
            <Text style={styles.date}>{formatDateTime(item.createdAt)}</Text>
            <Text style={styles.items} numberOfLines={2}>
              {item.lines.map((l) => `${l.name} x ${l.quantity}`).join(', ')}
            </Text>
            <View style={styles.rowBottom}>
              <Text style={styles.meta}>{qty} item{qty === 1 ? '' : 's'} - {item.payment.label}</Text>
              <Text style={styles.total}>{formatPrice(item.totals.grandTotal)}</Text>
            </View>
            <View style={styles.actions}>
              <Pressable style={styles.trackButton} onPress={() => router.push({ pathname: '/track-order', params: { orderId: item.id } })}>
                <Ionicons name="navigate-outline" size={15} color={colors.primary} />
                <Text style={styles.trackButtonText}>Track order</Text>
              </Pressable>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </View>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, ...shadows.card },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: spacing.xl },
  id: { fontSize: 14, fontWeight: '800', color: colors.primary, letterSpacing: 0.5 },
  date: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  items: { fontSize: 13, color: colors.text, marginTop: spacing.sm },
  rowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.sm },
  meta: { fontSize: 11, color: colors.textSecondary, flex: 1, paddingRight: spacing.sm },
  total: { fontSize: 15, fontWeight: '800', color: colors.primary },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.md },
  trackButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: radii.pill, backgroundColor: colors.background },
  trackButtonText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  footer: { textAlign: 'center', fontSize: 11, color: colors.textSecondary, marginTop: spacing.lg },
  btn: { alignSelf: 'center', backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.xxl, paddingVertical: spacing.md },
  btnText: { color: colors.white, fontWeight: '800' },
});