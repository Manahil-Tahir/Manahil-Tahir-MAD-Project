import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import useReducedMotion from '../services/useReducedMotion';

// Fade + move up (+ optional scale) entrance.
// play=false keeps it hidden until play becomes true. skip=true shows it immediately.
export default function FadeInView({
  children, delay = 0, duration = 450, offsetY = 16, fromScale = 1, play = true, skip = false, style,
}) {
  const reduced = useReducedMotion();
  const p = useRef(new Animated.Value(skip ? 1 : 0)).current;
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !play) return;
    started.current = true;
    if (skip || reduced) {
      p.setValue(1);
      return;
    }
    Animated.timing(p, {
      toValue: 1, duration, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true,
    }).start();
  }, [play, skip, reduced, p, delay, duration]);

  const transform = [{ translateY: p.interpolate({ inputRange: [0, 1], outputRange: [offsetY, 0] }) }];
  if (fromScale !== 1) transform.push({ scale: p.interpolate({ inputRange: [0, 1], outputRange: [fromScale, 1] }) });

  return <Animated.View style={[style, { opacity: p, transform }]}>{children}</Animated.View>;
}
