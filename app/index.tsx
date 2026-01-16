import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  Easing,
  FadeIn,
  FadeInUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const pulseScale = useSharedValue(1);
  const waveOffset1 = useSharedValue(0);
  const waveOffset2 = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 800 });
    logoScale.value = withTiming(1, {
      duration: 1000,
      easing: Easing.out(Easing.back(1.5)),
    });

    pulseScale.value = withRepeat(
      withTiming(1.2, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    waveOffset1.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );

    waveOffset2.value = withDelay(
      500,
      withRepeat(
        withTiming(1, { duration: 3500, easing: Easing.linear }),
        -1,
        false
      )
    );

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const pulseAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: 0.3 / pulseScale.value,
  }));

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200',
      }}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(2,6,23,0.7)', 'rgba(147,51,234,0.3)', 'rgba(2,6,23,0.95)']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Animated.View style={[styles.pulse, pulseAnimatedStyle]}>
              <LinearGradient
                colors={['#9333ea', '#c026d3']}
                style={styles.pulseGradient}
              />
            </Animated.View>
            <Animated.View style={[styles.logoWrapper, logoAnimatedStyle]}>
              <LinearGradient
                colors={['#9333ea', '#c026d3', '#7c3aed']}
                style={styles.logo}
              >
                <Ionicons name="musical-notes" size={48} color="#ffffff" />
              </LinearGradient>
            </Animated.View>
          </View>

          <Animated.View entering={FadeInUp.delay(400).duration(600)}>
            <Text style={styles.title}>SonicWave</Text>
            <Text style={styles.tagline}>Feel the Music</Text>
          </Animated.View>

          <Animated.View
            entering={FadeIn.delay(1200).duration(800)}
            style={styles.loadingContainer}
          >
            <View style={styles.loadingBar}>
              <LinearGradient
                colors={['#9333ea', '#c026d3', '#22d3ee']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loadingFill}
              />
            </View>
          </Animated.View>
        </View>

        <Animated.Text
          entering={FadeIn.delay(1500).duration(600)}
          style={styles.footer}
        >
          Premium Music Experience
        </Animated.Text>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  pulse: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    overflow: 'hidden',
  },
  pulseGradient: {
    flex: 1,
    borderRadius: 80,
  },
  logoWrapper: {
    shadowColor: '#9333ea',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '500',
  },
  loadingContainer: {
    marginTop: 48,
    width: 200,
  },
  loadingBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingFill: {
    height: '100%',
    width: '60%',
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '500',
  },
});