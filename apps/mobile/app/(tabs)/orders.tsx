import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';

const mockOrders = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    time: '12:30 PM',
    restaurant: 'La Trattoria',
    status: 'delivered',
    items: 3,
    total: 52.97,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&h=100&fit=crop',
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-14',
    time: '7:45 PM',
    restaurant: 'Burger House',
    status: 'out_for_delivery',
    items: 2,
    total: 38.98,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-12',
    time: '1:15 PM',
    restaurant: 'Sakura Sushi',
    status: 'delivered',
    items: 4,
    total: 67.96,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100&h=100&fit=crop',
  },
  {
    id: 'ORD-2024-004',
    date: '2024-01-10',
    time: '6:30 PM',
    restaurant: 'Green Bowl',
    status: 'cancelled',
    items: 2,
    total: 24.98,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=100&fit=crop',
  },
];

const statusConfig = {
  pending: { label: 'Pending', color: '#fbbf24', bg: '#fef3c7' },
  confirmed: { label: 'Confirmed', color: '#3b82f6', bg: '#dbeafe' },
  preparing: { label: 'Preparing', color: '#ed781e', bg: '#fff7ed' },
  ready: { label: 'Ready', color: '#22c55e', bg: '#dcfce7' },
  out_for_delivery: { label: 'Out for Delivery', color: '#3b82f6', bg: '#dbeafe' },
  delivered: { label: 'Delivered', color: '#22c55e', bg: '#dcfce7' },
  cancelled: { label: 'Cancelled', color: '#ef4444', bg: '#fee2e2' },
};

export default function OrdersScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>My Orders</Text>
      </View>

      <FlatList
        data={mockOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const status = statusConfig[item.status as keyof typeof statusConfig];
          return (
            <TouchableOpacity
              style={[styles.orderCard, { backgroundColor: cardBackground, borderColor }]}
              onPress={() => router.push(`/order/${item.id}`)}
            >
              <View style={styles.orderHeader}>
                <View style={styles.orderInfo}>
                  <Text style={[styles.orderId, { color: textPrimary }]}>{item.id}</Text>
                  <View style={styles.orderMeta}>
                    <Text style={[styles.orderDate, { color: textSecondary }]}>{item.date} at {item.time}</Text>
                    <Text style={[styles.orderRestaurant, { color: textSecondary }]}>{item.restaurant}</Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
                  <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
                </View>
              </View>
              <View style={styles.orderItems}>
                <Image source={{ uri: item.image }} style={styles.orderItemImage} />
                <View style={styles.orderSummary}>
                  <Text style={[styles.orderItemsText, { color: textSecondary }]}>{item.items} items</Text>
                  <Text style={[styles.orderTotal, { color: textPrimary }]}>${item.total.toFixed(2)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={textSecondary} />
              </View>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  orderCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  orderMeta: {
    gap: 2,
  },
  orderDate: {
    fontSize: 13,
    fontWeight: '400',
  },
  orderRestaurant: {
    fontSize: 13,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  orderItems: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderItemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  orderSummary: {
    flex: 1,
    gap: 2,
  },
  orderItemsText: {
    fontSize: 13,
    fontWeight: '400',
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: '700',
  },
  separator: {
    height: 8,
  },
  listContent: {
    padding: 16,
    gap: 8,
    paddingBottom: 100,
  },
});

import React from 'react';