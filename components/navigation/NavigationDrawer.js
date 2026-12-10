import { useEffect, useRef, useState } from 'react';
import { Modal, View, Text, Pressable, ScrollView, Animated, Easing, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, radii } from '../../constants/theme';
import * as categoryData from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useOrders } from '../../context/OrdersContext';
import { tutorialCategories, tutorialLevels } from '../../data/tutorials';

const GOLD = '#C4A46C';

// route: where the item goes. Every route below already exists in the app.
const SECTIONS = [
  {
    title: 'SHOP & DISCOVER',
    items: [
      { key: 'home', label: 'Home', icon: 'home-outline', home: true },
      { key: 'store', label: 'Shop All Products', icon: 'storefront-outline', route: '/store' },
      { key: 'categories', label: 'Categories', icon: 'grid-outline', expandable: true },
      { key: 'wishlist', label: 'Wishlist', icon: 'heart-outline', route: '/wishlist', badge: 'wishlist' },
      { key: 'cart', label: 'My Cart', icon: 'cart-outline', route: '/cart', badge: 'cart' },
    ],
  },
  {
    title: 'CREATE & GIFT',
    items: [
      { key: 'create', label: 'Create', icon: 'color-palette-outline', expandable: true },
      { key: 'gift-builder', label: 'Gift Box Builder', icon: 'gift-outline', route: '/gift-box-builder' },
    ],
  },
  {
    title: 'YOUR ACCOUNT',
    items: [
      { key: 'profile', label: 'My Profile', icon: 'person-outline', route: '/profile' },
      { key: 'orders', label: 'My Orders', icon: 'receipt-outline', route: '/orders', badge: 'orders' },
      { key: 'track-order', label: 'Track My Order', icon: 'navigate-outline', route: '/track-order' },
      { key: 'addresses', label: 'Saved Addresses', icon: 'location-outline', route: '/profile' },
    ],
  },
  {
    title: 'MORE',
    items: [
      { key: 'about', label: 'About Us', icon: 'information-circle-outline', route: '/info/about' },
      { key: 'settings', label: 'Settings', icon: 'settings-outline', route: '/settings' },
      { key: 'help', label: 'Help & Support', icon: 'help-circle-outline', route: '/info/help' },
      { key: 'contact', label: 'Contact Us', icon: 'mail-outline', route: '/contact-us' },
      { key: 'privacy', label: 'Privacy Policy', icon: 'shield-checkmark-outline', route: '/info/privacy' },
      { key: 'terms', label: 'Terms & Conditions', icon: 'document-text-outline', route: '/info/terms' },
    ],
  },
];

// Usage: <NavigationDrawer visible={open} onClose={() => setOpen(false)} />
export default function NavigationDrawer({ visible, onClose }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const drawerW = Math.min(320, Math.round(width * 0.82));
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { orders } = useOrders();
  const [mounted, setMounted] = useState(visible);
  const [catsOpen, setCatsOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [tutorialsOpen, setTutorialsOpen] = useState(false);
  const x = useRef(new Animated.Value(-drawerW)).current;
  const overlay = useRef(new Animated.Value(0)).current;
  const pendingRoute = useRef(null);

  const categories = Array.isArray(categoryData.categories) ? categoryData.categories : [];
  const badges = { cart: cartCount, wishlist: wishCount, orders: orders.length };

  useEffect(() => {
    let anim;
    if (visible) {
      setMounted(true);
      x.setValue(-drawerW);
      overlay.setValue(0);
      anim = Animated.parallel([
        Animated.timing(x, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(overlay, { toValue: 1, duration: 260, useNativeDriver: true }),
      ]);
      anim.start();
    } else {
      anim = Animated.parallel([
        Animated.timing(x, { toValue: -drawerW, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(overlay, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]);
      anim.start(({ finished }) => {
        if (!finished) return;
        setMounted(false);
        const route = pendingRoute.current;
        pendingRoute.current = null;
        if (route) router.push(route);
      });
    }
    return () => anim && anim.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // close first, then navigate (so the drawer never stays on top of the next screen)
  const go = (route) => {
    pendingRoute.current = route || null;
    onClose();
  };

  return (
    <Modal visible={mounted} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.overlay, { opacity: overlay }]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close menu"
          />
        </Animated.View>

        <Animated.View style={[styles.drawer, { width: drawerW, transform: [{ translateX: x }] }]}>
          <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
            <View style={styles.headerRow}>
              <View style={styles.logo}>
                <Ionicons name="brush" size={22} color={GOLD} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.brand}>CRAFTORA</Text>
                <Text style={styles.slogan}>Create. Craft. Inspire.</Text>
              </View>
              <Pressable
                onPress={onClose}
                style={styles.closeBtn}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close menu"
              >
                <Ionicons name="close" size={24} color={colors.white} />
              </Pressable>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }} showsVerticalScrollIndicator={false}>
            {SECTIONS.map((section) => (
              <View key={section.title}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                {section.items.map((item) => {
                  const badge = item.badge ? badges[item.badge] : 0;
                  const open = item.key === 'categories' ? catsOpen : item.key === 'create' ? createOpen : false;
                  return (
                    <View key={item.key}>
                      <Pressable
                        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
                        onPress={() => {
                          if (item.key === 'categories') setCatsOpen((v) => !v);
                          else if (item.key === 'create') setCreateOpen((v) => !v);
                          else if (item.home) go('/(tabs)');
                          else go(item.route);
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={item.label}
                        accessibilityState={item.expandable ? { expanded: open } : undefined}
                      >
                        <Ionicons name={item.icon} size={22} color={colors.primary} />
                        <Text style={styles.label}>{item.label}</Text>
                        {badge > 0 && (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{badge}</Text>
                          </View>
                        )}
                        {item.expandable && (
                          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
                        )}
                      </Pressable>
                      {open && item.key === 'categories' && categories.map((c) => (
                        <Pressable key={c.id} style={({ pressed }) => [styles.subRow, pressed && styles.rowPressed]} onPress={() => go({ pathname: '/store', params: { category: c.id } })} accessibilityRole="button" accessibilityLabel={`Category ${c.name}`}>
                          <Text style={styles.subLabel}>{c.name}</Text>
                        </Pressable>
                      ))}
                      {open && item.key === 'create' && (
                        <View>
                          <Pressable style={styles.subRow} onPress={() => setTutorialsOpen((v) => !v)}><Text style={styles.subLabel}>DIY Tutorials</Text><Ionicons name={tutorialsOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.textSecondary} /></Pressable>
                          {tutorialsOpen && <View style={styles.nestedGroup}>
                            <Text style={styles.nestedHeading}>Skill level</Text>
                            {tutorialLevels.map((level) => <Pressable key={level} style={styles.nestedRow} onPress={() => go({ pathname: '/create', params: { tab: 'tutorials', level } })}><Text style={styles.nestedLabel}>{level}</Text></Pressable>)}
                            <Text style={styles.nestedHeading}>Topics</Text>
                            {tutorialCategories.map((topic) => <Pressable key={topic.id} style={styles.nestedRow} onPress={() => go({ pathname: '/create', params: { tab: 'tutorials', category: topic.id } })}><Text style={styles.nestedLabel}>{topic.name}</Text></Pressable>)}
                          </View>}
                          <Pressable style={styles.subRow} onPress={() => go({ pathname: '/create', params: { tab: 'kits' } })}><Text style={styles.subLabel}>Craft Kits</Text></Pressable>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            ))}

            <View style={styles.accountNote}>
              <Ionicons name="phone-portrait-outline" size={18} color={colors.textSecondary} />
              <Text style={styles.accountText}>
                No sign in needed. Craftora has no accounts - your cart, wishlist and orders stay on this phone.
              </Text>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { backgroundColor: 'rgba(23,43,77,0.55)' },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#FFF9F0',
    borderTopRightRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    overflow: 'hidden',
  },
  header: { backgroundColor: colors.primary, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logo: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 20, fontWeight: '800', letterSpacing: 2, color: colors.white },
  slogan: { fontSize: 12, color: GOLD, marginTop: 2, fontWeight: '600' },
  closeBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.textSecondary, paddingHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48, paddingHorizontal: spacing.lg },
  rowPressed: { backgroundColor: colors.background },
  label: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  subRow: { minHeight: 42, justifyContent: 'center', paddingLeft: spacing.lg + 22 + spacing.md, paddingRight: spacing.lg },
  subLabel: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  nestedGroup: { marginLeft: spacing.lg + 22, paddingLeft: spacing.md, borderLeftWidth: 1, borderLeftColor: colors.border },
  nestedHeading: { fontSize: 10, fontWeight: '800', letterSpacing: 1, color: colors.textSecondary, marginTop: spacing.sm, marginBottom: 2 },
  nestedRow: { paddingVertical: 7 },
  nestedLabel: { fontSize: 12, color: colors.textSecondary },
  badge: { minWidth: 22, height: 22, borderRadius: 11, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  badgeText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  accountNote: { flexDirection: 'row', gap: spacing.sm, margin: spacing.lg, marginTop: spacing.xl, padding: spacing.md, backgroundColor: colors.background, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border },
  accountText: { flex: 1, fontSize: 12, color: colors.textSecondary, lineHeight: 17 },
});
