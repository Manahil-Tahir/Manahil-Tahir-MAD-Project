import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, Animated, Easing, AppState, StyleSheet, useWindowDimensions } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import AppImage from '../AppImage';
import { getImageAsset } from '../../data/imageAssets';
import * as categoryData from '../../data/categories';
import { promoSlides } from '../../data/promoSlides';
import { colors, spacing, radii, shadows } from '../../constants/theme';
import usePrefersReducedMotion from '../../services/usePrefersReducedMotion';

const GOLD = '#C4A46C';
const INTERVAL = 2000; // wait on each slide
const TRANSITION = 400; // slide + fade duration

function findCategoryId(word) {
  if (!word) return null;
  const list = Array.isArray(categoryData.categories) ? categoryData.categories : [];
  const hit = list.find((c) => String(c.name).toLowerCase().includes(word));
  return hit ? hit.id : null;
}

const Slide = memo(function Slide({ slide, index, slideW, height, scrollX, onShop }) {
  const asset = getImageAsset(slide.imageId);
  const hasPhoto = !!asset && asset.status === 'verified';
  const range = [(index - 1) * slideW, index * slideW, (index + 1) * slideW];
  const opacity = scrollX.interpolate({ inputRange: range, outputRange: [0.55, 1, 0.55], extrapolate: 'clamp' });
  const scale = scrollX.interpolate({ inputRange: range, outputRange: [0.96, 1, 0.96], extrapolate: 'clamp' });
  return (
    <Animated.View style={[styles.slide, { width: slideW, height, opacity, transform: [{ scale }] }]}>
      {hasPhoto && <AppImage assetId={slide.imageId} resizeMode="cover" style={styles.photo} />}
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.tag}>{slide.tag}</Text>
        <Text style={[styles.title, slideW < 340 && styles.titleCompact]} numberOfLines={2}>{slide.title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{slide.subtitle}</Text>
        <Pressable
          onPress={() => onShop(slide)}
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityLabel={`Shop now - ${slide.title}`}
        >
          <Text style={styles.btnText}>Shop Now</Text>
          <Ionicons name="arrow-forward" size={15} color={colors.primary} />
        </Pressable>
      </View>
    </Animated.View>
  );
});

export default function PromotionalCarousel() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const reduce = usePrefersReducedMotion();
  const slideW = Math.round(width - spacing.lg * 2);
  const compact = width < 380;
  const height = compact
    ? Math.max(188, Math.min(208, Math.round(slideW * 0.62)))
    : Math.max(205, Math.min(244, Math.round(slideW * 0.52)));
  const n = promoSlides.length;
  // one extra copy of slide 1 at the end, so the loop never rewinds backwards
  const data = useMemo(() => [...promoSlides, { ...promoSlides[0], id: `${promoSlides[0].id}-clone` }], []);
  const [active, setActive] = useState(0);

  const listRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const offsetRef = useRef(0);
  const indexRef = useRef(0);
  const timerRef = useRef(null);
  const runRef = useRef(null);
  const runningRef = useRef(true);
  const focusedRef = useRef(true);
  const appActiveRef = useRef(AppState.currentState === 'active');
  const dragRef = useRef(false);
  const stepRef = useRef(null);
  const scheduleRef = useRef(null);
  const updateRef = useRef(null);
  const slideWRef = useRef(slideW);
  const reduceRef = useRef(reduce);
  slideWRef.current = slideW;
  reduceRef.current = reduce;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const stopRun = () => {
    const r = runRef.current;
    if (r) {
      runRef.current = null;
      r.anim.stop();
      r.progress.removeListener(r.id);
    }
  };
  const jump = (offset) => {
    if (listRef.current) listRef.current.scrollToOffset({ offset, animated: false });
    offsetRef.current = offset;
  };
  const settleAt = (idx) => {
    let i = idx;
    if (i >= n) {
      i = 0;
      jump(0);
    }
    indexRef.current = i;
    setActive(i);
  };

  // Single timer chain: wait 2000 ms -> animate 400 ms -> settle -> wait again.
  scheduleRef.current = () => {
    clearTimer();
    if (!runningRef.current || n < 2) return;
    timerRef.current = setTimeout(() => stepRef.current && stepRef.current(), INTERVAL);
  };
  stepRef.current = () => {
    timerRef.current = null;
    if (!runningRef.current) return;
    const next = indexRef.current + 1;
    const to = next * slideWRef.current;
    if (reduceRef.current) {
      jump(to);
      settleAt(next);
      scheduleRef.current();
      return;
    }
    const progress = new Animated.Value(offsetRef.current);
    const id = progress.addListener(({ value }) => {
      if (listRef.current) listRef.current.scrollToOffset({ offset: value, animated: false });
    });
    const anim = Animated.timing(progress, {
      toValue: to,
      duration: TRANSITION,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    });
    runRef.current = { anim, progress, id };
    anim.start(({ finished }) => {
      progress.removeListener(id);
      if (runRef.current && runRef.current.id === id) runRef.current = null;
      if (finished) {
        settleAt(next);
        scheduleRef.current();
      }
    });
  };
  // Auto-rotation runs only when: screen focused + app in foreground + user not touching.
  updateRef.current = () => {
    const should = focusedRef.current && appActiveRef.current && !dragRef.current;
    if (should === runningRef.current) return;
    runningRef.current = should;
    if (!should) {
      clearTimer();
      stopRun();
    } else {
      jump(indexRef.current * slideWRef.current);
      scheduleRef.current();
    }
  };

  useEffect(() => {
    scheduleRef.current();
    const sub = AppState.addEventListener('change', (s) => {
      appActiveRef.current = s === 'active';
      updateRef.current();
    });
    return () => {
      clearTimer();
      stopRun();
      if (sub && sub.remove) sub.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFocusEffect(
    useCallback(() => {
      focusedRef.current = true;
      if (updateRef.current) updateRef.current();
      return () => {
        focusedRef.current = false;
        if (updateRef.current) updateRef.current();
      };
    }, [])
  );

  const onScroll = useMemo(
    () =>
      Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
        useNativeDriver: true,
        listener: (e) => {
          offsetRef.current = e.nativeEvent.contentOffset.x;
        },
      }),
    [scrollX]
  );

  const settleFrom = (x) => {
    settleAt(Math.round(x / slideWRef.current));
    dragRef.current = false;
    updateRef.current();
  };

  const onShop = (slide) => {
    const categoryId = findCategoryId(slide.categoryMatch);
    router.push(categoryId ? { pathname: '/store', params: { category: categoryId } } : '/store');
  };

  return (
    <View>
      <Animated.FlatList
        key={slideW}
        ref={listRef}
        data={data}
        keyExtractor={(s) => s.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        style={{ width: slideW, alignSelf: 'center' }}
        getItemLayout={(_, index) => ({ length: slideW, offset: slideW * index, index })}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onScrollBeginDrag={() => {
          dragRef.current = true;
          updateRef.current();
        }}
        onScrollEndDrag={(e) => {
          const x = e.nativeEvent.contentOffset.x;
          const ratio = x / slideWRef.current;
          if (dragRef.current && Math.abs(ratio - Math.round(ratio)) < 0.001) settleFrom(x);
        }}
        onMomentumScrollEnd={(e) => {
          if (dragRef.current) settleFrom(e.nativeEvent.contentOffset.x);
        }}
        renderItem={({ item, index }) => (
          <Slide slide={item} index={index} slideW={slideW} height={height} scrollX={scrollX} onShop={onShop} />
        )}
      />
      <View style={styles.dots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {promoSlides.map((s, i) => (
          <View key={s.id} style={[styles.dot, i === active && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { backgroundColor: '#E8DFD0', borderRadius: radii.xl, overflow: 'hidden', ...shadows.card },
  photo: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', borderRadius: 0, backgroundColor: '#E8DFD0' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(23,43,77,0.34)' },
  content: { position: 'absolute', left: 12, right: 12, bottom: 12, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 16, backgroundColor: 'rgba(18, 35, 58, 0.78)', zIndex: 3, elevation: 3 },
  tag: { fontSize: 11, fontWeight: '800', letterSpacing: 1.6, color: GOLD },
  title: { fontSize: 20, fontWeight: '800', color: colors.white, marginTop: 4, lineHeight: 25, maxWidth: '100%' },
  titleCompact: { fontSize: 18, lineHeight: 22 },
  subtitle: { fontSize: 12, color: '#F3EBDD', marginTop: 4, lineHeight: 17 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: colors.background,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    marginTop: spacing.md,
  },
  btnText: { fontSize: 13, fontWeight: '800', color: colors.primary },
  dots: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: spacing.md },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 22, backgroundColor: colors.primary },
});
