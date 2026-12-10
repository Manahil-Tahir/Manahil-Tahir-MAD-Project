
import { Stack, useSegments } from 'expo-router';
import { useFonts, GreatVibes_400Regular } from '@expo-google-fonts/great-vibes';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  View,
} from 'react-native';
import CraftoraSplash from '../components/common/CraftoraSplash';
import BottomNavigation from '../components/navigation/BottomNavigation';
import GlobalHeader from '../components/navigation/GlobalHeader';
import NavigationDrawer from '../components/navigation/NavigationDrawer';
import { colors } from '../constants/theme';

import {
  SplashProvider,
  useSplash,
} from '../context/SplashContext';

import { CartProvider, useCart } from '../context/CartContext';
import { OrdersProvider, useOrders } from '../context/OrdersContext';
import { ProfileProvider, useProfile } from '../context/ProfileContext';
import {
  WishlistProvider,
  useWishlist,
} from '../context/WishlistContext';



// Keep the native splash visible until the React layout is ready.
SplashScreen.preventAutoHideAsync().catch(() => {});

function AppGate() {
  const { setRevealed } = useSplash();
  const [fontsLoaded] = useFonts({ GreatVibes_400Regular });
  const segments = useSegments();
  const isSplashRoute = segments.length === 1 && segments[0] === 'index';
  const [drawerVisible, setDrawerVisible] = useState(false);

  const { hydrated: profileReady } = useProfile();
  const { hydrated: ordersReady } = useOrders();
  const { hydrated: cartReady } = useCart();
  const { hydrated: wishlistReady } = useWishlist();

  const [nativeSplashHidden, setNativeSplashHidden] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [finished, setFinished] = useState(false);

  const loaderOpacity = useRef(new Animated.Value(1)).current;
  const timerRef = useRef(null);
  const animationRef = useRef(null);

  const ready =
    fontsLoaded === true &&
    profileReady === true &&
    ordersReady === true &&
    cartReady === true &&
    wishlistReady === true;

  const hideNativeSplash = () => {
    if (nativeSplashHidden) return;

    setNativeSplashHidden(true);

    SplashScreen.hideAsync().catch(() => {});
  };

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setIntroDone(true);
    }, 2500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (!ready || !introDone || finished) return;

    animationRef.current = Animated.timing(loaderOpacity, {
      toValue: 0,
      duration: 450,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });

    animationRef.current.start(({ finished: completed }) => {
      if (completed) {
        setFinished(true);
        setRevealed(true);
      }
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, [
    ready,
    introDone,
    finished,
    loaderOpacity,
    setRevealed,
  ]);

  return (
    <View style={styles.root} onLayout={hideNativeSplash}>
      {finished && !isSplashRoute && (
        <GlobalHeader onMenuPress={() => setDrawerVisible(true)} />
      )}
      <Stack
        style={{ flex: 1 }}
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="orders" />
        <Stack.Screen name="account" />
        <Stack.Screen name="info/[topic]" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="track-order" />
        <Stack.Screen name="contact-us" />
      </Stack>

      {finished && !isSplashRoute && <BottomNavigation />}
      <NavigationDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />

      {!finished && (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFillObject,
            styles.loaderLayer,
            { opacity: loaderOpacity },
          ]}
        >
                   <CraftoraSplash message="Getting your creative space ready..." />
        </Animated.View>
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <ProfileProvider>
      <OrdersProvider>
        <CartProvider>
          <WishlistProvider>
            <SplashProvider>
              <AppGate />
            </SplashProvider>
          </WishlistProvider>
        </CartProvider>
      </OrdersProvider>
    </ProfileProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loaderLayer: {
    zIndex: 100,
    elevation: 100,
  },
});
