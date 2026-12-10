import { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import useReducedMotion from '../services/useReducedMotion';

// Drop-in replacement for Pressable with a small press-down scale.
// `style` goes on the inner animated view and may be a function ({ pressed }) => style.
export default function AnimatedPressable({ style, children, scaleTo = 0.96, onPressIn, onPressOut, ...rest }) {
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;
  const go = (v, d) => {
    if (reduced) return;
    Animated.timing(scale, { toValue: v, duration: d, useNativeDriver: true }).start();
  };
  return (
    <Pressable
      {...rest}
      onPressIn={(e) => { go(scaleTo, 90); if (onPressIn) onPressIn(e); }}
      onPressOut={(e) => { go(1, 160); if (onPressOut) onPressOut(e); }}
    >
      {({ pressed }) => (
        <Animated.View style={[typeof style === 'function' ? style({ pressed }) : style, { transform: [{ scale }] }]}>
          {children}
        </Animated.View>
      )}
    </Pressable>
  );
}
