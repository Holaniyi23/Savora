import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useCartStore } from '@/hooks/useCartStore';

const mockCategories = [
  { id: '1', name: 'Popular', itemCount: 12 },
  { id: '2', name: 'Appetizers', itemCount: 8 },
  { id: '3', name: 'Main Courses', itemCount: 15 },
  { id: '4', name: 'Pizza', itemCount: 10 },
  { id: '5', name: 'Pasta', itemCount: 8 },
  { id: '6', name: 'Salads', itemCount: 6 },
  { id: '7', name: 'Desserts', itemCount: 7 },
  { id: '8', name: 'Drinks', itemCount: 12 },
];

const mockMenuItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, San Marzano tomatoes, basil, extra virgin olive oil',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop',
    categoryId: '4',
    tags: ['Vegetarian', 'Popular'],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 20,
    rating: 4.8,
    reviewCount: 245,
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni, mozzarella, tomato sauce, oregano',
    price: 20.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop',
    categoryId: '4',
    tags: ['Popular', 'Spicy'],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: true,
    preparationTime: 20,
    rating: 4.7,
    reviewCount: 189,
  },
  {
    id: '3',
    name: 'Spaghetti Carbonara',
    description: 'Spaghetti, pancetta, egg, Pecorino Romano, black pepper',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&h=200&fit=crop',
    categoryId: '5',
    tags: ['Popular'],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 18,
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: '4',
    name: 'Caesar Salad',
    description: 'Romaine lettuce, parmesan, croutons, Caesar dressing, anchovies',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=200&fit=crop',
    categoryId: '6',
    tags: ['Vegetarian'],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 10,
    rating: 4.5,
    reviewCount: 98,
  },
  {
    id: '5',
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa powder',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop',
    categoryId: '7',
    tags: ['Vegetarian', 'Popular'],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 5,
    rating: 4.8,
    reviewCount: 156,
  },
  {
    id: '6',
    name: 'Garlic Bread',
    description: 'Fresh baked bread, garlic butter, parsley, parmesan',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1573140247632-f8ca95d2f6d6?w=300&h=200&fit=crop',
    categoryId: '2',
    tags: ['Vegetarian', 'Popular'],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 8,
    rating: 4.6,
    reviewCount: 87,
  },
];

export default function MenuScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const { itemCount } = useCartStore();
  const [selectedCategory, setSelectedCategory] = React.useState(categoryId || '1');
  const [refreshing, setRefreshing] = React.useState(false);

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const filteredItems = mockMenuItems.filter(
    (item) => item.categoryId === selectedCategory
  );

  const handleRefresh = () => {
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[styles.restaurantName, { color: textPrimary }]}>La Trattoria</Text>
          <Text style={[styles.restaurantCuisine, { color: textSecondary }]}>Italian • 4.8 ⭐ • 25-35 min</Text>
        </View>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="cart-outline" size={26} color={textPrimary} />
          {itemCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{itemCount > 9 ? '9+' : itemCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={[styles.categoryBar, { borderBottomColor: borderColor }]}>
        <FlatList
          data={mockCategories}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                {
                  backgroundColor: selectedCategory === item.id ? '#ed781e' : 'transparent',
                  borderColor: selectedCategory === item.id ? '#ed781e' : borderColor,
                },
              ]}
              onPress={() => setSelectedCategory(item.id)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  { color: selectedCategory === item.id ? '#ffffff' : textPrimary },
                ]}
              >
                {item.name}
              </Text>
              <Text
                style={[
                  styles.categoryItemCount,
                  { color: selectedCategory === item.id ? 'rgba(255,255,255,0.7)' : textSecondary },
                ]}
              >
                {item.itemCount}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      <ScrollView
        style={styles.menuList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#ed781e']} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.menuContent}
      >
        {filteredItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={48} color={textSecondary} />
            <Text style={[styles.emptyText, { color: textPrimary }]}>No items in this category</Text>
            <Text style={[styles.emptySubtext, { color: textSecondary }]}>Check back later for new additions</Text>
          </View>
        ) : (
          filteredItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuItem, { backgroundColor: cardBackground, borderColor }]}
              onPress={() => router.push(`/food/${item.id}`)}
            >
              <Image source={{ uri: item.image }} style={styles.menuItemImage} />
              <View style={styles.menuItemContent}>
                <View style={styles.menuItemHeader}>
                  <View style={styles.menuItemTitleContainer}>
                    <Text style={[styles.menuItemName, { color: textPrimary }]}>{item.name}</Text>
                    <Text style={[styles.menuItemDesc, { color: textSecondary }]}>{item.description}</Text>
                  </View>
                  <Text style={[styles.menuItemPrice, { color: textPrimary }]}>${item.price.toFixed(2)}</Text>
                </View>
                <View style={styles.menuItemFooter}>
                  <View style={styles.menuItemTags}>
                    {item.tags.map((tag) => (
                      <View key={tag} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                    {item.isVegetarian && (
                      <View style={[styles.tag, { backgroundColor: '#dcfce7' }]}>
                        <Text style={[styles.tagText, { color: '#166534' }]}>Vegetarian</Text>
                      </View>
                    )}
                    {item.isSpicy && (
                      <View style={[styles.tag, { backgroundColor: '#fee2e2' }]}>
                        <Text style={[styles.tagText, { color: '#991b1b' }]}>Spicy</Text>
                      </View>
                    )}
                    {item.isGlutenFree && (
                      <View style={[styles.tag, { backgroundColor: '#fef3c7' }]}>
                        <Text style={[styles.tagText, { color: '#92400e' }]}>Gluten-Free</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.menuItemMeta}>
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text style={[styles.rating, { color: textPrimary }]}>{item.rating}</Text>
                    <Text style={[styles.reviewCount, { color: textSecondary }]}>({item.reviewCount})</Text>
                    <View style={styles.divider} />
                    <Ionicons name="time" size={14} color={textSecondary} />
                    <Text style={[styles.metaText, { color: textSecondary }]}>{item.preparationTime} min</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    marginHorizontal: 12,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  restaurantCuisine: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 2,
  },
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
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
  cartBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  categoryBar: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
  },
  categoryList: {
    paddingVertical: 12,
    gap: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryItemCount: {
    fontSize: 12,
    fontWeight: '400',
  },
  menuList: {
    flex: 1,
  },
  menuContent: {
    padding: 16,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuItemImage: {
    width: 100,
    height: 100,
  },
  menuItemContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  menuItemTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  menuItemDesc: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
  menuItemPrice: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  menuItemFooter: {
    marginTop: 8,
  },
  menuItemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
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
  menuItemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 12,
    fontWeight: '400',
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: '#e5e5e5',
  },
  metaText: {
    fontSize: 12,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    fontWeight: '400',
  },
});

import React from 'react';