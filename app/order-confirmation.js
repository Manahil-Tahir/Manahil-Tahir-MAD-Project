import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import EmptyState from '../components/EmptyState';
import SummaryRow from '../components/SummaryRow';
import StatusPill from '../components/StatusPill';
import { colors, spacing, radii } from '../constants/theme';
import { useOrders } from '../context/OrdersContext';
import { formatDateTime, formatPrice } from '../services/cartLogic';

export default function OrderConfirmationScreen() {
  const { orderId } = useLocalSearchParams();
  const router = useRouter();
  const { getOrder } = useOrders();
  const order = getOrder(Array.isArray(orderId) ? orderId[0] : orderId);

  if (!order) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Order not found" message="We could not find this order on this phone." />
        <Pressable style={styles.primaryBtn} onPress={() => router.replace('/store')}>
          <Text style={styles.primaryBtnText}>Back to store</Text>
        </Pressable>
      </View>
    );
  }

  const t = order.totals;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Ionicons name="checkmark-circle" size={72} color={colors.success} />
        <Text style={styles.title}>Thank you, {order.customer.name.split(' ')[0]}!</Text>
        <Text style={styles.sub}>Your order has been placed.</Text>
        <View style={styles.idBox}>
          <Text style={styles.idLabel}>Order ID</Text>
          <Text style={styles.id}>{order.id}</Text>
        </View>
        <StatusPill status={order.status} />
        <Text style={styles.date}>{formatDateTime(order.createdAt)}</Text>
      </View>

      <View style={styles.demoNote}>
        <Ionicons name="information-circle" size={18} color={colors.secondary} />
        <Text style={styles.demoText}>
          Your order has been saved on this device. Payment status: {order.payment.status || 'Pay on delivery'}. Bank transfers are not automatically verified by this app.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Items</Text>
        {order.lines.map((l) => (
          <SummaryRow key={l.productId} label={`${l.name} x ${l.quantity}`} value={formatPrice(l.lineTotal)} />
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

      {order.giftDetails && (order.giftDetails.recipient || order.giftDetails.message) && <View style={styles.card}><Text style={styles.cardTitle}>Gift details</Text>{!!order.giftDetails.recipient && <Text style={styles.line}>For: {order.giftDetails.recipient}</Text>}{!!order.giftDetails.message && <Text style={styles.line}>Message: {order.giftDetails.message}</Text>}</View>}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Delivery and payment</Text>
        <Text style={styles.line}>{order.customer.name} - {order.customer.phone}</Text>
        <Text style={styles.line}>{order.customer.address}, {order.customer.city}</Text>
        {!!order.customer.deliveryNotes && <Text style={styles.note}>Note: {order.customer.deliveryNotes}</Text>}
        <Text style={[styles.line, { marginTop: spacing.sm }]}>
          Payment: {order.payment.label}
        </Text>
      </View>

      <Pressable style={styles.secondaryBtn} onPress={() => router.push({ pathname: '/track-order', params: { orderId: order.id } })}>
        <Text style={styles.secondaryBtnText}>Track my order</Text>
      </Pressable>
      <Pressable style={styles.primaryBtn} onPress={() => router.replace(`/order/${order.id}`)}>
        <Text style={styles.primaryBtnText}>View order details</Text>
      </Pressable>
      <Pressable style={styles.secondaryBtn} onPress={() => router.replace('/store')}>
        <Text style={styles.secondaryBtnText}>Continue shopping</Text>
      </Pressable>
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  hero: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  sub: { fontSize: 14, color: colors.textSecondary },
  idBox: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.sm },
  idLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '700' },
  id: { fontSize: 18, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  date: { fontSize: 12, color: colors.textSecondary },
  demoNote: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.card, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border },
  demoText: { flex: 1, fontSize: 12, color: colors.textSecondary, lineHeight: 17 },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginTop: spacing.lg },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  line: { fontSize: 13, color: colors.text, marginTop: 2 },
  note: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  primaryBtn: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.lg, marginTop: spacing.xl },
  primaryBtnText: { color: colors.white, fontSize: 15, fontWeight: '800' },
  secondaryBtn: { alignItems: 'center', borderRadius: radii.pill, paddingVertical: spacing.md + 2, marginTop: spacing.md, borderWidth: 1.5, borderColor: colors.primary, backgroundColor: colors.card },
  secondaryBtnText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});
