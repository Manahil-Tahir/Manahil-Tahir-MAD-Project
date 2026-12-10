import { useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import EmptyState from '../components/EmptyState';
import StatusPill from '../components/StatusPill';
import { colors, spacing, radii, shadows } from '../constants/theme';
import { useOrders } from '../context/OrdersContext';
import { formatDateTime } from '../services/cartLogic';

const TRACKING_STEPS = [
  { key: 'Placed', title: 'Order placed', detail: 'Your order request has been received.', icon: 'receipt-outline' },
  { key: 'Confirmed', title: 'Order confirmed', detail: 'Your order details have been confirmed.', icon: 'checkmark-circle-outline' },
  { key: 'Processing', title: 'Preparing your order', detail: 'Your items are being checked and prepared.', icon: 'cube-outline' },
  { key: 'Packed', title: 'Packed with care', detail: 'Your items have been packed and labelled.', icon: 'gift-outline' },
  { key: 'Shipped', title: 'Handed to courier', detail: 'Your parcel has left the dispatch centre.', icon: 'car-outline' },
  { key: 'In Transit', title: 'In transit', detail: 'Your parcel is travelling towards your city.', icon: 'navigate-outline' },
  { key: 'Out for Delivery', title: 'Out for delivery', detail: 'Your parcel is on its way to your address.', icon: 'bicycle-outline' },
  { key: 'Delivered', title: 'Delivered', detail: 'Your order has been delivered. Enjoy your purchase!', icon: 'checkmark-done-outline' },
];

const STATUS_INDEX = {
  Placed: 0,
  Confirmed: 1,
  Processing: 2,
  Packed: 3,
  Shipped: 4,
  'In Transit': 5,
  'Out for Delivery': 6,
  Delivered: 7,
  Cancelled: -1,
};

export default function TrackOrderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { orders } = useOrders();
  const requestedId = Array.isArray(params.orderId) ? params.orderId[0] : params.orderId;
  const order = useMemo(
    () => requestedId ? orders.find((item) => item.id === requestedId) || null : null,
    [orders, requestedId]
  );

  if (!requestedId) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Track My Order</Text>
        <Text style={styles.subheading}>Choose an order to view its latest progress.</Text>
        {orders.length === 0 ? (
          <EmptyState icon="cube-outline" title="No orders to track" message="Once you place an order, its progress will appear here." />
        ) : orders.map((item) => (
          <Pressable key={item.id} style={styles.orderCard} onPress={() => router.push({ pathname: '/track-order', params: { orderId: item.id } })}>
            <View style={styles.orderTop}>
              <Text style={styles.orderId}>{item.id}</Text>
              <StatusPill status={item.status} />
            </View>
            <Text style={styles.orderDate}>Placed {formatDateTime(item.createdAt)}</Text>
            <Text style={styles.orderItems} numberOfLines={2}>{(item.lines || []).map((line) => `${line.name} × ${line.quantity}`).join(', ')}</Text>
            <View style={styles.trackLink}>
              <Text style={styles.trackLinkText}>View tracking</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.primary} />
            </View>
          </Pressable>
        ))}
        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    );
  }

  if (!order) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Order not found" message="This order could not be found on this device." />
        <Pressable style={styles.backButton} onPress={() => router.replace('/track-order')}>
          <Text style={styles.backButtonText}>View all orders</Text>
        </Pressable>
      </View>
    );
  }

  const currentIndex = STATUS_INDEX[order.status] ?? 0;
  const cancelled = order.status === 'Cancelled';

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <View style={styles.heroIcon}><Ionicons name="cube-outline" size={28} color={colors.primary} /></View>
        <Text style={styles.heading}>Track My Order</Text>
        <Text style={styles.orderId}>{order.id}</Text>
        <StatusPill status={order.status} />
        <Text style={styles.orderDate}>Placed on {formatDateTime(order.createdAt)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order progress</Text>
        {cancelled ? (
          <Text style={styles.cancelledText}>This order is marked as cancelled.</Text>
        ) : TRACKING_STEPS.map((step, index) => {
          const complete = index < currentIndex;
          const active = index === currentIndex;
          const pending = index > currentIndex;
          return (
            <View key={step.key} style={styles.stepRow}>
              <View style={styles.rail}>
                <View style={[styles.stepIcon, complete && styles.stepIconComplete, active && styles.stepIconActive, pending && styles.stepIconPending]}>
                  <Ionicons name={complete ? 'checkmark' : step.icon} size={17} color={pending ? colors.textSecondary : colors.white} />
                </View>
                {index < TRACKING_STEPS.length - 1 && <View style={[styles.connector, complete && styles.connectorComplete]} />}
              </View>
              <View style={styles.stepCopy}>
                <Text style={[styles.stepTitle, pending && styles.pendingText]}>{step.title}</Text>
                <Text style={styles.stepDetail}>{step.detail}</Text>
                {active && <Text style={styles.currentLabel}>CURRENT STATUS</Text>}
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery address</Text>
        <Text style={styles.addressName}>{order.customer?.name || 'Customer'}</Text>
        <Text style={styles.addressText}>{order.customer?.address || 'Address not available'}{order.customer?.city ? `, ${order.customer.city}` : ''}</Text>
        {!!order.customer?.phone && <Text style={styles.addressText}>{order.customer.phone}</Text>}
      </View>

      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={19} color={colors.secondary} />
        <Text style={styles.noticeText}>This screen shows the order progress saved in Craftora. Live courier location and carrier scans will appear when a delivery partner tracking service is connected.</Text>
      </View>
      <Pressable style={styles.backButton} onPress={() => router.push(`/order/${order.id}`)}>
        <Text style={styles.backButtonText}>View order details</Text>
      </Pressable>
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  heading: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'center' },
  subheading: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', marginTop: 5, marginBottom: spacing.lg },
  heroCard: { alignItems: 'center', gap: spacing.sm, padding: spacing.xl, backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.lg, ...shadows.card },
  heroIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  orderId: { fontSize: 15, fontWeight: '800', color: colors.primary, letterSpacing: 0.6 },
  orderDate: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.card },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: spacing.lg },
  stepRow: { flexDirection: 'row', minHeight: 78 },
  rail: { width: 34, alignItems: 'center' },
  stepIcon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  stepIconComplete: { backgroundColor: colors.success },
  stepIconActive: { backgroundColor: colors.primary },
  stepIconPending: { backgroundColor: colors.border },
  connector: { width: 2, flex: 1, minHeight: 43, backgroundColor: colors.border },
  connectorComplete: { backgroundColor: colors.success },
  stepCopy: { flex: 1, paddingLeft: spacing.md, paddingBottom: spacing.md },
  stepTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  pendingText: { color: colors.textSecondary },
  stepDetail: { fontSize: 12, color: colors.textSecondary, marginTop: 3, lineHeight: 17 },
  currentLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 1, color: colors.primary, marginTop: 5 },
  addressName: { fontSize: 14, fontWeight: '700', color: colors.text },
  addressText: { fontSize: 13, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
  notice: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.card, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border },
  noticeText: { flex: 1, fontSize: 11, color: colors.textSecondary, lineHeight: 16 },
  cancelledText: { color: colors.danger, fontSize: 13, fontWeight: '700' },
  orderCard: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md, ...shadows.card },
  orderTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  orderItems: { fontSize: 12, color: colors.text, marginTop: spacing.sm },
  trackLink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginTop: spacing.md },
  trackLinkText: { color: colors.primary, fontSize: 13, fontWeight: '800' },
  backButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md, marginTop: spacing.lg },
  backButtonText: { color: colors.white, fontSize: 14, fontWeight: '800' },
});
