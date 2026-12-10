
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GreatVibes_400Regular } from '@expo-google-fonts/great-vibes';
import { useEffect, useRef } from 'react';
import {
  Animated,
  StatusBar,
  StyleSheet,
  Text,
  View
} from 'react-native';

const NAVY = '#172B4D';
const BEIGE = '#F3EBDD';
const GOLD = '#C4A46C';

export default function SplashScreen() {
  const router = useRouter();

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.65)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titlePosition = useRef(new Animated.Value(20)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const lineWidth = useRef(new Animated.Value(0)).current;
  const dotOne = useRef(new Animated.Value(0.3)).current;
  const dotTwo = useRef(new Animated.Value(0.3)).current;
  const dotThree = useRef(new Animated.Value(0.3)).current;
  const brushTilt = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const introAnimation = Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 5,
          tension: 55,
          useNativeDriver: true,
        }),
      ]),

      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(titlePosition, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(lineWidth, {
          toValue: 1,
          duration: 450,
          useNativeDriver: false,
        }),
      ]),

      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]);

    introAnimation.start();

    const makeDotAnimation = (dot, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: 1,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0.3,
            duration: 350,
            useNativeDriver: true,
          }),
        ])
      );

    const dotAnimationOne = makeDotAnimation(dotOne, 0);
    const dotAnimationTwo = makeDotAnimation(dotTwo, 180);
    const dotAnimationThree = makeDotAnimation(dotThree, 360);

    dotAnimationOne.start();
    dotAnimationTwo.start();
    dotAnimationThree.start();

    const brushAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(brushTilt, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(brushTilt, { toValue: 0, duration: 450, useNativeDriver: true }),
      ])
    );
    brushAnimation.start();

    const timer = setTimeout(() => {
      router.replace('/(tabs)');
    }, 3500);

    return () => {
      clearTimeout(timer);
      introAnimation.stop();
      dotAnimationOne.stop();
      dotAnimationTwo.stop();
      dotAnimationThree.stop();
      brushAnimation.stop();
    };
  }, []);

  const brushRotation = brushTilt.interpolate({
    inputRange: [0, 1],
    outputRange: ['-12deg', '12deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={BEIGE}
      />

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <View style={styles.logoBorder} />
          <Animated.View style={{ transform: [{ rotate: brushRotation }] }}>
            <Ionicons name="brush" size={76} color={GOLD} />
          </Animated.View>

          
        </Animated.View>

        <Animated.Text
          style={[
            styles.brandName,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titlePosition }],
            },
          ]}
        >
          Craftora
        </Animated.Text>

        <Animated.View
          style={[
            styles.goldLine,
            {
              width: lineWidth.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 65],
              }),
            },
          ]}
        />

        <Animated.Text
          style={[
            styles.tagline,
            { opacity: taglineOpacity },
          ]}
        >
          Create. Imagine. Inspire.
        </Animated.Text>

        <Animated.Text
          style={[
            styles.subtitle,
            { opacity: taglineOpacity },
          ]}
        >
          Your world of creativity
        </Animated.Text>
      </View>

      <View style={styles.bottom}>
        <View style={styles.loadingDots}>
          <Animated.View
            style={[styles.dot, { opacity: dotOne }]}
          />
          <Animated.View
            style={[styles.dot, styles.goldDot, { opacity: dotTwo }]}
          />
          <Animated.View
            style={[styles.dot, { opacity: dotThree }]}
          />
        </View>

        <Text style={styles.bottomText}>
          MADE FOR CREATIVE MINDS
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BEIGE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  logoBorder: {
    position: 'absolute',
    width: 205,
    height: 205,
    borderRadius: 103,
    borderWidth: 1.5,
    borderColor: GOLD,
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  brandName: {
    fontFamily: 'GreatVibes_400Regular',
    fontSize: 50,
    lineHeight: 58,
    color: NAVY,
    marginTop: 8,
  },

  goldLine: {
    height: 2,
    backgroundColor: GOLD,
    marginTop: 17,
    marginBottom: 15,
    borderRadius: 2,
  },

  tagline: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: NAVY,
  },

  subtitle: {
    fontSize: 13,
    color: NAVY,
    opacity: 0.7,
    marginTop: 9,
  },

  bottom: {
    position: 'absolute',
    bottom: 42,
    alignItems: 'center',
  },

  loadingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 20,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: NAVY,
  },

  goldDot: {
    backgroundColor: GOLD,
  },

  bottomText: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '600',
    color: NAVY,
  },
});
