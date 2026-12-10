import { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { colors, radii } from '../constants/theme';

// Soft pulsing placeholder used while content or photos load.
export default function Skeleton({ style }) {
  const o = useRef(new Animated.Value(0.45)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(o, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(o, { toValue: 0.45, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [o]);
  return <Animated.View style={[styles.box, style, { opacity: o }]} />;
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.border, borderRadius: radii.md },
});
