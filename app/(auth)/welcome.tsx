import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PrimaryButton, TrustFooter, XendLogo } from '../../components/xend';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  const handleEmailPress = () => {
    router.push('/(auth)/email');
  };

  const handleGooglePress = () => {
    // Handle Google sign-in
    console.log('Google sign-in');
  };

  const handleApplePress = () => {
    // Handle Apple sign-in
    console.log('Apple sign-in');
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Navigation */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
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
        {/* Logo Container with Shadow */}
        <View style={styles.logoSection}>
          <XendLogo />
        </View>

        {/* Title and Subtitle */}
        <View style={styles.textSection}>
          <Text style={styles.title}>Welcome to the{'\n'}Future of Finance</Text>
          <Text style={styles.subtitle}>
            To get started create an account, if you already have an account we will log you in
          </Text>
        </View>

        {/* Buttons Section */}
        <View style={styles.buttonsSection}>
          {/* Primary Button - Email */}
          <PrimaryButton
            title="Continue with Email"
            onPress={handleEmailPress}
            icon={<Image source={require('../../assets/images/email-.png')} style={styles.buttonIcon} />}
          />

          {/* Secondary Button - Google */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleGooglePress}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../assets/images/google.png')}
              style={styles.buttonIcon}
            />
            <Text style={styles.secondaryButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Secondary Button - Apple */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleApplePress}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../assets/images/apple.png')}
              style={styles.buttonIcon}
            />
            <Text style={styles.secondaryButtonText}>Continue with Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Trust Section */}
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
  backIcon: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  chatButton: {
    padding: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: 44,
    height: 44,
  },
  chatIcon: {
    width: 28,
    height: 28,
    tintColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 32,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  logoShadow: {
    shadowColor: '#1F4B99',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  logoContainer: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 12,
    borderColor: '#D4AF84',
  },
  logo: {
    width: 100,
    height: 100,
  },
  textSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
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
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: '#1F4B99',
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#1F4B99',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderColor: '#1F4B99',
    borderWidth: 2,
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  buttonIcon: {
    width: 20,
    height: 20,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  trustSection: {
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 6,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  trustIcon: {
    fontSize: 16,
    color: '#22C55E',
    marginRight: 6,
  },
  trustText: {
    fontSize: 12,
    color: '#666',
  },
  trustBrand: {
    fontSize: 12,
    color: '#1F4B99',
    fontWeight: '600',
  },
  backedByText: {
    fontSize: 11,
    color: '#555',
    textAlign: 'center',
    marginTop: 4,
  },
});
