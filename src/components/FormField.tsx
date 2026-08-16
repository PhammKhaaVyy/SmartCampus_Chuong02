import React from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  inputRef?: React.RefObject<TextInput | null>;
  maxLength?: number;
  inputProps?: Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'>;
}

export function FormField({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  inputRef,
  maxLength,
  inputProps,
}: FormFieldProps) {
  const isOverLength = maxLength ? value.length > maxLength : false;

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {maxLength && (
          <Text style={[styles.counter, isOverLength && styles.counterError]}>
            {value.length}/{maxLength}
          </Text>
        )}
      </View>

      <TextInput
        ref={inputRef}
        style={[
          styles.input,
          error ? styles.inputError : null,
          inputProps?.multiline ? styles.multilineInput : null,
        ]}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholderTextColor={colors.muted}
        accessibilityLabel={label}
        {...inputProps}
      />

      {error && (
        <View style={styles.errorRow} accessibilityRole="alert">
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
  counter: {
    ...typography.meta,
    color: colors.muted,
  },
  counterError: {
    color: colors.danger,
    fontWeight: '700',
  },
  input: {
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    ...typography.body,
    color: colors.text,
    minHeight: 48,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorRow: {
    marginTop: spacing.xs,
  },
  errorText: {
    ...typography.meta,
    color: colors.danger,
  },
});