import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../theme';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.headerTitle}>
        {title}
      </Text>
      {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    minWidth: 0,
  },
  headerTitle: {
    ...typography.header,
    color: colors.primaryDark,
  },
  headerSubtitle: {
    ...typography.meta,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
});