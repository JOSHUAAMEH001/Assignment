import { PrimaryButton } from '@/components/xend';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isLoginDisabled = password.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View>
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <View style={styles.logoPlaceholder} />
              <Text style={styles.logoText}>XEND Finance</Text>
            </View>
            <Image
              source={require('../../assets/images/chat.png')}
              style={styles.chatIcon}
            />
          </View>

          <View style={styles.profileRow}>
            <View style={styles.avatarPlaceholder} />
            <View>
              <Text style={styles.welcomeText}>Welcome,</Text>
              <Text style={styles.profileText}>Joshua Ameh</Text>
            </View>
          </View>

          <View style={styles.mainContent}>
            <Text style={styles.title}>Enter your password</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Your Password</Text>
              <View style={styles.inputContainer}>
                <Image
                  source={require('../../assets/images/lock.png')}
                  style={styles.lockIcon}
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter password"
                  placeholderTextColor="#666"
                  style={styles.textInput}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="default"
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeButton}
                >
                  {showPassword ? (
                    <EyeOff color="#fff" size={20} />
                  ) : (
                    <Eye color="#fff" size={20} />
                  )}
                </Pressable>
              </View>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </View>

            <View style={styles.bioButtonContainer}>
              <View style={styles.bioButton}>
                <MaterialIcons name="fingerprint" size={34} color="#2F4BFF" />
              </View>
            </View>

            <PrimaryButton
              title="Login"
              onPress={() => {
                router.replace('/(tabs)/home');
              }}
              disabled={isLoginDisabled}
            />

            <View style={styles.switchAccountRow}>
              <Text style={styles.switchAccountText}>
                Not you?{' '}
                <Text style={styles.switchAccountLink}>Switch account</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Deposits insured by</Text>
            <Text style={styles.footerDivider}> | </Text>
            <View style={styles.badge}> 
              <Text style={styles.badgeText}>tidal</Text>
            </View>
          </View>
          <Text style={styles.footerSmallText}>Backed By:</Text>
          <Text style={styles.footerPartners}>Google FOR STARTUPS • BINANCE</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#222',
    marginRight: 10,
  },
  logoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  chatIcon: {
    width: 24,
    height: 24,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
  },
  avatarPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#222',
    marginRight: 12,
  },
  welcomeText: {
    color: '#999',
    fontSize: 14,
  },
  profileText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  mainContent: {
    marginTop: 30,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  fieldLabel: {
    color: '#7a7a7a',
    marginBottom: 10,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
  },
  lockIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  eyeButton: {
    padding: 8,
  },
  forgotText: {
    color: '#5b8bff',
    fontSize: 13,
    textAlign: 'right',
    marginTop: 10,
  },
  bioButtonContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  bioButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bioIconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: '#131f3d',
  },
  loginButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: '#131F3D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonDisabled: {
    opacity: 0.45,
  },
  loginButtonPressed: {
    opacity: 0.8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  switchAccountRow: {
    alignItems: 'center',
    marginTop: 18,
  },
  switchAccountText: {
    color: '#ddd',
    fontSize: 14,
  },
  switchAccountLink: {
    color: '#ff8b22',
    fontWeight: '600',
  },
  footer: {
    marginBottom: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  footerText: {
    color: '#7a7a7a',
    fontSize: 12,
  },
  footerDivider: {
    color: '#7a7a7a',
    fontSize: 12,
  },
  badge: {
    backgroundColor: '#0a1a33',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 6,
  },
  badgeText: {
    color: '#7ed0ff',
    fontSize: 12,
    fontWeight: '600',
  },
  footerSmallText: {
    color: '#606060',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 6,
  },
  footerPartners: {
    color: '#7a7a7a',
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 0.35,
  },
});
