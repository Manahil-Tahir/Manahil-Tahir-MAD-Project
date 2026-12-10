import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import Pulse from '../../components/Pulse';
import { colors } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

const ICONS = {
  index: ['home', 'home-outline'],
  store: ['storefront', 'storefront-outline'],
  create: ['color-palette', 'color-palette-outline'],
  cart: ['cart', 'cart-outline'],
  profile: ['person', 'person-outline'],
};

function icon(name) {
  return ({ color, size, focused }) => (
    <Ionicons name={focused ? ICONS[name][0] : ICONS[name][1]} size={size} color={color} />
  );
}

function CartIcon({ color, size, focused, count }) {
  return (
    <Pulse trigger={count} scaleTo={1.3}>
      <View>
        <Ionicons name={focused ? ICONS.cart[0] : ICONS.cart[1]} size={size} color={color} />
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
          </View>
        )}
      </View>
    </Pulse>
  );
}

export default function TabsLayout() {
  const { count } = useCart();

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: { display: 'none' },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('index') }} />
        <Tabs.Screen name="store" options={{ title: 'Store', tabBarIcon: icon('store') }} />
        <Tabs.Screen name="create" options={{ title: 'Create', tabBarIcon: icon('create') }} />
        <Tabs.Screen
          name="cart"
          options={{
            title: 'Cart',
            tabBarIcon: ({ color, size, focused }) => (
              <CartIcon color={color} size={size} focused={focused} count={count} />
            ),
          }}
        />
        <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('profile') }} />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute', top: -5, right: -10, minWidth: 17, height: 17, borderRadius: 9,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
});
