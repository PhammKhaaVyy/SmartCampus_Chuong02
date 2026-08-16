import React from 'react';
import { Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius } from '../theme';

interface IconButtonProps {
  icon: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel: string; // Bắt buộc cho trợ năng
  accessibilityHint?: string;
  onPress: () => void;
}

export function IconButton({
  icon,
  loading = false,
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
  onPress,
}: IconButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={isDisabled ? undefined : onPress}
      disabled={isDisabled}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.container,
        pressed && !isDisabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? <ActivityIndicator size="small" color={colors.primary} /> : icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 48,
    height: 48,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: 1.2,
    borderColor: '#bfdbfe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    backgroundColor: '#dbeafe',
    borderColor: '#1d4ed8',
    transform: [{ scale: 0.94 }],
  },
  disabled: {
    opacity: 0.4,
    backgroundColor: colors.background,
  },
});