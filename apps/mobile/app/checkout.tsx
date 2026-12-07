import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useCartStore } from '@/hooks/useCartStore';

export default function CheckoutScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');
  const { items, subtotal, clearCart } = useCartStore();

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrder = () => {
    Alert.alert(
      'Order Placed!',
      'Your order has been confirmed. Estimated delivery: 25-35 minutes.',
      [{ text: 'Track Order', onPress: () => router.push('/orders') }],
      { cancelable: false }
    );
    clearCart();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>Checkout</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.section, { backgroundColor: cardBackground, borderColor }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Delivery Address</Text>
          <TouchableOpacity style={styles.addressCard}>
            <View style={styles.addressInfo}>
              <Ionicons name="location" size={24} color="#ed781e" style={styles.addressIcon} />
              <View>
                <Text style={[styles.addressLabel, { color: textSecondary }]}>Home</Text>
                <Text style={[styles.addressText, { color: textPrimary }]}>123 Main St, Apt 4B, New York, NY 10001</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addAddressButton}>
            <Ionicons name="add" size={18} color="#ed781e" />
            <Text style={[styles.addAddressText, { color: '#ed781e' }]}>Add New Address</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Payment Method</Text>
          <TouchableOpacity style={styles.paymentCard}>
            <View style={styles.paymentInfo}>
              <Ionicons name="card" size={24} color="#ed781e" style={styles.paymentIcon} />
              <View>
                <Text style={[styles.paymentLabel, { color: textPrimary }]}>Credit Card</Text>
                <Text style={[styles.paymentDetail, { color: textSecondary }]}>Visa ending in 4242</Text>
              </View>
            </View>
            <View style={styles.paymentSelected} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.paymentCard, { borderColor: '#ed781e', borderWidth: 2 }]}>
            <View style={styles.paymentInfo}>
              <Ionicons name="wallet" size={24} color="#ed781e" style={styles.paymentIcon} />
              <View>
                <Text style={[styles.paymentLabel, { color: textPrimary }]}>Savora Wallet</Text>
                <Text style={[styles.paymentDetail, { color: textSecondary }]}>$45.00 balance</Text>
              </View>
            </View>
            <View style={[styles.paymentSelected, { backgroundColor: '#ed781e' }]}>
              <Ionicons name="checkmark" size={16} color="#ffffff" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.paymentCard}>
            <View style={styles.paymentInfo}>
              <Ionicons name="cash" size={24} color="#ed781e" style={styles.paymentIcon} />
              <View>
                <Text style={[styles.paymentLabel, { color: textPrimary }]}>Cash on Delivery</Text>
                <Text style={[styles.paymentDetail, { color: textSecondary }]}>Pay when delivered</Text>
              </View>
            </View>
            <View style={styles.paymentSelected} />
          </TouchableOpacity>
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Order Summary</Text>
          {items.map((item, index) => (
            <View key={index} style={[styles.summaryItem, { borderBottomColor: borderColor }]}>
              <Text style={[styles.summaryItemName, { color: textPrimary }]}>{item.menuItemId} x{item.quantity}</Text>
              <Text style={[styles.summaryItemPrice, { color: textPrimary }]}>${(15 * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
          <View style={styles.summaryRows}>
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
        </View>

        <TouchableOpacity
          style={[styles.placeOrderButton, { backgroundColor: '#ed781e', marginTop: 16, marginHorizontal: 16 }]}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
          <Text style={styles.placeOrderPrice}>${total.toFixed(2)}</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 16,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fafafa',
  },
  addressInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addressIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    fontWeight: '400',
    marginTop: 2,
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    paddingVertical: 12,
  },
  addAddressText: {
    fontSize: 14,
    fontWeight: '600',
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  paymentDetail: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 2,
  },
  paymentSelected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: borderColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  summaryItemName: {
    fontSize: 14,
    fontWeight: '500',
  },
  summaryItemPrice: {
    fontSize: 14,
    fontWeight: '600',
  },
  summaryRows: {
    marginTop: 16,
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 16,
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  placeOrderButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 12,
  },
  placeOrderText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  placeOrderPrice: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 20,
  },
});

import React from 'react';