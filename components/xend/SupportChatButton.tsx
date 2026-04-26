import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';
import { XendColors } from '../../constants/xend-theme';

interface SupportChatButtonProps {
  onPress?: () => void;
}

export default function SupportChatButton({ onPress }: SupportChatButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Image
        source={require('../../assets/images/chat.png')}
        style={styles.icon}
        resizeMode="contain"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: 44,
    height: 44,
  },
  icon: {
    width: 28,
    height: 28,
    tintColor: XendColors.text,
  },
});