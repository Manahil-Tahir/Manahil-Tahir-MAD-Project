import { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, spacing } from '../../constants/theme';
import usePrefersReducedMotion from '../../services/usePrefersReducedMotion';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const GOLD = '#C4A46C';
const NAVY = colors.primary;

// hand-drawn style zigzag, drawn left to right
const ZIGZAG = 'M8 31 L27 12 L47 32 L67 11 L87 32 L107 12 L127 31 L142 17';
const LENGTH = 230; // a little longer than the real path, so the stroke always completes

// Usage: <HighlighterLoader message="Getting your creative space ready..." />
//        <HighlighterLoader fullscreen />
export default function HighlighterLoader({ message, size = 1, fullscreen = false, style }) {
  const reduce = usePrefersReducedMotion();
  const draw = useRef(new Animated.Value(LENGTH)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let loop;
    if (reduce) {
      // no drawing motion: a gentle, slow fade only
      draw.setValue(0);
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(fade, { toValue: 1, duration: 900, useNativeDriver: false }),
          Animated.timing(fade, { toValue: 0.35, duration: 900, useNativeDriver: false }),
        ])
      );
    } else {
      loop = Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(fade, { toValue: 1, duration: 140, useNativeDriver: false }),
            Animated.timing(draw, {
              toValue: 0,
              duration: 900,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: false,
            }),
          ]),
          Animated.delay(420),
          Animated.timing(fade, { toValue: 0, duration: 280, useNativeDriver: false }),
        ])
      );
    }
    loop.start();
    return () => loop.stop(); // no leftover animation when the loader disappears
  }, [reduce, draw, fade]);

  const body = (
    <View style={styles.center}>
      <Animated.View style={{ opacity: fade }}>
        <Svg width={150 * size} height={44 * size} viewBox="0 0 150 44">
          {/* soft gold highlighter band */}
          <AnimatedPath
            d={ZIGZAG}
            stroke={GOLD}
            strokeOpacity={0.4}
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={[LENGTH, LENGTH]}
            strokeDashoffset={draw}
          />
          {/* navy marker line */}
          <AnimatedPath
            d={ZIGZAG}
            stroke={NAVY}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={[LENGTH, LENGTH]}
            strokeDashoffset={draw}
          />
        </Svg>
      </Animated.View>
      {!!message && <Text style={styles.message}>{message}</Text>}
    </View>
  );

  if (fullscreen) {
    return <View style={[styles.full, style]} accessibilityRole="progressbar" accessibilityLabel={message || 'Loading'}>{body}</View>;
  }
  return <View style={style} accessibilityRole="progressbar" accessibilityLabel={message || 'Loading'}>{body}</View>;
}

const styles = StyleSheet.create({
  full: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
  message: { marginTop: spacing.md, fontSize: 13, fontWeight: '600', color: colors.textSecondary, textAlign: 'center' },
});
