import { XendColors } from '@/constants/xend-theme';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function AccountScreen() {
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <MaterialIcons name="person" size={24} color={XendColors.text} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.title}>Account</Text>
            <Text style={styles.username}>@Joshua_Ameh</Text>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <MaterialIcons name="more-vert" size={24} color={XendColors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.referralBanner}>
          <View style={styles.referralIcon}>
            <MaterialIcons name="star" size={20} color={XendColors.primary} />
          </View>
          <View style={styles.referralText}>
            <Text style={styles.referralTitle}>Referral</Text>
            <Text style={styles.referralSubtitle}>Refer friends and earn points</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={XendColors.textSecondary} />
        </View>

        <View style={styles.settingsCard}>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="person-add" size={20} color={XendColors.primary} />
              <Text style={styles.settingTitle}>Account Settings</Text>
            </View>
            <Text style={styles.settingSubtitle}>Edit your profile and next of kin</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="phone-android" size={20} color={XendColors.primary} />
              <Text style={styles.settingTitle}>Verify Phone Number</Text>
            </View>
            <Text style={styles.settingSubtitle}>Enable OTP notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="badge" size={20} color={XendColors.primary} />
              <Text style={styles.settingTitle}>KYC Verification</Text>
            </View>
            <Text style={styles.settingSubtitle}>Complete your KYC</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="support-agent" size={20} color={XendColors.primary} />
              <Text style={styles.settingTitle}>Support</Text>
            </View>
            <Text style={styles.settingSubtitle}>Chat with our support agents</Text>
          </TouchableOpacity>

          <View style={styles.settingItem}> 
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="fingerprint" size={20} color={XendColors.primary} />
              <View>
                <Text style={styles.settingTitle}>Biometrics</Text>
                <Text style={styles.settingSubtitle}>Enable Secure Login</Text>
              </View>
            </View>
            <Switch
              value={biometricsEnabled}
              onValueChange={setBiometricsEnabled}
              thumbColor={biometricsEnabled ? XendColors.primary : '#fff'}
              trackColor={{ false: '#3A3A3A', true: 'rgba(47,75,255,0.24)' }}
            />
          </View>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabelRow}>
              <MaterialIcons name="shield" size={20} color={XendColors.primary} />
              <Text style={styles.settingTitle}>Security</Text>
            </View>
            <Text style={styles.settingSubtitle}>Add an extra layer of security</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
  },
  username: {
    color: XendColors.textSecondary,
    marginTop: 4,
    fontSize: 14,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  referralBanner: {
    backgroundColor: XendColors.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  referralIcon: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: '#0A1737',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  referralText: {
    flex: 1,
    marginRight: 12,
  },
  referralTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  referralSubtitle: {
    color: '#E6E8FF',
    fontSize: 13,
    lineHeight: 20,
  },
  settingsCard: {
    backgroundColor: '#111',
    borderRadius: 24,
    padding: 20,
  },
  settingItem: {
    paddingVertical: 14,
    borderBottomColor: '#1A1A1A',
    borderBottomWidth: 1,
  },
  settingLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 6,
  },
  settingTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  settingSubtitle: {
    color: XendColors.textSecondary,
    fontSize: 13,
  },
});
