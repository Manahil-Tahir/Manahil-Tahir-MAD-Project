import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import useReducedMotion from '../services/useReducedMotion';

// Does one small "pop" every time `trigger` changes (not on first render).
export default function Pulse({ trigger, children, style, scaleTo = 1.25 }) {
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced) return;
    Animated.sequence([
      Animated.timing(scale, { toValue: scaleTo, duration: 120, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 5, tension: 160, useNativeDriver: true }),
    ]).start();
  }, [trigger]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>;
}
