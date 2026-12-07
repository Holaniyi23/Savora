import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useCartStore } from '@/hooks/useCartStore';
import { CartItem } from '@savora/shared';

const mockCartItems: CartItem[] = [
  {
    menuItemId: '1',
    quantity: 2,
    specialInstructions: 'Extra cheese, no onions',
    selectedOptions: [
      { optionGroupId: 'size', optionId: 'medium' },
      { optionGroupId: 'crust', optionId: 'thin' },
      { optionGroupId: 'extras', optionId: 'extra-cheese' },
    ],
  },
  {
    menuItemId: '3',
    quantity: 1,
    specialInstructions: '',
    selectedOptions: [
      { optionGroupId: 'pasta', optionId: 'spaghetti' },
      { optionGroupId: 'extras', optionId: 'truffle' },
    ],
  },
  {
    menuItemId: '5',
    quantity: 1,
    specialInstructions: '',
    selectedOptions: [],
  },
];

const mockMenuItems: Record<string, any> = {
  '1': { name: 'Margherita Pizza', price: 18.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&h=100&fit=crop', options: { size: { medium: 3.00 }, crust: { thin: 0 }, extras: { 'extra-cheese': 2.00 } } },
  '3': { name: 'Spaghetti Carbonara', price: 16.99, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=100&h=100&fit=crop', options: { pasta: { spaghetti: 0 }, extras: { truffle: 3.00 } } },
  '5': { name: 'Tiramisu', price: 8.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=100&h=100&fit=crop', options: {} },
};

export default function CartScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCartStore();

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const getItemTotal = (item: CartItem) => {
    const menuItem = mockMenuItems[item.menuItemId];
    if (!menuItem) return 0;
    let total = menuItem.price;
    item.selectedOptions.forEach((opt) => {
      const group = menuItem.options[opt.optionGroupId];
      if (group && group[opt.optionId]) {
        total += group[opt.optionId];
      }
    });
    return total * item.quantity;
  };

  const getOptionsText = (item: CartItem) => {
    const menuItem = mockMenuItems[item.menuItemId];
    if (!menuItem || item.selectedOptions.length === 0) return '';
    return item.selectedOptions.map((opt) => {
      const group = menuItem.options[opt.optionGroupId];
      if (group && group[opt.optionId]) {
        return `${group[opt.optionId] > 0 ? '+' : ''}$${group[opt.optionId].toFixed(2)} ${opt.optionId}`;
      }
      return opt.optionId;
    }).join(', ');
  };

  if (items.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor }]}>
        <Ionicons name="cart-outline" size={80} color={textSecondary} />
        <Text style={[styles.emptyTitle, { color: textPrimary }]}>Your cart is empty</Text>
        <Text style={[styles.emptySubtitle, { color: textSecondary }]}>Add some delicious food to get started</Text>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => router.push('/menu')}
        >
          <Text style={styles.browseButtonText}>Browse Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>Your Cart</Text>
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => Alert.alert('Clear Cart', 'Are you sure you want to remove all items?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Clear', onPress: clearCart, style: 'destructive' },
          ])}
        >
          <Text style={[styles.clearButtonText, { color: '#ed781e' }]}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => `${item.menuItemId}-${JSON.stringify(item.selectedOptions)}`}
        renderItem={({ item }) => {
          const menuItem = mockMenuItems[item.menuItemId];
          if (!menuItem) return null;
          return (
            <View style={[styles.cartItem, { backgroundColor: cardBackground, borderColor }]}>
              <Image source={{ uri: menuItem.image }} style={styles.cartItemImage} />
              <View style={styles.cartItemContent}>
                <View style={styles.cartItemHeader}>
                  <Text style={[styles.cartItemName, { color: textPrimary }]}>{menuItem.name}</Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeItem(item.menuItemId)}
                  >
                    <Ionicons name="trash-outline" size={20} color={textSecondary} />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.cartItemOptions, { color: textSecondary }]}>{getOptionsText(item)}</Text>
                {item.specialInstructions && (
                  <Text style={[styles.cartItemInstructions, { color: textSecondary }]}>{item.specialInstructions}</Text>
                )}
                <View style={styles.cartItemFooter}>
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.menuItemId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Ionicons name="remove" size={18} color={item.quantity <= 1 ? textSecondary : '#ed781e'} />
                    </TouchableOpacity>
                    <Text style={[styles.quantityValue, { color: textPrimary }]}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.menuItemId, item.quantity + 1)}
                    >
                      <Ionicons name="add" size={18} color="#ed781e" />
                    </TouchableOpacity>
                  </View>
                  <Text style={[styles.cartItemPrice, { color: textPrimary }]}>${getItemTotal(item).toFixed(2)}</Text>
                </View>
              </View>
            </View>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.summary, { backgroundColor: cardBackground, borderTopColor: borderColor }]}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: textSecondary }]}>Subtotal</Text>
          <Text style={[styles.summaryValue, { color: textPrimary }]}>${subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: textSecondary }]}>Delivery Fee</Text>
          <Text style={[styles.summaryValue, { color: textPrimary }]}>${deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: textSecondary }]}>Tax (8%)</Text>
          <Text style={[styles.summaryValue, { color: textPrimary }]}>${tax.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryTotal]}>
          <Text style={[styles.summaryLabel, { color: textPrimary, fontWeight: '700', fontSize: 16 }]}>Total</Text>
          <Text style={[styles.summaryValue, { color: textPrimary, fontWeight: '700', fontSize: 18 }]}>${total.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.checkoutButton, { backgroundColor: '#ed781e' }]}
        onPress={() => router.push('/checkout')}
      >
        <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        <Text style={styles.checkoutButtonPrice}>${total.toFixed(2)}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: 32,
  },
  browseButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#ed781e',
  },
  browseButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  cartItem: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  cartItemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  cartItemContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cartItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  cartItemName: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  removeButton: {
    padding: 4,
  },
  cartItemOptions: {
    fontSize: 12,
    fontWeight: '400',
    marginBottom: 4,
  },
  cartItemInstructions: {
    fontSize: 12,
    fontWeight: '400',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  cartItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  separator: {
    height: 8,
  },
  listContent: {
    padding: 16,
    gap: 8,
  },
  summary: {
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    marginTop: 8,
    paddingTop: 16,
  },
  summaryLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  checkoutButton: {
    margin: 20,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  checkoutButtonPrice: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});

import React from 'react';