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
  View
} from 'react-native';
import { LabeledField, PrimaryButton } from '../../components/xend';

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
      // Navigate to next screen (password/verification)
      console.log('Continuing with email:', email);
      router.push('/(auth)/login');
    }
  };

  const isEmailValid = email && EMAIL_REGEX.test(email);
  const isButtonDisabled = !isEmailValid;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {/* Header Navigation */}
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

        {/* Main Content */}
        <ScrollView
          style={styles.scrollContent}
          contentContainerStyle={styles.scrollContentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Text style={styles.title}>Welcome</Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>Enter your email to continue</Text>

          {/* Email Input Section */}
          <LabeledField
            label=""
            value={email}
            onChangeText={handleEmailChange}
            placeholder="Enter your Email"
            icon={require('../../assets/images/email-.png')}
            error={error}
            keyboardType="email-address"
          />

          {/* Continue Button */}
          <PrimaryButton
            title="Continue"
            onPress={handleContinue}
            disabled={isButtonDisabled}
          />
        </ScrollView>

        {/* Footer */}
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
    backgroundColor: '#fff',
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
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginVertical: 12,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginVertical: 10,
    lineHeight: 20,
  },
  inputSection: {
    marginVertical: 24,
  },
  inputContainer: {
    backgroundColor: '#111',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#222',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  inputContainerError: {
    borderColor: '#EF4444',
  },
  emailIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 8,
    fontWeight: '500',
  },
  continueButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  continueButtonDisabled: {
    backgroundColor: '#1e40af',
    shadowOpacity: 0.1,
    elevation: 2,
  },
  continueButtonPressed: {
    backgroundColor: '#1d3a8a',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  continueButtonTextDisabled: {
    opacity: 0.6,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#111',
  },
  footerMainText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    textAlign: 'center',
    marginBottom: 6,
  },
  tidalText: {
    color: '#2563eb',
    fontWeight: '600',
  },
  footerSecondaryText: {
    fontSize: 10,
    color: '#555',
    lineHeight: 14,
    textAlign: 'center',
  },
});
