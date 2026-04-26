import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { XendColors } from '../../constants/xend-theme';

export default function TrustFooter() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.checkmark}>✓</Text>
        <Text style={styles.text}>Deposits insured by </Text>
        <Text style={styles.brand}>tidal</Text>
      </View>
      <Text style={styles.backedBy}>
        Backed by Google for Startups • Binance
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkmark: {
    color: XendColors.success,
    fontSize: 16,
    marginRight: 4,
  },
  text: {
    color: XendColors.textSecondary,
    fontSize: 14,
  },
  brand: {
    color: XendColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  backedBy: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
});