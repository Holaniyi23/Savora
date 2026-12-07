import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useCartStore } from '@/hooks/useCartStore';

const categories = [
  { id: '1', name: 'Popular', icon: 'flame' },
  { id: '2', name: 'Italian', icon: 'pizza' },
  { id: '3', name: 'Burgers', icon: 'fast-food' },
  { id: '4', name: 'Asian', icon: 'rice' },
  { id: '5', name: 'Healthy', icon: 'leaf' },
  { id: '6', name: 'Desserts', icon: 'ice-cream' },
  { id: '7', name: 'Drinks', icon: 'wine' },
  { id: '8', name: 'Breakfast', icon: 'sunny' },
];

const popularRestaurants = [
  {
    id: '1',
    name: 'La Trattoria',
    cuisine: 'Italian',
    rating: 4.8,
    reviewCount: 1240,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '2',
    name: 'Burger House',
    cuisine: 'American',
    rating: 4.6,
    reviewCount: 890,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '3',
    name: 'Sakura Sushi',
    cuisine: 'Japanese',
    rating: 4.9,
    reviewCount: 2100,
    deliveryTime: '30-40 min',
    deliveryFee: 3.99,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '4',
    name: 'Green Bowl',
    cuisine: 'Healthy',
    rating: 4.7,
    reviewCount: 560,
    deliveryTime: '15-25 min',
    deliveryFee: 0.99,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    isOpen: true,
  },
];

const featuredItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    restaurant: 'La Trattoria',
    price: 18.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop',
    tags: ['Vegetarian', 'Popular'],
  },
  {
    id: '2',
    name: 'Wagyu Burger',
    restaurant: 'Burger House',
    price: 24.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
    tags: ['Bestseller'],
  },
  {
    id: '3',
    name: 'Salmon Sashimi',
    restaurant: 'Sakura Sushi',
    price: 22.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop',
    tags: ['Gluten-Free'],
  },
  {
    id: '4',
    name: 'Acai Bowl',
    restaurant: 'Green Bowl',
    price: 14.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop',
    tags: ['Vegan', 'Healthy'],
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const { itemCount } = useCartStore();

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const handleRefresh = () => {
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const [refreshing, setRefreshing] = React.useState(false);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#ed781e']} />
      }
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={20} color="#ed781e" />
            <Text style={[styles.locationText, { color: textPrimary }]}>123 Main St, New York</Text>
            <Ionicons name="chevron-down" size={16} color={textSecondary} />
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={textPrimary} />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount > 9 ? '9+' : itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={22} color={textSecondary} style={styles.searchIcon} />
          <Text style={[styles.searchPlaceholder, { color: textSecondary }]}>Search restaurants, cuisines...</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textPrimary }]}>Categories</Text>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.categoryItem, { backgroundColor: cardBackground, borderColor }]}
              onPress={() => router.push('/menu')}
            >
              <View style={styles.categoryIcon}>
                <Ionicons name={item.icon} size={24} color="#ed781e" />
              </View>
              <Text style={[styles.categoryName, { color: textPrimary }]}>{item.name}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Popular Restaurants</Text>
          <TouchableOpacity onPress={() => router.push('/menu')}>
            <Text style={styles.seeAll}>See All</Text>
            <Ionicons name="chevron-forward" size={18} color="#ed781e" />
          </TouchableOpacity>
        </View>
        <FlatList
          data={popularRestaurants}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.restaurantList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.restaurantCard}
              onPress={() => router.push('/menu')}
            >
              <Image source={{ uri: item.image }} style={styles.restaurantImage} />
              <View style={[styles.restaurantInfo, { backgroundColor: cardBackground }]}>
                <View style={styles.restaurantHeader}>
                  <Text style={[styles.restaurantName, { color: textPrimary }]}>{item.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text style={[styles.rating, { color: textPrimary }]}>{item.rating}</Text>
                    <Text style={[styles.reviewCount, { color: textSecondary }]}>({item.reviewCount})</Text>
                  </View>
                </View>
                <Text style={[styles.restaurantCuisine, { color: textSecondary }]}>{item.cuisine}</Text>
                <View style={styles.restaurantMeta}>
                  <View style={styles.metaItem}>
                    <Ionicons name="time" size={12} color={textSecondary} />
                    <Text style={[styles.metaText, { color: textSecondary }]}>{item.deliveryTime}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Ionicons name="cash" size={12} color={textSecondary} />
                    <Text style={[styles.metaText, { color: textSecondary }]}>${item.deliveryFee.toFixed(2)} delivery</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: item.isOpen ? '#dcfce7' : '#fee2e2' }]}>
                    <Text style={[styles.statusText, { color: item.isOpen ? '#166534' : '#991b1b' }]}>
                      {item.isOpen ? 'Open' : 'Closed'}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Recommended for You</Text>
          <TouchableOpacity onPress={() => router.push('/menu')}>
            <Text style={styles.seeAll}>See All</Text>
            <Ionicons name="chevron-forward" size={18} color="#ed781e" />
          </TouchableOpacity>
        </View>
        <FlatList
          data={featuredItems}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.itemList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.itemCard}
              onPress={() => router.push(`/food/${item.id}`)}
            >
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={[styles.itemInfo, { backgroundColor: cardBackground }]}>
                <Text style={[styles.itemName, { color: textPrimary }]}>{item.name}</Text>
                <Text style={[styles.itemRestaurant, { color: textSecondary }]}>{item.restaurant}</Text>
                <View style={styles.itemFooter}>
                  <View style={styles.itemRating}>
                    <Ionicons name="star" size={12} color="#fbbf24" />
                    <Text style={[styles.rating, { color: textPrimary }]}>{item.rating}</Text>
                  </View>
                  <Text style={[styles.itemPrice, { color: textPrimary }]}>${item.price.toFixed(2)}</Text>
                </View>
                <View style={styles.itemTags}>
                  {item.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  notificationButton: {
    padding: 8,
    borderRadius: 12,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchPlaceholder: {
    fontSize: 16,
    fontWeight: '400',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ed781e',
  },
  categoryList: {
    paddingVertical: 4,
    gap: 10,
  },
  categoryItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    minWidth: 80,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  restaurantList: {
    paddingVertical: 4,
    gap: 12,
  },
  restaurantCard: {
    width: 280,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  restaurantImage: {
    width: '100%',
    height: 160,
  },
  restaurantInfo: {
    padding: 12,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 12,
    fontWeight: '400',
  },
  restaurantCuisine: {
    fontSize: 13,
    fontWeight: '400',
    marginBottom: 8,
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    marginLeft: 'auto',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  itemList: {
    paddingVertical: 4,
    gap: 12,
  },
  itemCard: {
    width: 200,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemImage: {
    width: '100%',
    height: 140,
  },
  itemInfo: {
    padding: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  itemRestaurant: {
    fontSize: 12,
    fontWeight: '400',
    marginBottom: 8,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  itemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
    backgroundColor: '#fef7ee',
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ed781e',
  },
  bottomSpacer: {
    height: 100,
  },
});

import React from 'react';