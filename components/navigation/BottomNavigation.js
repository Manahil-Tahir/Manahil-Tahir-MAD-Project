import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

const ITEMS = [
  { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home', route: '/(tabs)' },
  { key: 'store', label: 'Store', icon: 'storefront-outline', activeIcon: 'storefront', route: '/(tabs)/store' },
  { key: 'create', label: 'Create', icon: 'color-palette-outline', activeIcon: 'color-palette', route: '/(tabs)/create' },
  { key: 'cart', label: 'Cart', icon: 'cart-outline', activeIcon: 'cart', route: '/(tabs)/cart' },
  { key: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person', route: '/(tabs)/profile' },
];

export default function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { count } = useCart();

  const activeKey =
    pathname === '/' || pathname.includes('(tabs)') && !pathname.includes('/store') && !pathname.includes('/create') && !pathname.includes('/cart') && !pathname.includes('/profile')
      ? 'home'
      : pathname.includes('/store') || pathname.startsWith('/product')
        ? 'store'
        : pathname.includes('/create') || pathname.startsWith('/tutorial') || pathname.startsWith('/kit')
          ? 'create'
          : pathname.includes('/cart') || pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation')
            ? 'cart'
            : 'profile';

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 6) }]}>
      {ITEMS.map((item) => {
        const active = activeKey === item.key;
        return (
          <Pressable
            key={item.key}
            onPress={() => router.navigate(item.route)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
          >
            <View style={styles.iconWrap}>
              <Ionicons name={active ? item.activeIcon : item.icon} size={23} color={active ? colors.primary : colors.textSecondary} />
              {item.key === 'cart' && count > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.label, active && styles.activeLabel]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 60,
    backgroundColor: colors.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 5,
  },
  item: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: 2 },
  iconWrap: { position: 'relative' },
  label: { fontSize: 10, color: colors.textSecondary, fontWeight: '500' },
  activeLabel: { color: colors.primary, fontWeight: '700' },
  pressed: { opacity: 0.65, transform: [{ scale: 0.96 }] },
  badge: {
    position: 'absolute', top: -5, right: -10, minWidth: 16, height: 16,
    borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center',
    justifyContent: 'center', paddingHorizontal: 3,
  },
  badgeText: { color: colors.white, fontSize: 9, fontWeight: '800' },
});
