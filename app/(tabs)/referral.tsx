import React, { useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { XendColors } from '@/constants/xend-theme';
import { PrimaryButton } from '@/components/xend';

export default function ReferralScreen() {
  const [copied, setCopied] = useState(false);
  const code = "XEND-God'slove";

  const handleCopy = () => {
    setCopied(true);
    Alert.alert('Copied', 'Referral code copied to clipboard.');
  };

  const handleShare = () => {
    Alert.alert('Share', 'Invite link shared successfully.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Referral</Text>
        <Text style={styles.subtitle}>Share your code and earn rewards with every friend who joins.</Text>

        <View style={styles.card}>
          <View style={styles.badgeIcon}>
            <MaterialIcons name="card-giftcard" size={24} color={XendColors.primary} />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Rewards</Text>
            <Text style={styles.cardSubtitle}>Let's grow together - refer your friends and family with your referral code</Text>
          </View>
        </View>

        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>Your referral code</Text>
          <View style={styles.codeRow}>
            <Text style={styles.codeText}>{code}</Text>
            <Pressable style={styles.copyButton} onPress={handleCopy}>
              <MaterialIcons name="content-copy" size={20} color={XendColors.primary} />
              <Text style={styles.copyText}>Copy code</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, styles.metricCardLeft]}>
            <Text style={styles.metricValue}>0</Text>
            <Text style={styles.metricLabel}>Referrals</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>0</Text>
            <Text style={styles.metricLabel}>Points</Text>
          </View>
        </View>

        <PrimaryButton title="Share invite link" onPress={handleShare} />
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
  title: {
    color: XendColors.text,
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  card: {
    backgroundColor: XendColors.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  badgeIcon: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: '#0A1737',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardSubtitle: {
    color: '#E6E8FF',
    fontSize: 13,
    lineHeight: 20,
  },
  codeCard: {
    backgroundColor: XendColors.surface,
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },
  codeLabel: {
    color: XendColors.textSecondary,
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  codeText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    flex: 1,
    marginRight: 12,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  copyText: {
    color: XendColors.primary,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 20,
    padding: 18,
  },
  metricCardLeft: {
    marginRight: 12,
  },
  metricValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  metricLabel: {
    color: XendColors.textSecondary,
    marginTop: 8,
    fontSize: 12,
  },
});
