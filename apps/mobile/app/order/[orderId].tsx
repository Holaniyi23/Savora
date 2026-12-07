import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';

const mockOrderDetails: Record<string, any> = {
  'ORD-2024-001': {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    time: '12:30 PM',
    restaurant: 'La Trattoria',
    restaurantImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop',
    status: 'delivered',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 18.99, options: ['Medium', 'Thin Crust', 'Extra Cheese'] },
      { name: 'Spaghetti Carbonara', quantity: 1, price: 16.99, options: ['Spaghetti', 'Truffle Oil'] },
      { name: 'Tiramisu', quantity: 1, price: 8.99, options: [] },
    ],
    subtotal: 44.97,
    deliveryFee: 2.99,
    tax: 3.60,
    tip: 1.41,
    total: 52.97,
    address: '123 Main St, Apt 4B, New York, NY 10001',
    paymentMethod: 'Card ending in 4242',
    timeline: [
      { status: 'pending', time: '12:15 PM', completed: true },
      { status: 'confirmed', time: '12:16 PM', completed: true },
      { status: 'preparing', time: '12:20 PM', completed: true },
      { status: 'ready', time: '12:35 PM', completed: true },
      { status: 'out_for_delivery', time: '12:40 PM', completed: true },
      { status: 'delivered', time: '12:55 PM', completed: true },
    ],
  },
  'ORD-2024-002': {
    id: 'ORD-2024-002',
    date: '2024-01-14',
    time: '7:45 PM',
    restaurant: 'Burger House',
    restaurantImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
    status: 'out_for_delivery',
    items: [
      { name: 'Wagyu Burger', quantity: 1, price: 24.99, options: ['Medium Rare', 'Brioche Bun'] },
      { name: 'Sweet Potato Fries', quantity: 1, price: 6.99, options: ['Extra Crispy'] },
    ],
    subtotal: 31.98,
    deliveryFee: 1.99,
    tax: 2.56,
    tip: 2.45,
    total: 38.98,
    address: '123 Main St, Apt 4B, New York, NY 10001',
    paymentMethod: 'Savora Wallet',
    timeline: [
      { status: 'pending', time: '7:30 PM', completed: true },
      { status: 'confirmed', time: '7:31 PM', completed: true },
      { status: 'preparing', time: '7:35 PM', completed: true },
      { status: 'ready', time: '7:50 PM', completed: true },
      { status: 'out_for_delivery', time: '7:55 PM', completed: true },
      { status: 'delivered', time: '', completed: false },
    ],
  },
};

const statusConfig = {
  pending: { label: 'Order Placed', color: '#fbbf24', bg: '#fef3c7', icon: 'time' },
  confirmed: { label: 'Confirmed', color: '#3b82f6', bg: '#dbeafe', icon: 'checkmark-circle' },
  preparing: { label: 'Preparing', color: '#ed781e', bg: '#fff7ed', icon: 'flame' },
  ready: { label: 'Ready for Pickup', color: '#22c55e', bg: '#dcfce7', icon: 'bag-check' },
  out_for_delivery: { label: 'Out for Delivery', color: '#3b82f6', bg: '#dbeafe', icon: 'bicycle' },
  delivered: { label: 'Delivered', color: '#22c55e', bg: '#dcfce7', icon: 'checkmark-done' },
  cancelled: { label: 'Cancelled', color: '#ef4444', bg: '#fee2e2', icon: 'close-circle' },
};

export default function OrderDetailScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');

  const order = mockOrderDetails[orderId as string] || mockOrderDetails['ORD-2024-001'];
  const currentStatus = statusConfig[order.status as keyof typeof statusConfig];

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>Order Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.statusCard, { backgroundColor: cardBackground, borderColor }]}>
          <View style={styles.statusHeader}>
            <View style={styles.restaurantInfo}>
              <Image source={{ uri: order.restaurantImage }} style={styles.restaurantImage} />
              <View>
                <Text style={[styles.restaurantName, { color: textPrimary }]}>{order.restaurant}</Text>
                <Text style={[styles.orderDate, { color: textSecondary }]}>{order.date} at {order.time}</Text>
              </View>
            </View>
            <View style={[styles.currentStatus, { backgroundColor: currentStatus.bg }]}>
              <Ionicons name={currentStatus.icon} size={20} color={currentStatus.color} style={styles.statusIcon} />
              <Text style={[styles.statusLabel, { color: currentStatus.color }]}>{currentStatus.label}</Text>
            </View>
          </View>

          <View style={styles.timeline}>
            {order.timeline.map((step: any, index: number) => (
              <View key={step.status} style={styles.timelineItem}>
                <View style={styles.timelineConnector}>
                  <View
                    style={[
                      styles.timelineDot,
                      { backgroundColor: step.completed ? currentStatus.color : borderColor },
                    ]}
                  />
                  {index < order.timeline.length - 1 && (
                    <View
                      style={[
                        styles.timelineLine,
                        { backgroundColor: step.completed ? currentStatus.color : borderColor },
                      ]}
                    />
                  )}
                </View>
                <View style={styles.timelineContent}>
                  <Text style={[styles.timelineLabel, { color: step.completed ? textPrimary : textSecondary }]}>
                    {statusConfig[step.status as keyof typeof statusConfig]?.label || step.status}
                  </Text>
                  <Text style={[styles.timelineTime, { color: step.completed ? textSecondary : borderColor }]}>
                    {step.time || '—'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Items</Text>
          {order.items.map((item: any, index: number) => (
            <View key={index} style={[styles.orderItem, { borderBottomColor: borderColor }]}>
              <View style={styles.orderItemInfo}>
                <Text style={[styles.orderItemName, { color: textPrimary }]}>{item.name}</Text>
                {item.options.length > 0 && (
                  <Text style={[styles.orderItemOptions, { color: textSecondary }]}>{item.options.join(', ')}</Text>
                )}
                <Text style={[styles.orderItemQuantity, { color: textSecondary }]}>Qty: {item.quantity}</Text>
              </View>
              <Text style={[styles.orderItemPrice, { color: textPrimary }]}>${(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Order Summary</Text>
          <View style={styles.summaryRows}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>Subtotal</Text>
              <Text style={[styles.summaryValue, { color: textPrimary }]}>${order.subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>Delivery Fee</Text>
              <Text style={[styles.summaryValue, { color: textPrimary }]}>${order.deliveryFee.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>Tax</Text>
              <Text style={[styles.summaryValue, { color: textPrimary }]}>${order.tax.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>Tip</Text>
              <Text style={[styles.summaryValue, { color: textPrimary }]}>${order.tip.toFixed(2)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotal]}>
              <Text style={[styles.summaryLabel, { color: textPrimary, fontWeight: '700', fontSize: 16 }]}>Total</Text>
              <Text style={[styles.summaryValue, { color: textPrimary, fontWeight: '700', fontSize: 18 }]}>${order.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Delivery Address</Text>
          <Text style={[styles.addressText, { color: textSecondary }]}>{order.address}</Text>
        </View>

        <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Payment Method</Text>
          <View style={styles.paymentRow}>
            <Ionicons name="card" size={24} color="#ed781e" style={styles.paymentIcon} />
            <Text style={[styles.paymentText, { color: textPrimary }]}>{order.paymentMethod}</Text>
          </View>
        </View>

        {order.status === 'delivered' && (
          <TouchableOpacity
            style={[styles.reorderButton, { backgroundColor: '#ed781e', marginTop: 16, marginHorizontal: 16 }]}
            onPress={() => Alert.alert('Reorder', 'Adding items to cart...')}
          >
            <Ionicons name="refresh" size={20} color="#ffffff" style={styles.reorderIcon} />
            <Text style={styles.reorderText}>Order Again</Text>
          </TouchableOpacity>
        )}

        {order.status === 'out_for_delivery' && (
          <TouchableOpacity
            style={[styles.trackButton, { backgroundColor: '#3b82f6', marginTop: 16, marginHorizontal: 16 }]}
            onPress={() => Alert.alert('Track Order', 'Opening live tracking...')}
          >
            <Ionicons name="location" size={20} color="#ffffff" style={styles.reorderIcon} />
            <Text style={styles.reorderText}>Track Live</Text>
          </TouchableOpacity>
        )}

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
  statusCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  restaurantImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
  },
  orderDate: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 2,
  },
  currentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  statusIcon: {
    marginRight: 2,
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  timeline: {
    gap: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineConnector: {
    alignItems: 'center',
    marginTop: 4,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    zIndex: 1,
  },
  timelineLine: {
    width: 2,
    height: '100%',
    position: 'absolute',
    top: 18,
  },
  timelineContent: {
    flex: 1,
    justifyContent: 'center',
  },
  timelineLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  timelineTime: {
    fontSize: 12,
    fontWeight: '400',
    marginTop: 2,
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
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  orderItemInfo: {
    flex: 1,
    gap: 4,
  },
  orderItemName: {
    fontSize: 15,
    fontWeight: '600',
  },
  orderItemOptions: {
    fontSize: 12,
    fontWeight: '400',
  },
  orderItemQuantity: {
    fontSize: 12,
    fontWeight: '400',
  },
  orderItemPrice: {
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 16,
  },
  summaryRows: {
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
  addressText: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: 15,
    fontWeight: '500',
  },
  reorderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  reorderIcon: {
    marginRight: 2,
  },
  reorderText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 20,
  },
});

import React from 'react';
import { Alert } from 'react-native';