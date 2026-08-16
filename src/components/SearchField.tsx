import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

interface SearchFieldProps {
  value: string;
  placeholder?: string;
  onChangeText: (query: string) => void;
  onDeleteText: () => void;
  onSubmit?: () => void;
}

export default function SearchField({
  value,
  placeholder = 'Tìm kiếm...',
  onChangeText,
  onDeleteText,
  onSubmit,
}: SearchFieldProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        accessibilityRole="search"
        style={styles.searchInput}
      />
      {value.length > 0 && (
        <Pressable
          onPress={onDeleteText}
          style={styles.clearBtn}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Xóa từ khóa tìm kiếm"
        >
          <Text style={styles.clearIcon} aria-hidden={true}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.xs,
  },
  clearBtn: {
    minWidth: 32,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearIcon: {
    fontSize: 14,
    color: colors.muted,
    fontWeight: 'bold',
  },
});