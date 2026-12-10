import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/theme';

const NAVY = colors.primary ?? '#183153';
const GOLD = '#C4A46C';

export default function CraftoraSplash({
  message = 'Getting your creative space ready...',
  showName = true,
}) {
  const reveal = useRef(new Animated.Value(0)).current;
  const stroke = useRef(new Animated.Value(0)).current;
  const text = useRef(new Animated.Value(0)).current;
  const drift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const intro = Animated.sequence([
      Animated.timing(reveal, { toValue: 1, duration: 500, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(stroke, { toValue: 1, duration: 650, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(text, { toValue: 1, duration: 550, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]);
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(drift, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(drift, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    intro.start(({ finished }) => { if (finished) loop.start(); });
    return () => { intro.stop(); loop.stop(); };
  }, [reveal, stroke, text, drift]);

  const scale = reveal.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] });
  const strokeScale = stroke.interpolate({ inputRange: [0, 1], outputRange: [0.15, 1] });
  const driftY = drift.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });
  const textY = text.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });

  return (
    <View style={styles.root}>
      <Animated.View style={[styles.composition, { opacity: reveal, transform: [{ scale }, { translateY: driftY }] }]}>
        <View style={styles.mark}>
          <Animated.View style={[styles.brushStroke, styles.strokeBack, { transform: [{ scaleX: strokeScale }, { rotate: '-8deg' }] }]} />
          <Animated.View style={[styles.brushStroke, styles.strokeFront, { transform: [{ scaleX: strokeScale }, { rotate: '5deg' }] }]} />
          <Animated.View style={[styles.brandText, { opacity: text, transform: [{ translateY: textY }] }]}>
            {showName ? <Text style={styles.name}>Craftora</Text> : null}
          </Animated.View>
        </View>
        <Animated.View style={[styles.taglineWrap, { opacity: text, transform: [{ translateY: textY }] }]}>
          <View style={styles.goldRule} />
          <Text style={styles.tagline}>{message}</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors?.background ?? '#F5F0E7' },
  composition: { width: 290, alignItems: 'center', justifyContent: 'center' },
  mark: { width: 270, minHeight: 126, alignItems: 'center', justifyContent: 'center' },
  brushStroke: { position: 'absolute', height: 49, borderRadius: 24, backgroundColor: NAVY },
  strokeBack: { width: 248, top: 38, opacity: 0.88, borderTopLeftRadius: 11, borderBottomRightRadius: 10 },
  strokeFront: { width: 224, top: 43, height: 39, opacity: 0.96, borderTopRightRadius: 10, borderBottomLeftRadius: 9 },
  brandText: { zIndex: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 },
  name: { fontFamily: 'GreatVibes_400Regular', fontSize: 56, lineHeight: 70, color: '#FFFFFF', textShadowColor: 'rgba(0,0,0,0.12)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  taglineWrap: { alignItems: 'center', marginTop: 4, paddingHorizontal: 12 },
  goldRule: { width: 42, height: 2, borderRadius: 2, backgroundColor: GOLD, marginBottom: 12 },
  tagline: { color: NAVY, fontSize: 12, fontWeight: '600', letterSpacing: 0.5, textAlign: 'center', lineHeight: 18 },
});
