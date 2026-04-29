import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { XendColors } from '../../constants/xend-theme';

interface XendLogoProps {
  size?: number;
}

export default function XendLogo({ size = 180 }: XendLogoProps) {
  return (
    <View style={[styles.logoShadow]}>
      <View style={[styles.logoContainer, { width: size, height: size, borderRadius: size / 2 }]}>
        <Image
          source={require('../../assets/images/log.png')}
          style={[styles.logo, { width: size * 0.8, height: size * 0.8 }]}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoShadow: {
    shadowColor: XendColors.secondary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  logoContainer: {
    backgroundColor: XendColors.text,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 12,
    borderColor: '#D4AF84',
  },
  logo: {},
});