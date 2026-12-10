import { useMemo, useRef, useState } from 'react';
import {
  View, Text, ScrollView, TextInput, Pressable, Switch, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import EmptyState from '../components/EmptyState';
import SummaryRow from '../components/SummaryRow';
import { colors, spacing, radii } from '../constants/theme';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { useProfile } from '../context/ProfileContext';
import { STORE_BANK_DETAILS } from '../services/paymentConfig';
import {
  DELIVERY, PAYMENT_METHODS, calcOrderTotals, formatPrice, getCartLines, validateCartStock,
} from '../services/cartLogic';
import { cleanCustomer, hasErrors, validateCustomer, validatePayment } from '../services/validators';

function Field({ label, error, optional, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}
        {optional ? <Text style={styles.optional}>  (optional)</Text> : null}
      </Text>
      {children}
      {!!error && (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={14} color={colors.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
}

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, couponCode, giftDetails, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { profile, preferences, updateProfile, updatePreferences } = useProfile();

  const [form, setForm] = useState(() => ({
    name: profile.name, phone: profile.phone, address: profile.address, city: profile.city, deliveryNotes: '',
  }));
  const [errors, setErrors] = useState({});
  const [paymentId, setPaymentId] = useState(preferences.paymentMethodId);
  const [paymentError, setPaymentError] = useState(null);
  const [transferInfo, setTransferInfo] = useState({ senderName: '', senderBank: '', transactionReference: '', accountLast4: '' });
  const [saveDetails, setSaveDetails] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const lockRef = useRef(false); // blocks double taps / duplicate orders

  const lines = useMemo(() => getCartLines(items), [items]);
  const totals = useMemo(() => calcOrderTotals(items, couponCode), [items, couponCode]);
  const stock = useMemo(() => validateCartStock(items), [items]);

  if (placed) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="cart-outline" title="Your cart is empty" message="Add something to your cart before checking out." />
        <Pressable style={styles.primaryBtn} onPress={() => router.replace('/store')}>
          <Text style={styles.primaryBtnText}>Browse the store</Text>
        </Pressable>
        <View style={{ height: spacing.xxl }} />
      </View>
    );
  }

  const setField = (key, value) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validateCustomer(next)[key] }));
  };

  const onBlur = (key) => setErrors((prev) => ({ ...prev, [key]: validateCustomer(form)[key] }));

  const placeOrder = async () => {
    if (lockRef.current) return;

    const errs = validateCustomer(form);
    const payErr = validatePayment(paymentId, PAYMENT_METHODS);
    setErrors(errs);
    setPaymentError(payErr);
    const transferMissing = paymentId === 'bank-transfer' && (!transferInfo.senderName.trim() || !transferInfo.senderBank.trim() || !transferInfo.transactionReference.trim());
    if (hasErrors(errs) || payErr || transferMissing) {
      if (transferMissing) setPaymentError('For bank transfer, enter sender name, bank name and transaction reference.');
      Alert.alert('Please check your details', 'Some fields need your attention. They are marked in red.');
      return;
    }
    if (!stock.valid) {
      Alert.alert('Please update your cart', stock.problems.map((p) => p.message).join('\n') || 'Your cart is empty.');
      return;
    }

    lockRef.current = true;
    setPlacing(true);
    try {
      const customer = cleanCustomer(form);
      const result = await createOrder({ customer, items, couponCode, paymentMethodId: paymentId, paymentInfo: paymentId === 'bank-transfer' ? transferInfo : null, giftDetails });
      if (!result.ok) {
        lockRef.current = false;
        setPlacing(false);
        Alert.alert('Order not placed', result.error);
        return;
      }
      // Order is saved - only now is it safe to clear the cart.
      if (saveDetails) updateProfile({ name: customer.name, phone: customer.phone, address: customer.address, city: customer.city });
      updatePreferences({ paymentMethodId: paymentId });
      setPlaced(true);
      clearCart();
      router.replace({ pathname: '/order-confirmation', params: { orderId: result.order.id } });
    } catch (e) {
      lockRef.current = false;
      setPlacing(false);
      Alert.alert('Something went wrong', 'Your order was not placed. Your cart is unchanged - please try again.');
    }
  };

  const input = (key, extra) => ({
    value: form[key],
    onChangeText: (t) => setField(key, t),
    onBlur: () => onBlur(key),
    placeholderTextColor: colors.textSecondary,
    style: [styles.input, errors[key] && styles.inputError, extra && extra.multiline && styles.multiline],
    ...extra,
  });

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.notice}>
          <Ionicons name="information-circle" size={18} color={colors.secondary} />
          <Text style={styles.noticeText}>
            Craftora is a student project. Orders are saved on this phone only. No money is collected and nothing is shipped.
          </Text>
        </View>

        <Text style={styles.section}>Delivery details</Text>
        <Field label="Full name" error={errors.name}>
          <TextInput {...input('name', { placeholder: 'e.g. Ayesha Khan', autoCapitalize: 'words', textContentType: 'name' })} />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <TextInput {...input('phone', { placeholder: '0300 1234567', keyboardType: 'phone-pad', textContentType: 'telephoneNumber' })} />
        </Field>
        <Field label="Delivery address" error={errors.address}>
          <TextInput {...input('address', { placeholder: 'House / street / area', multiline: true, textAlignVertical: 'top' })} />
        </Field>
        <Field label="City" error={errors.city}>
          <TextInput {...input('city', { placeholder: 'e.g. Islamabad', autoCapitalize: 'words' })} />
        </Field>
        <Field label="Delivery instructions" optional error={errors.deliveryNotes}>
          <TextInput {...input('deliveryNotes', { placeholder: 'e.g. Call before arriving', multiline: true, textAlignVertical: 'top' })} />
        </Field>

        <View style={styles.saveRow}>
          <Text style={styles.saveText}>Save these details for next time</Text>
          <Switch value={saveDetails} onValueChange={setSaveDetails} trackColor={{ false: colors.border, true: colors.secondary }} thumbColor={colors.white} />
        </View>

        <Text style={styles.section}>Payment method</Text>
        {PAYMENT_METHODS.map((m) => {
          const active = paymentId === m.id;
          return (
            <Pressable
              key={m.id}
              style={[styles.payCard, active && styles.payCardActive]}
              onPress={() => { setPaymentId(m.id); setPaymentError(null); }}
            >
              <Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={22} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <View style={styles.payTitleRow}>
                  <Text style={styles.payTitle}>{m.label}</Text>
      
                </View>
                <Text style={styles.payDesc}>{m.description}</Text>
              </View>
            </Pressable>
          );
        })}
        {!!paymentError && <Text style={styles.errorText}>{paymentError}</Text>}
        {paymentId === 'bank-transfer' && (
          <View style={styles.transferBox}>
            <Text style={styles.transferTitle}>Craftora receiving account</Text>
            <Text style={styles.transferLine}>Bank: {STORE_BANK_DETAILS.bankName}</Text>
            <Text style={styles.transferLine}>Account title: {STORE_BANK_DETAILS.accountTitle}</Text>
            <Text style={styles.transferLine}>Account number: {STORE_BANK_DETAILS.accountNumber}</Text>
            <Text style={styles.transferLine}>IBAN: {STORE_BANK_DETAILS.iban}</Text>
            <Text style={styles.transferHint}>Replace these placeholders with your official store account details in services/paymentConfig.js before accepting live transfers.</Text>
            {[
              ['senderName', 'Account holder name', 'Enter the name used for the transfer'],
              ['senderBank', 'Your bank / wallet', 'e.g. HBL, Meezan, JazzCash'],
              ['transactionReference', 'Transaction ID / reference', 'Enter the transfer reference'],
              ['accountLast4', 'Last 4 digits of sending account (optional)', 'Last four digits only'],
            ].map(([key, label, placeholder]) => <View key={key} style={styles.field}><Text style={styles.label}>{label}</Text><TextInput value={transferInfo[key]} onChangeText={(value) => setTransferInfo((prev) => ({ ...prev, [key]: value }))} placeholder={placeholder} placeholderTextColor={colors.textSecondary} style={styles.input} autoCapitalize="none" /></View>)}
            <Text style={styles.privacy}>Never enter your bank password, PIN, OTP, full card number or CVV. This app records a reference only; it does not verify transfers with a bank.</Text>
          </View>
        )}
        <Text style={styles.privacy}>Card numbers, CVV, PINs and passwords are never requested or stored.</Text>

        <Text style={styles.section}>Order summary</Text>
        {giftDetails && (giftDetails.recipient || giftDetails.message) && <View style={styles.transferBox}><Text style={styles.transferTitle}>Gift details</Text>{!!giftDetails.recipient && <Text style={styles.transferLine}>For: {giftDetails.recipient}</Text>}{!!giftDetails.message && <Text style={styles.transferLine}>Message: {giftDetails.message}</Text>}</View>}
        <View style={styles.summary}>
          {lines.map((l) => (
            <SummaryRow key={l.product.id} label={`${l.product.name} x ${l.quantity}`} value={formatPrice(l.lineTotal)} />
          ))}
          <View style={styles.divider} />
          <SummaryRow label="Subtotal" value={formatPrice(totals.subtotal)} />
          {totals.discount && (
            <SummaryRow label={totals.discount.label} value={`- ${formatPrice(totals.discountAmount)}`} color={colors.success} />
          )}
          <SummaryRow
            label={`Delivery (free above ${formatPrice(DELIVERY.freeAbove)})`}
            value={totals.deliveryCharge === 0 ? 'Free' : formatPrice(totals.deliveryCharge)}
          />
          <View style={styles.divider} />
          <SummaryRow label="Total to pay" value={formatPrice(totals.grandTotal)} bold />
        </View>

        {!stock.valid && stock.problems.length > 0 && (
          <View style={styles.stockBox}>
            <Text style={styles.stockTitle}>Please fix your cart first</Text>
            {stock.problems.map((p) => (
              <Text key={p.productId} style={styles.stockText}>- {p.message}</Text>
            ))}
            <Pressable onPress={() => router.replace('/cart')}>
              <Text style={styles.stockLink}>Go to cart</Text>
            </Pressable>
          </View>
        )}

        <Pressable
          style={[styles.primaryBtn, (placing || !stock.valid) && styles.primaryBtnDisabled]}
          disabled={placing || !stock.valid}
          onPress={placeOrder}
        >
          {placing ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.primaryBtnText}>Place Order - {formatPrice(totals.grandTotal)}</Text>
          )}
        </Pressable>
        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  content: { padding: spacing.lg },
  notice: {
    flexDirection: 'row', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.card,
    borderRadius: radii.md, borderWidth: 1, borderColor: colors.border,
  },
  noticeText: { flex: 1, fontSize: 12, color: colors.textSecondary, lineHeight: 17 },
  section: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: spacing.xl, marginBottom: spacing.md },
  field: { marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: 6 },
  optional: { fontWeight: '400', color: colors.textSecondary },
  input: {
    backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md,
    paddingHorizontal: spacing.md, paddingVertical: 12, fontSize: 14, color: colors.text,
  },
  inputError: { borderColor: colors.danger, backgroundColor: '#FFF7F5' },
  multiline: { minHeight: 76 },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 },
  errorText: { fontSize: 12, color: colors.danger, flexShrink: 1 },
  saveRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
  saveText: { fontSize: 13, color: colors.text, flex: 1 },
  payCard: {
    flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start', padding: spacing.lg, marginBottom: spacing.md,
    backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1.5, borderColor: colors.border,
  },
  payCardActive: { borderColor: colors.primary, backgroundColor: colors.white },
  payTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  payTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  payDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 3, lineHeight: 17 },
  transferBox: { marginTop: spacing.md, padding: spacing.lg, backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border },
  transferTitle: { fontSize: 15, fontWeight: '800', color: colors.primary, marginBottom: spacing.sm },
  transferLine: { fontSize: 12, color: colors.text, marginTop: 3 },
  transferHint: { fontSize: 11, color: colors.danger, marginTop: spacing.sm, lineHeight: 16 },
  privacy: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  summary: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  stockBox: { marginTop: spacing.lg, padding: spacing.md, backgroundColor: '#FBEAE6', borderRadius: radii.md, borderWidth: 1, borderColor: colors.danger },
  stockTitle: { fontWeight: '800', color: colors.danger, marginBottom: 4 },
  stockText: { fontSize: 12, color: colors.text, marginTop: 2 },
  stockLink: { marginTop: spacing.sm, fontWeight: '800', color: colors.primary },
  primaryBtn: {
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: radii.pill,
    paddingVertical: spacing.lg, marginTop: spacing.xl, marginHorizontal: 0,
  },
  primaryBtnDisabled: { backgroundColor: colors.textSecondary },
  primaryBtnText: { color: colors.white, fontSize: 15, fontWeight: '800' },
});
