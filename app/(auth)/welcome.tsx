import { PrimaryButton, TrustFooter, XendLogo } from '@/components/xend';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View />
        <TouchableOpacity style={styles.chatButton}>
          <Image
            source={require('../../assets/images/chat.png')}
            style={styles.chatIcon}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoSection}>
          <XendLogo />
        </View>

        <View style={styles.textSection}>
          <Text style={styles.title}>Welcome to the
Future of finance</Text>
          <Text style={styles.subtitle}>
            To get started create an account, if you already have an account we will log you in
          </Text>
        </View>

        <View style={styles.buttonsSection}>
          <PrimaryButton
            title="Continue with Email"
            onPress={() => router.push('/(auth)/email')}
            icon={<Image source={require('../../assets/images/email-.png')} style={styles.buttonIcon} />}
          />

          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <Image
              source={require('@/assets/images/google.png')}
              style={styles.buttonIcon}
            />
            <Text style={styles.secondaryButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <Image
              source={require('@/assets/images/apple.png')}
              style={styles.buttonIcon}
            />
            <Text style={styles.secondaryButtonText}>Continue with Apple</Text>
          </TouchableOpacity>
        </View>

        <TrustFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  chatButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  textSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonsSection: {
    paddingHorizontal: 4,
    gap: 12,
    marginBottom: 32,
  },
  buttonIcon: {
    width: 20,
    height: 20,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2F4BFF',
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
