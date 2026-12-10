import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';
import useReducedMotion from '../services/useReducedMotion';

// Heart that pops when liked and shrinks slightly when removed.
export default function AnimatedHeart({ liked, size = 22, color = colors.primary, likedColor = colors.danger }) {
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced) return;
    if (liked) {
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.4, duration: 130, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, friction: 4, tension: 150, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.sequence([
        Animated.timing(scale, { toValue: 0.8, duration: 90, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 140, useNativeDriver: true }),
      ]).start();
    }
  }, [liked]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Ionicons name={liked ? 'heart' : 'heart-outline'} size={size} color={liked ? likedColor : color} />
    </Animated.View>
  );
}
