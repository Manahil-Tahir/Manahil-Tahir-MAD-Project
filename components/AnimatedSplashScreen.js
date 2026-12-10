import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';

const NAVY = '#172B4D';
const BEIGE = '#F3EBDD';
const GOLD = '#C4A46C';

const STAGE = 220;
// paper-confetti diamonds around the logo: angle (deg), distance from centre, size
const SPARKS = [
  { a: -60, r: 86, s: 9 }, { a: -8, r: 94, s: 7 }, { a: 42, r: 90, s: 10 },
  { a: 112, r: 92, s: 7 }, { a: 162, r: 88, s: 9 }, { a: 218, r: 94, s: 7 },
];

// props: ready (app data restored), onReveal (fade-out starts), onFinish (splash fully gone)
export default function AnimatedSplashScreen({ ready, onReveal, onFinish }) {
  const insets = useSafeAreaInsets();
  const [introDone, setIntroDone] = useState(false);
  const hid = useRef(false);

  const logoO = useRef(new Animated.Value(0)).current;
  const logoS = useRef(new Animated.Value(0.82)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const sparks = useRef(SPARKS.map(() => new Animated.Value(0))).current;
  const titleP = useRef(new Animated.Value(0)).current;
  const tagP = useRef(new Animated.Value(0)).current;
  const dotsO = useRef(new Animated.Value(0)).current;
  const dots = useRef([0, 1, 2].map(() => new Animated.Value(0.3))).current;
  const exit = useRef(new Animated.Value(1)).current;

  // hide the native splash only once this screen is on screen (no blank flash)
  const onLayout = () => {
    if (hid.current) return;
    hid.current = true;
    SplashScreen.hideAsync().catch(() => {});
  };

  useEffect(() => {
    let cancelled = false;
    let intro = null;
    let loop = null;
    let timer = null;

    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then((reduce) => {
        if (cancelled) return;
        if (reduce) {
          [logoO, logoS, titleP, tagP, dotsO].forEach((v) => v.setValue(1));
          sparks.forEach((v) => v.setValue(1));
          dots.forEach((v) => v.setValue(1));
          timer = setTimeout(() => setIntroDone(true), 700);
          return;
        }
        const ease = Easing.out(Easing.cubic);
        const t = (v, to, duration, delay = 0) =>
          Animated.timing(v, { toValue: to, duration, delay, easing: ease, useNativeDriver: true });

        intro = Animated.parallel([
          t(logoO, 1, 650),
          t(logoS, 1, 800),
          t(spin, 1, 2600),
          Animated.stagger(90, sparks.map((v) => t(v, 1, 700, 350))),
          t(titleP, 1, 550, 750),
          t(tagP, 1, 550, 1050),
          t(dotsO, 1, 300, 1300),
          Animated.delay(2500), // keeps the screen visible a moment before moving on
        ]);
        intro.start(({ finished }) => finished && setIntroDone(true));

        loop = Animated.loop(
          Animated.stagger(
            160,
            dots.map((d) =>
              Animated.sequence([
                Animated.timing(d, { toValue: 1, duration: 320, useNativeDriver: true }),
                Animated.timing(d, { toValue: 0.3, duration: 320, useNativeDriver: true }),
              ])
            )
          )
        );
        loop.start();
      });

    return () => {
      cancelled = true;
      if (intro) intro.stop();
      if (loop) loop.stop();
      if (timer) clearTimeout(timer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // leave only when the intro is finished AND the saved cart / orders are loaded
  useEffect(() => {
    if (!introDone || !ready) return;
    if (onReveal) onReveal();
    Animated.timing(exit, { toValue: 0, duration: 450, easing: Easing.inOut(Easing.cubic), useNativeDriver: true })
      .start(() => onFinish && onFinish());
  }, [introDone, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const spinDeg = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '35deg'] });

  return (
    <Animated.View style={[styles.root, { opacity: exit }]} onLayout={onLayout}>
      <View style={styles.center}>
        <View style={styles.stage}>
          <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate: spinDeg }] }]}>
            {SPARKS.map((sp, i) => {
              const rad = (sp.a * Math.PI) / 180;
              const v = sparks[i];
              return (
                <Animated.View
                  key={i}
                  style={{
                    position: 'absolute',
                    left: STAGE / 2 + sp.r * Math.cos(rad) - sp.s / 2,
                    top: STAGE / 2 + sp.r * Math.sin(rad) - sp.s / 2,
                    width: sp.s,
                    height: sp.s,
                    borderRadius: 2,
                    backgroundColor: i % 2 === 0 ? GOLD : NAVY,
                    opacity: v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 1, 0.65] }),
                    transform: [
                      { scale: v },
                      { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '135deg'] }) },
                    ],
                  }}
                />
              );
            })}
          </Animated.View>

          <Animated.View style={[styles.logoWrap, { opacity: logoO, transform: [{ scale: logoS }] }]}>
            <View style={styles.logoRing} />
            <View style={styles.logo}>
              <Text style={styles.logoLetter}>C</Text>
            </View>
          </Animated.View>
        </View>

        <Animated.Text
          style={[
            styles.title,
            { opacity: titleP, transform: [{ translateY: titleP.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] },
          ]}
        >
          CRAFTORA
        </Animated.Text>
        <Animated.Text
          style={[
            styles.tagline,
            { opacity: tagP, transform: [{ translateY: tagP.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] },
          ]}
        >
          Create. Craft. Inspire.
        </Animated.Text>
      </View>

      <Animated.View style={[styles.dots, { bottom: insets.bottom + 56, opacity: dotsO }]}>
        {dots.map((d, i) => (
          <Animated.View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor: i === 1 ? GOLD : NAVY,
                opacity: d,
                transform: [{ scale: d.interpolate({ inputRange: [0.3, 1], outputRange: [0.8, 1.15] }) }],
              },
            ]}
          />
        ))}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFillObject, backgroundColor: BEIGE, zIndex: 999, elevation: 999 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stage: { width: STAGE, height: STAGE, alignItems: 'center', justifyContent: 'center' },
  logoWrap: { width: 120, height: 120, alignItems: 'center', justifyContent: 'center' },
  logoRing: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60, borderWidth: 1.5, borderColor: GOLD,
  },
  logo: { width: 100, height: 100, borderRadius: 50, backgroundColor: NAVY, alignItems: 'center', justifyContent: 'center' },
  logoLetter: { fontSize: 56, fontWeight: '800', color: BEIGE, marginTop: -2 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: 7, color: NAVY, marginTop: 6, paddingLeft: 7 },
  tagline: { fontSize: 13, fontWeight: '500', letterSpacing: 1.5, color: NAVY, marginTop: 10 },
  dots: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
