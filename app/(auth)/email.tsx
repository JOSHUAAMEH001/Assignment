import { LabeledField, PrimaryButton } from '@/components/xend';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (emailInput: string) => {
    if (!emailInput) {
      setError('');
      return false;
    }
    if (!EMAIL_REGEX.test(emailInput)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (text) {
      validateEmail(text);
    } else {
      setError('');
    }
  };

  const handleContinue = () => {
    if (validateEmail(email)) {
      router.push('/(auth)/login');
    }
  };

  const isEmailValid = email && EMAIL_REGEX.test(email);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
            onPress={() => router.back()}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.chatButton,
              pressed && styles.chatButtonPressed,
            ]}
          >
            <Image
              source={require('../../assets/images/chat.png')}
              style={styles.chatIcon}
              resizeMode="contain"
            />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollContent}
          contentContainerStyle={styles.scrollContentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>Enter your email address</Text>

          <LabeledField
            label="Email"
            value={email}
            onChangeText={handleEmailChange}
            placeholder="Enter your Email"
            icon={require('../../assets/images/email-.png')}
            error={error}
            keyboardType="email-address"
          />

          <PrimaryButton
            title="Continue"
            onPress={handleContinue}
            disabled={!isEmailValid}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerMainText}>
            Deposits insured by{' '}
            <Text style={styles.tidalText}>tidal</Text>
          </Text>
          <Text style={styles.footerSecondaryText}>
            Backed By: Google FOR STARTUPS • BINANCE
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  keyboardAvoidingView: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#000',
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: 44,
    height: 44,
  },
  backButtonPressed: {
    backgroundColor: '#1a1a1a',
  },
  backIcon: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  chatButton: {
    padding: 8,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    width: 44,
    height: 44,
    backgroundColor: '#111',
  },
  chatButtonPressed: {
    opacity: 0.8,
  },
  chatIcon: {
    width: 24,
    height: 24,
  },
  scrollContent: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    marginVertical: 12,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  footerMainText: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
  tidalText: {
    color: '#2F4BFF',
    fontWeight: '700',
  },
  footerSecondaryText: {
    color: '#666',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
});
