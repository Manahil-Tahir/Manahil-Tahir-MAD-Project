
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { usePersistentState } from '../../services/usePersistentState';
import { STORAGE_KEYS } from '../../services/storage';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import AnimatedHeart from '../../components/AnimatedHeart';
import AnimatedPressable from '../../components/AnimatedPressable';
import AppImage from '../../components/AppImage';
import EmptyState from '../../components/EmptyState';
import Pulse from '../../components/Pulse';
import QuantityStepper from '../../components/QuantityStepper';

import {
  colors,
  radii,
  spacing,
  typography,
} from '../../constants/theme';

import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { getCategory } from '../../data/categories';
import { getProduct } from '../../data/products';
import { formatPrice } from '../../services/cartLogic';
import { setLastShoppingRoute } from '../../services/navigationMemory';
import { saveCloudSection, syncOrRestoreSection } from '../../services/cloudSync';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebase/firebaseConfig';

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();

  const [qty, setQty] = useState(1);
  const [addedTick, setAddedTick] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const product = getProduct(id);
  if (id) setLastShoppingRoute(`/product/${id}`);
  const reviewState = usePersistentState(STORAGE_KEYS.reviews, {}, (saved) => saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {});
  useEffect(() => onAuthStateChanged(auth, (user) => { if (user && reviewState.hydrated) syncOrRestoreSection(user.uid, 'reviews', reviewState.getValue(), (remote) => reviewState.commit(remote && typeof remote === 'object' ? remote : {})); }), [reviewState.hydrated, reviewState.getValue, reviewState.commit]);
  const stockAlertState = usePersistentState(STORAGE_KEYS.stockAlerts, [], (saved) => Array.isArray(saved) ? saved.filter((x) => typeof x === 'string') : []);
  const categoryReview = {
    notebooks: ['The pages feel lovely to write on and the finish is beautiful.', 'Perfect for keeping my notes neat and organised.'],
    pens: ['Writes smoothly and feels comfortable to use. Really happy with it.', 'The quality is lovely and the colours make everyday writing more fun.'],
    markers: ['The colours are beautiful and the tips work really well for creative projects.', 'Great quality and easy to use for lettering and notes.'],
    stickers: ['Such a pretty addition to my journals and craft projects. Great quality!', 'Lovely designs and they make every page look more special.'],
    'art-supplies': ['A lovely quality art essential with great results for my projects.', 'Easy to work with and perfect for my creative sessions.'],
    'greeting-cards': ['Beautiful design and lovely quality. It made gifting feel extra special.', 'Really pleased with the finish and thoughtful details.'],
    geometry: ['Neat, useful and well made. Just what I needed for study.', 'Good quality and makes class work much easier.'],
    'gift-wrap': ['The wrapping looks beautiful and gives my gifts such a thoughtful finish.', 'Lovely quality and easy to use for special occasions.'],
  };
  const defaultReviewTexts = categoryReview[product?.categoryId] || [
    'A lovely quality craft essential. I am very happy with this purchase.',
    'Beautifully useful and exactly what I needed for my creative projects.',
  ];
  const sampleReviews = product ? defaultReviewTexts.map((reviewText) => ({ name: 'Amna', rating: 5, text: `I really love the ${product.name.toLowerCase()}. ${reviewText}` })) : [];
  const savedReviews = Array.isArray(reviewState.value?.[id]) ? reviewState.value[id] : [];
  const reviews = [...savedReviews, ...sampleReviews];
  const alertRequested = stockAlertState.value.includes(id);

  if (!product) {
    return (
      <View style={styles.screen}>
        <EmptyState
          icon="alert-circle-outline"
          title="Product not found"
          message="This product is no longer available."
        />
      </View>
    );
  }

  const category = getCategory(product.categoryId);
  const assetId = `img-${product.id}`;

  const outOfStock = product.stock <= 0;
  const liked = has(product.id);

  let stockText = `In stock - ${product.stock} available`;
  let stockColor = colors.success;

  if (outOfStock) {
    stockText = 'Out of stock';
    stockColor = colors.danger;
  } else if (product.stock <= 10) {
    stockText = `Hurry! Only ${product.stock} left in stock`;
    stockColor = colors.danger;
  }

  const requestStockAlert = async () => {
    if (!stockAlertState.hydrated) { Alert.alert('Please wait', 'Loading your saved alert requests.'); return; }
    if (alertRequested) { Alert.alert('Already requested', 'You have already requested a restock alert for this product on this device.'); return; }
    const saved = await stockAlertState.commit([...stockAlertState.getValue(), id], { requireSaved: true });
    Alert.alert(saved ? 'Stock alert saved' : 'Could not save alert', saved ? 'Your restock request is saved on this device. Automatic push notifications need a notification service.' : 'Please try again.');
  };

  const submitReview = async () => {
    if (!reviewText.trim()) { Alert.alert('Write a review', 'Please enter a few words about this product.'); return; }
    if (!reviewState.hydrated) { Alert.alert('Please wait', 'Loading saved reviews.'); return; }
    const current = reviewState.getValue();
    const nextReview = { name: 'You', rating: reviewRating, text: reviewText.trim(), createdAt: new Date().toISOString() };
    const updatedReviews = { ...current, [id]: [nextReview, ...(current[id] || [])] };
    const saved = await reviewState.commit(updatedReviews, { requireSaved: true });
    if (saved) await saveCloudSection('reviews', updatedReviews);
    if (!saved) { Alert.alert('Could not save review', 'Please try again.'); return; }
    setReviewText(''); setReviewRating(5); Alert.alert('Review added', 'Your review has been saved. If you are signed in, it is also synced to your account.');
  };

  const averageRating = reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : null;

  const onAdd = () => {
    if (outOfStock) {
      Alert.alert('Out of stock', 'This product is currently unavailable.');
      return;
    }

    const res = addToCart(product.id, qty);

    if (!res || typeof res.added !== 'number') {
      Alert.alert(
        'Cart error',
        'Unable to add this product. Please try again.'
      );
      return;
    }

    const buttons = [
      { text: 'Keep shopping' },
      {
        text: 'View cart',
        onPress: () => router.push({ pathname: '/cart', params: { returnTo: `/product/${id}` } }),
      },
    ];

    if (res.added === 0) {
      Alert.alert(
        'Maximum already in cart',
        `You already have all ${product.stock} available units of this item in your cart.`,
        buttons
      );
      return;
    }

    const note = res.capped
      ? `\nLimited by stock: only ${product.stock} available.`
      : '';

    Alert.alert(
      'Added to cart',
      `${res.added} x ${product.name}${note}`,
      buttons
    );

    setQty(1);
    setAddedTick((value) => value + 1);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AppImage assetId={assetId} style={styles.image} />

      <View style={styles.body}>
        {!!category && (
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>
              {category.name}
            </Text>
          </View>
        )}

        <Text style={styles.name}>{product.name}</Text>

        <View style={styles.detailPriceRow}><Text style={styles.price}>{formatPrice(product.price)}</Text>{product.originalPrice ? <Text style={styles.oldPrice}>{formatPrice(product.originalPrice)}</Text> : null}</View>

        <Text style={[styles.stock, { color: stockColor }]}>{stockText}</Text>
        {outOfStock && <AnimatedPressable onPress={requestStockAlert} style={styles.alertBtn}><Ionicons name={alertRequested ? 'checkmark-circle' : 'notifications-outline'} size={18} color={colors.primary} /><Text style={styles.alertBtnText}>{alertRequested ? 'Alert requested' : 'Notify me when available'}</Text></AnimatedPressable>}

        <Text style={styles.sectionTitle}>
          About this product
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        {!outOfStock && (
          <View style={styles.qtyRow}>
            <View>
              <Text style={styles.qtyLabel}>Quantity</Text>
              <Text style={styles.total}>
                Total: {formatPrice(product.price * qty)}
              </Text>
            </View>

            <QuantityStepper
              value={qty}
              onChange={setQty}
              min={1}
              max={product.stock}
            />
          </View>
        )}

        <AnimatedPressable
          onPress={onAdd}
          disabled={outOfStock}
          style={[
            styles.cartBtn,
            outOfStock && styles.cartBtnDisabled,
          ]}
        >
          <Pulse trigger={addedTick}>
            <Ionicons
              name="cart-outline"
              size={20}
              color={colors.white}
            />
          </Pulse>

          <Text style={styles.cartBtnText}>
            {outOfStock ? 'Out of stock' : 'Add to Cart'}
          </Text>
        </AnimatedPressable>

        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>Customer Reviews</Text>
          <Text style={styles.reviewSummary}>{reviews.length ? `★ ${averageRating} / 5 · ${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'No reviews yet. Be the first to share feedback.'}</Text>
          {reviews.map((review, index) => <View key={`${review.name}-${index}`} style={styles.reviewCard}><Text style={styles.reviewName}>{review.name} · {'★'.repeat(review.rating)}</Text><Text style={styles.reviewBody}>{review.text}</Text></View>)}
          <Text style={styles.reviewPrompt}>Write your review</Text>
          <Text style={styles.reviewSummary}>Your review is saved on this device and synced when you are signed in.</Text>
          <View style={styles.ratingRow}>{[1, 2, 3, 4, 5].map((star) => <AnimatedPressable key={star} onPress={() => setReviewRating(star)}><Ionicons name={star <= reviewRating ? 'star' : 'star-outline'} size={23} color="#C4A46C" /></AnimatedPressable>)}</View>
          <TextInput value={reviewText} onChangeText={setReviewText} placeholder="Share your experience..." placeholderTextColor={colors.textSecondary} multiline style={styles.reviewInput} />
          <AnimatedPressable onPress={submitReview} style={styles.reviewSubmit}><Text style={styles.reviewSubmitText}>Submit review</Text></AnimatedPressable>
        </View>

        <AnimatedPressable
          onPress={() => toggle(product.id)}
          style={styles.wishBtn}
        >
          <AnimatedHeart
            liked={liked}
            size={20}
            color={colors.primary}
          />

          <Text style={styles.wishBtnText}>
            {liked ? 'Saved to Wishlist' : 'Add to Wishlist'}
          </Text>
        </AnimatedPressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    paddingBottom: spacing.xxl,
  },

  image: {
    height: 300,
    marginHorizontal: spacing.lg,
    borderRadius: radii.xl,
  },

  body: {
    padding: spacing.lg,
  },

  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginBottom: spacing.sm,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.secondary,
  },

  name: {
    ...typography.h1,
  },

  detailPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: spacing.sm },
  oldPrice: { color: colors.textSecondary, fontSize: 13, textDecorationLine: 'line-through' },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginTop: spacing.sm,
  },

  alertBtn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 7, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13, paddingVertical: 10, borderRadius: radii.pill, marginTop: spacing.md },
  alertBtnText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  reviewsSection: { marginTop: spacing.xl },
  reviewSummary: { color: colors.secondary, fontSize: 12, fontWeight: '800', marginTop: 7 },
  reviewCard: { padding: 12, borderRadius: radii.md, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, marginTop: 9 },
  reviewName: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  reviewBody: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 5 },
  reviewPrompt: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 15 },
  ratingRow: { flexDirection: 'row', gap: 7, marginTop: 8 },
  reviewInput: { minHeight: 76, textAlignVertical: 'top', borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, borderRadius: radii.md, padding: 11, color: colors.text, marginTop: 9 },
  reviewSubmit: { alignSelf: 'flex-start', backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: radii.pill, marginTop: 10 },
  reviewSubmitText: { color: colors.white, fontSize: 12, fontWeight: '800' },

  stock: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: spacing.xs,
  },

  sectionTitle: {
    ...typography.h2,
    marginTop: spacing.xl,
  },

  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 21,
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.xl,
  },

  qtyLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },

  total: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.lg,
    marginTop: spacing.lg,
  },

  cartBtnDisabled: {
    backgroundColor: colors.textSecondary,
  },

  cartBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },

  wishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radii.pill,
    paddingVertical: spacing.md + 2,
    marginTop: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },

  wishBtnText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
