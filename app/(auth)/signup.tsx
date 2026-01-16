import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/store/useAuthStore';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const genres = [
  'Pop', 'Hip-Hop', 'Rock', 'Electronic', 'R&B', 'Jazz',
  'Classical', 'Country', 'Indie', 'Metal', 'Latin', 'K-Pop',
];

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { signup, isLoading } = useAuthStore();
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!username || !email || !password) {
      setError('Please fill in all fields');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    setError('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep(2);
  };

  const handleGenreSelect = (genre: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else if (selectedGenres.length < 5) {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleSignup = async () => {
    if (selectedGenres.length < 3) {
      setError('Please select at least 3 genres');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    await signup(email, password, username);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(tabs)');
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200',
      }}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(2,6,23,0.6)', 'rgba(2,6,23,0.95)']}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={[
              styles.scrollContent,
              { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => (step === 2 ? setStep(1) : router.back())}
            >
              <Ionicons name="arrow-back" size={24} color="#ffffff" />
            </TouchableOpacity>

            <Animated.View
              entering={FadeInDown.duration(600)}
              style={styles.header}
            >
              <View style={styles.stepIndicator}>
                <View
                  style={[
                    styles.stepDot,
                    { backgroundColor: theme.primary },
                  ]}
                />
                <View
                  style={[
                    styles.stepLine,
                    { backgroundColor: step === 2 ? theme.primary : theme.border },
                  ]}
                />
                <View
                  style={[
                    styles.stepDot,
                    {
                      backgroundColor:
                        step === 2 ? theme.primary : theme.border,
                    },
                  ]}
                />
              </View>
              <Text style={styles.title}>
                {step === 1 ? 'Create Account' : 'Your Music Taste'}
              </Text>
              <Text style={styles.subtitle}>
                {step === 1
                  ? 'Start your musical journey today'
                  : 'Select at least 3 genres you love'}
              </Text>
            </Animated.View>

            {step === 1 ? (
              <Animated.View
                entering={FadeInUp.delay(200).duration(600)}
                style={styles.form}
              >
                <Input
                  label="Username"
                  placeholder="Choose a username"
                  icon="person-outline"
                  autoCapitalize="none"
                  value={username}
                  onChangeText={setUsername}
                />

                <Input
                  label="Email"
                  placeholder="Enter your email"
                  icon="mail-outline"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />

                <Input
                  label="Password"
                  placeholder="Create a password"
                  icon="lock-closed-outline"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  error={error}
                />

                <View style={styles.buttonContainer}>
                  <Button title="Continue" onPress={handleNext} fullWidth />
                </View>
              </Animated.View>
            ) : (
              <Animated.View
                entering={FadeInUp.duration(600)}
                style={styles.genresContainer}
              >
                <View style={styles.genreGrid}>
                  {genres.map((genre, index) => {
                    const isSelected = selectedGenres.includes(genre);
                    return (
                      <TouchableOpacity
                        key={genre}
                        onPress={() => handleGenreSelect(genre)}
                        style={[
                          styles.genreChip,
                          isSelected && styles.genreChipSelected,
                          { borderColor: isSelected ? theme.primary : theme.border },
                        ]}
                      >
                        {isSelected ? (
                          <LinearGradient
                            colors={['#9333ea', '#c026d3']}
                            style={styles.genreGradient}
                          >
                            <Text style={styles.genreTextSelected}>{genre}</Text>
                            <Ionicons
                              name="checkmark-circle"
                              size={16}
                              color="#ffffff"
                              style={styles.checkIcon}
                            />
                          </LinearGradient>
                        ) : (
                          <Text style={[styles.genreText, { color: theme.text }]}>
                            {genre}
                          </Text>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {error ? (
                  <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
                ) : null}

                <Text style={[styles.selectionCount, { color: theme.textSecondary }]}>
                  {selectedGenres.length}/5 genres selected
                </Text>

                <View style={styles.buttonContainer}>
                  <Button
                    title="Get Started"
                    onPress={handleSignup}
                    loading={isLoading}
                    fullWidth
                    disabled={selectedGenres.length < 3}
                  />
                </View>
              </Animated.View>
            )}

            {step === 1 && (
              <Animated.View
                entering={FadeInUp.delay(400).duration(600)}
                style={styles.footer}
              >
                <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                  Already have an account?{' '}
                </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                  <Text style={[styles.loginLink, { color: theme.primary }]}>
                    Sign In
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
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
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  stepLine: {
    width: 60,
    height: 2,
    marginHorizontal: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
  form: {
    marginBottom: 24,
  },
  buttonContainer: {
    marginTop: 24,
  },
  genresContainer: {
    flex: 1,
  },
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  genreChip: {
    borderWidth: 2,
    borderRadius: 24,
    overflow: 'hidden',
  },
  genreChipSelected: {
    borderWidth: 0,
  },
  genreGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  genreText: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  genreTextSelected: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  checkIcon: {
    marginLeft: 6,
  },
  error: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
  },
  selectionCount: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 15,
  },
  loginLink: {
    fontSize: 15,
    fontWeight: '600',
  },
});