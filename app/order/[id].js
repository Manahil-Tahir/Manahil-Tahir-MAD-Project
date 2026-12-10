import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import AppImage from '../../components/AppImage';
import EmptyState from '../../components/EmptyState';
import SummaryRow from '../../components/SummaryRow';
import StatusPill from '../../components/StatusPill';
import { colors, spacing, radii } from '../../constants/theme';
import { useOrders } from '../../context/OrdersContext';
import { formatDateTime, formatPrice } from '../../services/cartLogic';

export default function OrderDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getOrder } = useOrders();
  const order = getOrder(Array.isArray(id) ? id[0] : id);

  if (!order) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Order not found" message="This order is not saved on this phone." />
      </View>
    );
  }

  const t = order.totals;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <View style={styles.rowTop}>
          <Text style={styles.id}>{order.id}</Text>
          <StatusPill status={order.status} />
        </View>
        <Text style={styles.date}>Placed on {formatDateTime(order.createdAt)}</Text>
        <Text style={styles.note}>Follow the saved progress of this order.</Text>
        <Pressable style={styles.trackButton} onPress={() => router.push({ pathname: '/track-order', params: { orderId: order.id } })}>
          <Ionicons name="navigate-outline" size={17} color={colors.white} />
          <Text style={styles.trackButtonText}>Track my order</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Products</Text>
        {order.lines.map((l) => (
          <View key={l.productId} style={styles.lineRow}>
            <AppImage assetId={`img-${l.productId}`} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.lineName} numberOfLines={2}>{l.name}</Text>
              <Text style={styles.lineMeta}>{l.quantity} x {formatPrice(l.unitPrice)}</Text>
            </View>
            <Text style={styles.lineTotal}>{formatPrice(l.lineTotal)}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <SummaryRow label="Subtotal" value={formatPrice(t.subtotal)} />
        {t.discountAmount > 0 && (
          <SummaryRow label={t.discountLabel} value={`- ${formatPrice(t.discountAmount)}`} color={colors.success} />
        )}
        <SummaryRow label="Delivery" value={t.deliveryCharge === 0 ? 'Free' : formatPrice(t.deliveryCharge)} />
        <View style={styles.divider} />
        <SummaryRow label="Total" value={formatPrice(t.grandTotal)} bold />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Payment</Text>
        <Text style={styles.text}>{order.payment.label} · {order.payment.status || 'Pay on delivery'}</Text>
      </View>

      {order.giftDetails && (order.giftDetails.recipient || order.giftDetails.message) && <View style={styles.card}><Text style={styles.cardTitle}>Gift details</Text>{!!order.giftDetails.recipient && <Text style={styles.text}>For: {order.giftDetails.recipient}</Text>}{!!order.giftDetails.message && <Text style={styles.text}>Message: {order.giftDetails.message}</Text>}</View>}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Delivery details</Text>
        <Text style={styles.text}>{order.customer.name}</Text>
        <Text style={styles.text}>{order.customer.phone}</Text>
        <Text style={styles.text}>{order.customer.address}, {order.customer.city}</Text>
        {!!order.customer.deliveryNotes && <Text style={styles.note}>Note: {order.customer.deliveryNotes}</Text>}
        {order.payment.transferInfo && <Text style={styles.note}>Transfer reference: {order.payment.transferInfo.transactionReference}
Sender: {order.payment.transferInfo.senderName} · {order.payment.transferInfo.senderBank}</Text>}
      </View>
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  id: { fontSize: 16, fontWeight: '800', color: colors.primary, letterSpacing: 0.5 },
  date: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  note: { fontSize: 11, color: colors.textSecondary, marginTop: 6, lineHeight: 16 },
  trackButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md, marginTop: spacing.md },
  trackButtonText: { color: colors.white, fontSize: 13, fontWeight: '800' },
  lineRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  thumb: { width: 54, height: 54 },
  lineName: { fontSize: 13, fontWeight: '700', color: colors.text },
  lineMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  lineTotal: { fontSize: 13, fontWeight: '800', color: colors.primary },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  text: { fontSize: 13, color: colors.text, marginTop: 2 },
});
