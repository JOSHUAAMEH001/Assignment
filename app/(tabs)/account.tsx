import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { XendColors } from '../../constants/xend-theme';

export default function AccountScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: XendColors.text,
    fontSize: 24,
  },
});