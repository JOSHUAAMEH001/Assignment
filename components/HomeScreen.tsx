import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const QUICK_ACTIONS = [
  { label: 'To Bank', icon: 'account-balance', badge: 'NEW' },
  { label: 'Withdraw', icon: 'arrow-downward' },
  { label: 'Save', icon: 'savings' },
  { label: 'Invest', icon: 'handshake' },
  { label: 'High Yield', icon: 'trending-up', badge: '🔥' },
  { label: 'Swap', icon: 'swap-horiz' },
];

const TODO_ITEMS = [
  'Update your profile',
  'Verify your Phone Number',
  'Complete KYC Process Check',
];

export default function HomeScreen() {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <MaterialIcons name="person" size={22} color="#9FB6FF" />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.heading}>Hi, @Joshua_Ameh</Text>
            <Text style={styles.subtitle}>Start saving now</Text>
          </View>
          <View style={styles.chatButton}>
            <Image source={require('../assets/images/chat.png')} style={styles.chatIcon} />
          </View>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.balanceTopRow}>
            <Text style={styles.balanceLabel}>PORTFOLIO BALANCE</Text>
            <TouchableOpacity onPress={() => setShowBalance((prev) => !prev)} style={styles.eyeButton}>
              <MaterialIcons name={showBalance ? 'visibility' : 'visibility-off'} size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceAmount}>{showBalance ? '$25,657.80' : '********'}</Text>
          <Text style={styles.historyText}>Transaction History <Text style={styles.historyArrow}>&gt;</Text></Text>

          <View style={styles.overlayCard}>
            <View style={styles.overlayLeft}>
              <View style={styles.overlayIcon}>
                <MaterialIcons name="spa" size={18} color="#2F4BFF" />
              </View>
              <View>
                <Text style={styles.overlayTitle}>Total Savings</Text>
                <Text style={styles.overlayAmount}>********</Text>
              </View>
            </View>
            <View style={styles.planButton}>
              <Text style={styles.planButtonText}>Plans</Text>
              <MaterialIcons name="chevron-right" size={18} color="#2F4BFF" />
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.grid}> 
          {QUICK_ACTIONS.map((action) => (
            <View key={action.label} style={styles.actionCard}>
              {action.badge ? <View style={styles.badge}><Text style={styles.badgeText}>{action.badge}</Text></View> : null}
              <View style={styles.actionIcon}>
                <MaterialIcons name={action.icon as any} size={24} color="#2F4BFF" />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>TO DO</Text>
        <View style={styles.todoList}>
          {TODO_ITEMS.map((item) => (
            <View key={item} style={styles.todoItem}>
              <View style={styles.checkbox}>
                <View style={styles.checkboxInner} />
              </View>
              <Text style={styles.todoText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#2F4BFF',
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: 14,
  },
  heading: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: '#A0A8C3',
    marginTop: 4,
    fontSize: 13,
  },
  chatButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  balanceCard: {
    backgroundColor: '#2F4BFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  balanceTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  eyeButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 10,
  },
  historyText: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 13,
    fontWeight: '600',
  },
  historyArrow: {
    color: '#E2E8F0',
  },
  overlayCard: {
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overlayLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overlayIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#0A1737',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  overlayTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  overlayAmount: {
    color: '#A0A8C3',
    marginTop: 4,
    fontSize: 13,
  },
  planButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  planButtonText: {
    color: '#fff',
    fontWeight: '700',
    marginRight: 6,
    fontSize: 13,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#111',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#0D1A33',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#FF3B30',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  todoList: {
    marginBottom: 40,
  },
  todoItem: {
    backgroundColor: '#111',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2F4BFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 4,
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#2F4BFF',
  },
  todoText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
});
