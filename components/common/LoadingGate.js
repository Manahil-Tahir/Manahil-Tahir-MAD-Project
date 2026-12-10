import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import HighlighterLoader from './HighlighterLoader';
import { colors } from '../../constants/theme';

// Shows the loader ONLY while `loading` is true. Children are mounted when loading ends.
// <LoadingGate loading={!ready} message="Getting your creative space ready...">...</LoadingGate>
export default function LoadingGate({ loading, message, children }) {
  const [loaderMounted, setLoaderMounted] = useState(loading);
  const loaderOpacity = useRef(new Animated.Value(loading ? 1 : 0)).current;
  const contentOpacity = useRef(new Animated.Value(loading ? 0 : 1)).current;

  useEffect(() => {
    if (loading) {
      setLoaderMounted(true);
      loaderOpacity.setValue(1);
      contentOpacity.setValue(0);
      return undefined;
    }
    const anim = Animated.parallel([
      Animated.timing(loaderOpacity, { toValue: 0, duration: 250, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(contentOpacity, { toValue: 1, duration: 350, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]);
    anim.start(() => setLoaderMounted(false));
    return () => anim.stop();
  }, [loading, loaderOpacity, contentOpacity]);

  return (
    <View style={styles.root}>
      {!loading && (
        <Animated.View style={[styles.root, { opacity: contentOpacity }]}>{children}</Animated.View>
      )}
      {loaderMounted && (
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: loaderOpacity }]} pointerEvents="none">
          <HighlighterLoader fullscreen message={message} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});
