
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartItemRow from '../../components/CartItemRow';
import EmptyState from '../../components/EmptyState';
import SummaryRow from '../../components/SummaryRow';

import {
  colors,
  radii,
  spacing,
  typography,
} from '../../constants/theme';

import { useCart } from '../../context/CartContext';

import {
  BUNDLE_RULE,
  DELIVERY,
  calcTotals,
  formatPrice,
  getCartLines,
  validateCartStock,
} from '../../services/cartLogic';

import { studentDiscount } from '../../data/products';
import { getLastShoppingRoute } from '../../services/navigationMemory';


export default function CartScreen() {
  const router = useRouter();
  const routeParams = useLocalSearchParams();
  const returnTo = typeof routeParams.returnTo === 'string' ? routeParams.returnTo : null;
  const goBackToShopping = () => {
    const destination = returnTo || getLastShoppingRoute();
    router.replace(destination);
  };

  const {
    items = [],
    hydrated = true,
    couponCode = '',
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [codeInput, setCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);

  // Always work with a valid array.
  const cartItems = Array.isArray(items) ? items : [];

  // Calculate cart details.
  const lines = useMemo(
    () => getCartLines(cartItems),
    [cartItems]
  );

  const totals = useMemo(
    () => calcTotals(cartItems, couponCode),
    [cartItems, couponCode]
  );

  const stock = useMemo(
    () => validateCartStock(cartItems),
    [cartItems]
  );

  // Loading state.
  if (!hydrated) {
    return (
      <SafeAreaView style={styles.safe} edges={[]}>
          <ActivityIndicator
          style={styles.loader}
          size="large"
          color={colors.primary}
        />

        <Text style={styles.loadingText}>
          Loading your cart...
        </Text>
      </SafeAreaView>
    );
  }

  // Empty cart.
  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={[]}>
          <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Add stationery, kits or craft materials and they will show up here."
        />

        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.push('/store')}
        >
          <Text style={styles.primaryBtnText}>
            Browse the store
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color={colors.white}
          />
        </Pressable>

        <View style={styles.bottomSpace} />
      </SafeAreaView>
    );
  }

  // Apply student discount coupon.
  const onApply = () => {
    if (typeof applyCoupon !== 'function') {
      setCouponMsg({
        ok: false,
        message: 'Coupon service is unavailable. Please reload the app.',
      });
      return;
    }

    const result = applyCoupon(codeInput);

    setCouponMsg(result);

    if (result.ok) {
      setCodeInput('');
    }
  };

  // Remove applied coupon.
  const onRemoveCoupon = () => {
    if (typeof removeCoupon === 'function') {
      removeCoupon();
    }

    setCouponMsg(null);
  };

  // Clear all cart items.
  const onClear = () => {
    Alert.alert(
      'Clear cart?',
      'All items will be removed from your cart.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearCart,
        },
      ]
    );
  };

  // Checkout validation.
  const onCheckout = () => {
    const latestStock = validateCartStock(cartItems);

    if (!latestStock.valid) {
      Alert.alert(
        'Cannot proceed',
        latestStock.empty
          ? 'Your cart is empty.'
          : latestStock.problems
              .map((problem) => problem.message)
              .join('\n')
      );
      return;
    }

    router.push('/checkout');
  };

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >{/* Cart heading */}
        <View style={styles.cartHero}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back to previous shopping page"
            onPress={goBackToShopping}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={20} color={colors.primary} />
          </Pressable>
          <View style={styles.cartHeroIcon}>
            <Ionicons name="bag-handle-outline" size={25} color={colors.white} />
          </View>
          <View>
            <Text style={styles.title}>
              Your Cart
            </Text>

            <Text style={styles.subtitle}>
              {totals.itemCount} item{totals.itemCount === 1 ? '' : 's'} ready for checkout
            </Text>
          </View>

          <Pressable
            onPress={onClear}
            hitSlop={8}
            style={styles.clearBtn}
          >
            <Ionicons
              name="trash-outline"
              size={15}
              color={colors.danger}
            />

            <Text style={styles.clear}>
              Clear all
            </Text>
          </Pressable>
        </View>

        {/* Stock warnings */}
        {!stock.valid && stock.problems.length > 0 && (
          <View style={styles.alertBox}>
            <Ionicons
              name="alert-circle"
              size={22}
              color={colors.danger}
            />

            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>
                Fix these items before checkout
              </Text>

              {stock.problems.map((problem, index) => (
                <Text
                  key={`${problem.productId}-${index}`}
                  style={styles.alertText}
                >
                  {'\u2022'} {problem.message}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Cart items */}
        <View style={styles.list}>
          {lines.map((line) => (
            <CartItemRow
              key={String(line.product.id)}
              line={line}
              onOpen={() =>
                line.product.isKit ? router.push(`/kit/${line.product.kitId}`) : router.push(`/product/${line.product.id}`)
              }
              onChangeQty={(quantity) =>
                updateQuantity(line.product.id, quantity)
              }
              onRemove={() =>
                removeFromCart(line.product.id)
              }
            />
          ))}
        </View>

        {/* Discount code */}
        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <Ionicons
              name="pricetag-outline"
              size={19}
              color={colors.primary}
            />

            <Text style={styles.cardTitle}>
              Discount code
            </Text>
          </View>

          {couponCode ? (
            <View style={styles.appliedRow}>
              <Ionicons
                name="checkmark-circle"
                size={19}
                color={colors.success}
              />

              <View style={styles.appliedContent}>
                <Text style={styles.appliedText}>
                  {couponCode} applied
                </Text>

                <Text style={styles.appliedSubtext}>
                  Your student discount is active.
                </Text>
              </View>

              <Pressable
                onPress={onRemoveCoupon}
                hitSlop={8}
              >
                <Text style={styles.removeText}>
                  Remove
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.codeRow}>
              <TextInput
                style={styles.codeInput}
                value={codeInput}
                onChangeText={setCodeInput}
                placeholder={`Try ${studentDiscount.code}`}
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="characters"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={onApply}
              />

              <Pressable
                style={styles.applyBtn}
                onPress={onApply}
              >
                <Text style={styles.applyText}>
                  Apply
                </Text>
              </Pressable>
            </View>
          )}

          {couponMsg && (
            <Text
              style={[
                styles.msg,
                {
                  color: couponMsg.ok
                    ? colors.success
                    : colors.danger,
                },
              ]}
            >
              {couponMsg.message}
            </Text>
          )}

          <Text style={styles.rules}>
            Student code: {studentDiscount.percent}% off.
            {' '}Bundle: {BUNDLE_RULE.percent}% off when you
            buy {BUNDLE_RULE.minItems} or more items.
            {' '}Only the larger discount applies.
          </Text>

          {totals.bundleItemsAway > 0 && (
            <View style={styles.hintBox}>
              <Ionicons
                name="gift-outline"
                size={17}
                color={colors.secondary}
              />

              <Text style={styles.hint}>
                Add {totals.bundleItemsAway} more item
                {totals.bundleItemsAway === 1 ? '' : 's'} to
                get the {BUNDLE_RULE.percent}% bundle discount.
              </Text>
            </View>
          )}
        </View>

        {/* Order summary */}
        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <Ionicons
              name="receipt-outline"
              size={19}
              color={colors.primary}
            />

            <Text style={styles.cardTitle}>
              Order Summary
            </Text>
          </View>

          <SummaryRow
            label={`Subtotal — kits + products (${totals.itemCount} items)`}
            value={formatPrice(totals.subtotal)}
          />

          {totals.discount && (
            <SummaryRow
              label={totals.discount.label}
              value={`- ${formatPrice(totals.discountAmount)}`}
              color={colors.success}
            />
          )}

          <View style={styles.divider} />

          <SummaryRow
            label="Total before delivery"
            value={formatPrice(totals.total)}
            bold
          />

          <Text style={styles.rules}>
            Delivery: {formatPrice(DELIVERY.charge)}.
            {' '}Free delivery when your total reaches
            {' '}{formatPrice(DELIVERY.freeAbove)}.
            Final delivery charges are shown at checkout.
          </Text>
        </View>

        {/* Checkout button */}
        <Pressable
          style={[
            styles.primaryBtn,
            !stock.valid && styles.primaryBtnDisabled,
          ]}
          disabled={!stock.valid}
          onPress={onCheckout}
        >
          <Text style={styles.primaryBtnText}>
            Proceed to Checkout
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color={colors.white}
          />
        </Pressable>

        <Pressable
          style={styles.continueBtn}
          onPress={goBackToShopping}
        >
          <Ionicons
            name="arrow-back"
            size={16}
            color={colors.primary}
          />

          <Text style={styles.continueText}>
            Continue shopping
          </Text>
        </Pressable>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    paddingBottom: spacing.xl,
  },

  loader: {
    marginTop: 60,
  },

  loadingText: {
    textAlign: 'center',
    marginTop: spacing.md,
    color: colors.textSecondary,
  },

  cartHero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  backBtn: {
    width: 34, height: 40, alignItems: 'center', justifyContent: 'center',
    marginRight: -spacing.xs,
  },
  cartHeroIcon: {
    width: 48, height: 48, borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },

  title: {
    ...typography.h1,
  },

  subtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: spacing.sm,
  },

  clear: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.danger,
  },

  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },

  alertBox: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
    backgroundColor: '#FBEAE6',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.danger,
  },

  alertContent: {
    flex: 1,
  },

  alertTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.danger,
  },

  alertText: {
    fontSize: 12,
    color: colors.text,
    marginTop: spacing.xs,
    lineHeight: 18,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },

  cardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },

  codeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  codeInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 44,
    color: colors.text,
  },

  applyBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },

  applyText: {
    color: colors.white,
    fontWeight: '700',
  },

  appliedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  appliedContent: {
    flex: 1,
  },

  appliedText: {
    fontWeight: '700',
    color: colors.success,
  },

  appliedSubtext: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 3,
  },

  removeText: {
    fontWeight: '700',
    color: colors.danger,
    fontSize: 12,
  },

  msg: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.sm,
  },

  rules: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 17,
  },

  hintBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.background,
  },

  hint: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: colors.secondary,
    lineHeight: 18,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },

  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },

  primaryBtnDisabled: {
    backgroundColor: colors.textSecondary,
  },

  primaryBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },

  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
  },

  continueText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },

  bottomSpace: {
    height: spacing.xxl,
  },
});
