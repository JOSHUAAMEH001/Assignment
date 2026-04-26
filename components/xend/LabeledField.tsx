import React from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { XendColors } from '../../constants/xend-theme';

interface LabeledFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  icon?: any;
  rightIcon?: React.ReactNode;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}

export default function LabeledField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  rightIcon,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
}: LabeledFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        {icon && <Image source={icon} style={styles.icon} />}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={XendColors.textSecondary}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: XendColors.textSecondary,
    fontSize: 14,
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: XendColors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
    borderWidth: 1,
    borderColor: XendColors.border,
  },
  inputError: {
    borderColor: XendColors.error,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: XendColors.textSecondary,
    marginRight: 12,
  },
  rightIcon: {
    marginLeft: 12,
  },
  input: {
    flex: 1,
    color: XendColors.text,
    fontSize: 16,
  },
  errorText: {
    color: XendColors.error,
    fontSize: 12,
    marginTop: 4,
  },
});