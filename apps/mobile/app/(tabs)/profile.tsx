import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/hooks/useThemeStore';
import { useAuthStore } from '@/hooks/useAuthStore';

const menuItems = [
  { id: 'addresses', icon: 'location', label: 'Delivery Addresses', badge: '3' },
  { id: 'payment', icon: 'card', label: 'Payment Methods', badge: '2' },
  { id: 'favorites', icon: 'heart', label: 'Favorites', badge: '5' },
  { id: 'notifications', icon: 'notifications', label: 'Notifications', badge: '' },
  { id: 'settings', icon: 'settings', label: 'Settings', badge: '' },
  { id: 'help', icon: 'help-circle', label: 'Help & Support', badge: '' },
  { id: 'about', icon: 'information-circle', label: 'About Savora', badge: '' },
];

const settingsItems = [
  { id: 'theme', icon: 'moon', label: 'Theme', value: 'System Default' },
  { id: 'language', icon: 'globe', label: 'Language', value: 'English' },
  { id: 'notifications', icon: 'notifications', label: 'Push Notifications', value: 'On' },
  { id: 'darkMode', icon: 'contrast', label: 'Dark Mode', value: 'Auto' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme, toggleTheme } = useThemeStore();
  const { user, logout } = useAuthStore();
  const isDark = theme === 'dark' || (theme === 'system' && colorScheme === 'dark');

  const backgroundColor = isDark ? '#171717' : '#fafafa';
  const cardBackground = isDark ? '#262626' : '#ffffff';
  const textPrimary = isDark ? '#ffffff' : '#171717';
  const textSecondary = isDark ? '#a3a3a3' : '#737373';
  const borderColor = isDark ? '#404040' : '#e5e5e5';

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: logout, style: 'destructive' },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.profileHeader, { backgroundColor: cardBackground, borderColor }]}>
        <View style={styles.avatarContainer}>
          <Image
            source={user?.avatarUrl ? { uri: user.avatarUrl } : require('@/assets/avatar-placeholder.png')}
            style={styles.avatar}
          />
        </View>
        <Text style={[styles.userName, { color: textPrimary }]}>{user?.fullName || 'John Doe'}</Text>
        <Text style={[styles.userEmail, { color: textSecondary }]}>{user?.email || 'john@example.com'}</Text>
        <TouchableOpacity style={styles.editProfileButton}>
          <Text style={styles.editProfileText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.section, { backgroundColor: cardBackground, borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textPrimary }]}>Account</Text>
        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.menuItem, { borderBottomColor: borderColor }]}
              onPress={() => router.push(`/${item.id}`)}
            >
              <Ionicons name={item.icon} size={24} color="#ed781e" style={styles.menuIcon} />
              <Text style={[styles.menuLabel, { color: textPrimary }]}>{item.label}</Text>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={20} color={textSecondary} />
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => <View style={styles.listTopSpacer} />}
          ListFooterComponent={() => <View style={styles.listBottomSpacer} />}
        />
      </View>

      <View style={[styles.section, { backgroundColor: cardBackground, borderColor, marginTop: 16 }]}>
        <Text style={[styles.sectionTitle, { color: textPrimary }]}>Preferences</Text>
        <FlatList
          data={settingsItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.settingItem, { borderBottomColor: borderColor }]}
              onPress={() => {
                if (item.id === 'theme') {
                  toggleTheme();
                }
              }}
            >
              <Ionicons name={item.icon} size={24} color="#ed781e" style={styles.menuIcon} />
              <View style={styles.settingContent}>
                <Text style={[styles.settingLabel, { color: textPrimary }]}>{item.label}</Text>
                <Text style={[styles.settingValue, { color: textSecondary }]}>{item.value}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={textSecondary} />
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => <View style={styles.listTopSpacer} />}
          ListFooterComponent={() => <View style={styles.listBottomSpacer} />}
        />
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: '#fee2e2', borderColor: '#ef4444' }]}
        onPress={handleLogout}
      >
        <Ionicons name="log-out" size={22} color="#ef4444" style={styles.logoutIcon} />
        <Text style={[styles.logoutText, { color: '#ef4444' }]}>Log Out</Text>
      </TouchableOpacity>

      <View style={styles.versionContainer}>
        <Text style={[styles.versionText, { color: textSecondary }]}>Savora By Neoteric v1.0.0</Text>
        <Text style={[styles.versionText, { color: textSecondary }]}>Build 1</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 15,
    fontWeight: '400',
    marginBottom: 16,
  },
  editProfileButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 9999,
    backgroundColor: '#ed781e',
  },
  editProfileText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    padding: 16,
    paddingBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fef7ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    backgroundColor: '#ed781e',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
  },
  settingContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingValue: {
    fontSize: 14,
    fontWeight: '400',
  },
  listTopSpacer: {
    height: 8,
  },
  listBottomSpacer: {
    height: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  logoutIcon: {
    marginRight: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 32,
    gap: 4,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '400',
  },
});

import React from 'react';