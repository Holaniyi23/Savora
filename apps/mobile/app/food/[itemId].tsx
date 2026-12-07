import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useCartStore } from '@/hooks/useCartStore';
import { CartItem } from '@savora/shared';

const mockFoodItems: Record<string, any> = {
  '1': {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic Neapolitan pizza with fresh mozzarella, San Marzano tomatoes, fresh basil, and extra virgin olive oil on a thin, crispy crust.',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop',
    restaurant: 'La Trattoria',
    rating: 4.8,
    reviewCount: 245,
    tags: ['Vegetarian', 'Popular', 'Authentic'],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 20,
    calories: 850,
    allergens: ['gluten', 'milk'],
    options: [
      {
        id: 'size',
        name: 'Size',
        required: true,
        options: [
          { id: 'small', name: 'Small (10")', priceAdjustment: 0 },
          { id: 'medium', name: 'Medium (12")', priceAdjustment: 3.00 },
          { id: 'large', name: 'Large (14")', priceAdjustment: 6.00 },
        ],
      },
      {
        id: 'crust',
        name: 'Crust Type',
        required: true,
        options: [
          { id: 'thin', name: 'Thin & Crispy', priceAdjustment: 0 },
          { id: 'thick', name: 'Thick & Fluffy', priceAdjustment: 1.00 },
          { id: 'stuffed', name: 'Stuffed Crust', priceAdjustment: 2.50 },
        ],
      },
      {
        id: 'extras',
        name: 'Extra Toppings',
        required: false,
        multiSelect: true,
        options: [
          { id: 'extra-cheese', name: 'Extra Mozzarella', priceAdjustment: 2.00 },
          { id: 'mushrooms', name: 'Mushrooms', priceAdjustment: 1.50 },
          { id: 'olives', name: 'Black Olives', priceAdjustment: 1.50 },
          { id: 'peppers', name: 'Bell Peppers', priceAdjustment: 1.50 },
          { id: 'onions', name: 'Red Onions', priceAdjustment: 1.00 },
        ],
      },
    ],
  },
  '2': {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni pizza with premium pepperoni slices, mozzarella cheese, and our signature tomato sauce.',
    price: 20.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop',
    restaurant: 'La Trattoria',
    rating: 4.7,
    reviewCount: 189,
    tags: ['Popular', 'Spicy', 'Meat Lovers'],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: true,
    preparationTime: 20,
    calories: 980,
    allergens: ['gluten', 'milk'],
    options: [
      {
        id: 'size',
        name: 'Size',
        required: true,
        options: [
          { id: 'small', name: 'Small (10")', priceAdjustment: 0 },
          { id: 'medium', name: 'Medium (12")', priceAdjustment: 3.00 },
          { id: 'large', name: 'Large (14")', priceAdjustment: 6.00 },
        ],
      },
      {
        id: 'crust',
        name: 'Crust Type',
        required: true,
        options: [
          { id: 'thin', name: 'Thin & Crispy', priceAdjustment: 0 },
          { id: 'thick', name: 'Thick & Fluffy', priceAdjustment: 1.00 },
          { id: 'stuffed', name: 'Stuffed Crust', priceAdjustment: 2.50 },
        ],
      },
    ],
  },
  '3': {
    id: '3',
    name: 'Spaghetti Carbonara',
    description: 'Authentic Roman carbonara with spaghetti, guanciale, Pecorino Romano cheese, egg yolks, and freshly cracked black pepper.',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop',
    restaurant: 'La Trattoria',
    rating: 4.9,
    reviewCount: 312,
    tags: ['Popular', 'Authentic', 'Chef Special'],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 18,
    calories: 720,
    allergens: ['gluten', 'eggs', 'milk'],
    options: [
      {
        id: 'pasta',
        name: 'Pasta Type',
        required: true,
        options: [
          { id: 'spaghetti', name: 'Spaghetti', priceAdjustment: 0 },
          { id: 'fettuccine', name: 'Fettuccine', priceAdjustment: 1.00 },
          { id: 'rigatoni', name: 'Rigatoni', priceAdjustment: 1.00 },
        ],
      },
      {
        id: 'extras',
        name: 'Add-ons',
        required: false,
        multiSelect: true,
        options: [
          { id: 'extra-cheese', name: 'Extra Pecorino', priceAdjustment: 2.00 },
          { id: 'mushrooms', name: 'Sautéed Mushrooms', priceAdjustment: 2.50 },
          { id: 'truffle', name: 'Truffle Oil', priceAdjustment: 3.00 },
        ],
      },
    ],
  },
};

export default function FoodDetailScreen() {
  const router = useRouter();
  const { itemId } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const { addItem, itemCount } = useCartStore();

  const item = mockFoodItems[itemId as string] || mockFoodItems['1'];
  const [quantity, setQuantity] = React.useState(1);
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string | string[]>>({});
  const [showOptions, setShowOptions] = React.useState(false);

  const backgroundColor = isDark ? '#171717' : '#ffffff';
  const cardBackground = isDark ? '#262626' : '#fafafa';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const calculatePrice = () => {
    let total = item.price;
    item.options?.forEach((group: any) => {
      if (group.multiSelect) {
        const selected = selectedOptions[group.id] as string[] || [];
        selected.forEach((optId) => {
          const opt = group.options.find((o: any) => o.id === optId);
          if (opt) total += opt.priceAdjustment;
        });
      } else {
        const selected = selectedOptions[group.id] as string;
        if (selected) {
          const opt = group.options.find((o: any) => o.id === selected);
          if (opt) total += opt.priceAdjustment;
        }
      }
    });
    return total * quantity;
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      menuItemId: item.id,
      quantity,
      specialInstructions: '',
      selectedOptions: item.options?.map((group: any) => {
        if (group.multiSelect) {
          return (selectedOptions[group.id] as string[] || []).map((optId) => ({
            optionGroupId: group.id,
            optionId: optId,
          }));
        } else {
          const selected = selectedOptions[group.id] as string;
          return selected ? [{ optionGroupId: group.id, optionId: selected }] : [];
        }
      }).flat() || [],
    };
    addItem(cartItem);
    router.push('/cart');
  };

  const isOptionGroupComplete = (group: any) => {
    if (!group.required) return true;
    if (group.multiSelect) {
      return (selectedOptions[group.id] as string[] || []).length > 0;
    }
    return !!selectedOptions[group.id];
  };

  const allRequiredComplete = () => {
    return item.options?.every((group: any) => isOptionGroupComplete(group)) ?? true;
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Image source={{ uri: item.image }} style={styles.heroImage} />
        <View style={[styles.content, { backgroundColor }]}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={[styles.name, { color: textPrimary }]}>{item.name}</Text>
              <View style={styles.restaurantInfo}>
                <Text style={[styles.restaurantName, { color: textSecondary }]}>{item.restaurant}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text style={[styles.rating, { color: textPrimary }]}>{item.rating}</Text>
                  <Text style={[styles.reviewCount, { color: textSecondary }]}>({item.reviewCount} reviews)</Text>
                  <View style={styles.dot} />
                  <Text style={[styles.metaText, { color: textSecondary }]}>{item.preparationTime} min</Text>
                  <View style={styles.dot} />
                  <Text style={[styles.metaText, { color: textSecondary }]}>{item.calories} cal</Text>
                </View>
              </View>
            </View>
            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: textPrimary }]}>${calculatePrice().toFixed(2)}</Text>
              <Text style={[styles.basePrice, { color: textSecondary }]}>Base: ${item.price.toFixed(2)}</Text>
            </View>
          </View>

          <View style={styles.tags}>
            {item.tags.map((tag: string) => (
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

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: textPrimary }]}>Description</Text>
            <Text style={[styles.description, { color: textSecondary }]}>{item.description}</Text>
          </View>

          {item.allergens && item.allergens.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: textPrimary }]}>Allergens</Text>
              <View style={styles.allergenTags}>
                {item.allergens.map((allergen: string) => (
                  <View key={allergen} style={styles.allergenTag}>
                    <Text style={styles.allergenTagText}>{allergen}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {item.options && item.options.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: textPrimary }]}>Customize Your Order</Text>
                <TouchableOpacity
                  style={styles.optionsToggle}
                  onPress={() => setShowOptions(!showOptions)}
                >
                  <Text style={[styles.optionsToggleText, { color: '#ed781e' }]}>
                    {showOptions ? 'Hide Options' : 'Show Options'}
                  </Text>
                  <Ionicons
                    name={showOptions ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#ed781e"
                  />
                </TouchableOpacity>
              </View>
              {showOptions && (
                <View style={styles.optionsList}>
                  {item.options.map((group: any) => (
                    <View key={group.id} style={styles.optionGroup}>
                      <View style={styles.optionGroupHeader}>
                        <Text style={[styles.optionGroupName, { color: textPrimary }]}>{group.name}</Text>
                        {group.required && (
                          <Text style={styles.requiredBadge}>Required</Text>
                        )}
                      </View>
                      <Text style={[styles.optionGroupDesc, { color: textSecondary }]}>
                        {group.multiSelect ? 'Select multiple' : 'Select one'}
                      </Text>
                      <View style={styles.optionsGrid}>
                        {group.options.map((option: any) => {
                          const isSelected = group.multiSelect
                            ? (selectedOptions[group.id] as string[] || []).includes(option.id)
                            : selectedOptions[group.id] === option.id;

                          return (
                            <TouchableOpacity
                              key={option.id}
                              style={[
                                styles.optionCard,
                                {
                                  borderColor: isSelected ? '#ed781e' : borderColor,
                                  backgroundColor: isSelected ? '#fff7ed' : 'transparent',
                                },
                              ]}
                              onPress={() => {
                                if (group.multiSelect) {
                                  const current = (selectedOptions[group.id] as string[]) || [];
                                  const updated = current.includes(option.id)
                                    ? current.filter((id) => id !== option.id)
                                    : [...current, option.id];
                                  setSelectedOptions({ ...selectedOptions, [group.id]: updated });
                                } else {
                                  setSelectedOptions({ ...selectedOptions, [group.id]: option.id });
                                }
                              }}
                            >
                              <View style={styles.optionContent}>
                                <Text style={[styles.optionName, { color: textPrimary }]}>{option.name}</Text>
                                {option.priceAdjustment > 0 && (
                                  <Text style={[styles.optionPrice, { color: '#ed781e' }]}>
                                    +${option.priceAdjustment.toFixed(2)}
                                  </Text>
                                )}
                              </View>
                              <View
                                style={[
                                  styles.optionCheck,
                                  {
                                    borderColor: isSelected ? '#ed781e' : borderColor,
                                    backgroundColor: isSelected ? '#ed781e' : 'transparent',
                                  },
                                ]}
                              >
                                {isSelected && (
                                  <Ionicons name="checkmark" size={16} color="#ffffff" />
                                )}
                              </View>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}

          <View style={styles.quantitySection}>
            <Text style={[styles.sectionTitle, { color: textPrimary }]}>Quantity</Text>
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Ionicons name="remove" size={24} color={quantity <= 1 ? textSecondary : '#ed781e'} />
              </TouchableOpacity>
              <Text style={[styles.quantityValue, { color: textPrimary }]}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={24} color="#ed781e" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.specialInstructions}>
            <Text style={[styles.sectionTitle, { color: textPrimary }]}>Special Instructions</Text>
            <TextInput
              style={[styles.textInput, { backgroundColor: cardBackground, borderColor, color: textPrimary }]}
              placeholder="e.g., No onions, extra sauce, allergy info..."
              placeholderTextColor={textSecondary}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor, borderTopColor: borderColor }]}>
        <View style={styles.bottomPrice}>
          <Text style={[styles.bottomPriceLabel, { color: textSecondary }]}>Total</Text>
          <Text style={[styles.bottomPriceValue, { color: textPrimary }]}>${calculatePrice().toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.addToCartButton,
            { backgroundColor: allRequiredComplete() ? '#ed781e' : '#a3a3a3' },
          ]}
          onPress={handleAddToCart}
          disabled={!allRequiredComplete()}
        >
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  heroImage: {
    width: '100%',
    height: 280,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
    marginRight: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 8,
  },
  restaurantInfo: {
    gap: 4,
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: '500',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 13,
    fontWeight: '400',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#a3a3a3',
  },
  metaText: {
    fontSize: 13,
    fontWeight: '400',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  basePrice: {
    fontSize: 12,
    fontWeight: '400',
    marginTop: 2,
    textDecorationLine: 'line-through',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: '#fef7ee',
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ed781e',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 24,
  },
  allergenTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  allergenTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: '#fee2e2',
  },
  allergenTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#991b1b',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  optionsToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  optionsToggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  optionsList: {
    gap: 16,
  },
  optionGroup: {
    gap: 12,
  },
  optionGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionGroupName: {
    fontSize: 16,
    fontWeight: '600',
  },
  requiredBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: '#fee2e2',
  },
  requiredBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#991b1b',
  },
  optionGroupDesc: {
    fontSize: 13,
    fontWeight: '400',
  },
  optionsGrid: {
    gap: 8,
  },
  optionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
  },
  optionContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 12,
  },
  optionName: {
    fontSize: 15,
    fontWeight: '500',
  },
  optionPrice: {
    fontSize: 15,
    fontWeight: '600',
  },
  optionCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantitySection: {
    marginBottom: 24,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  quantityValue: {
    fontSize: 20,
    fontWeight: '700',
    minWidth: 40,
    textAlign: 'center',
  },
  specialInstructions: {
    marginBottom: 24,
  },
  textInput: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 15,
    fontWeight: '400',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    paddingBottom: 30,
  },
  bottomPrice: {
    gap: 4,
  },
  bottomPriceLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  bottomPriceValue: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  addToCartButton: {
    flex: 1,
    maxWidth: 200,
    marginLeft: 16,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
});

import React from 'react';
import { TextInput } from 'react-native';