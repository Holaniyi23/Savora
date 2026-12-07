import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { STORAGE_KEYS } from '@savora/shared';
import * as SecureStore from 'expo-secure-store';

const onboardingSlides = [
  {
    id: '1',
    title: 'Discover Amazing Food',
    description: 'Explore thousands of restaurants and cuisines from around the world, all in one place.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=500&fit=crop',
    color: '#ed781e',
  },
  {
    id: '2',
    title: 'Lightning Fast Delivery',
    description: 'Track your order in real-time from kitchen to doorstep. Average delivery in under 30 minutes.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=500&fit=crop',
    color: '#22c55e',
  },
  {
    id: '3',
    title: 'Exclusive Rewards',
    description: 'Earn points on every order, unlock VIP perks, and enjoy members-only deals and discounts.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=500&fit=crop',
    color: '#3b82f6',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const backgroundColor = isDark ? '#171717' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';

  const handleComplete = async () => {
    await SecureStore.setItemAsync(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
    router.replace('/auth/login');
  };

  const slide = onboardingSlides[currentSlide];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <View style={styles.skipContainer}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleComplete}
        >
          <Text style={[styles.skipText, { color: textSecondary }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.slidesContainer}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
          setCurrentSlide(index);
        }}
      >
        {onboardingSlides.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.slideImage} />
            <View style={styles.slideContent}>
              <View style={[styles.colorBar, { backgroundColor: slide.color }]} />
              <Text style={[styles.slideTitle, { color: textPrimary }]}>{slide.title}</Text>
              <Text style={[styles.slideDescription, { color: textSecondary }]}>{slide.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.indicatorsContainer}>
        {onboardingSlides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              {
                backgroundColor: index === currentSlide ? '#ed781e' : textSecondary,
                width: index === currentSlide ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.bottomActions}>
        {currentSlide === onboardingSlides.length - 1 ? (
          <TouchableOpacity style={styles.getStartedButton} onPress={handleComplete}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.nextButton} onPress={() => setCurrentSlide(currentSlide + 1)}>
            <Text style={styles.nextText}>Next</Text>
            <Ionicons name="chevron-forward" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  slidesContainer: {
    flex: 1,
  },
  slide: {
    flex: 1,
    width: '100%',
  },
  slideImage: {
    flex: 1,
    width: '100%',
  },
  slideContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 32,
    paddingBottom: 140,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  colorBar: {
    width: 60,
    height: 4,
    borderRadius: 2,
    marginBottom: 20,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 12,
    color: '#ffffff',
  },
  slideDescription: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: 'rgba(255,255,255,0.9)',
  },
  indicatorsContainer: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  getStartedButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: '#ed781e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStartedText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#ed781e',
  },
  nextText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});

import React from 'react';