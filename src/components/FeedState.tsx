import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing, typography, radius } from '../theme';
import { SecondaryButton } from './SecondaryButton';

export type FeedStateProps =
  | { status: 'loading'; message?: string }
  | { status: 'empty'; message?: string }
  | { status: 'no_match'; query: string; onClear: () => void }
  | { status: 'error'; message: string; onRetry: () => void };

export function FeedState(props: FeedStateProps) {
  if (props.status === 'loading') {
    return (
      <View style={styles.container} accessibilityRole="alert" accessibilityState={{ busy: true }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.stateText}>{props.message || 'Đang tải thông báo từ máy chủ...'}</Text>
      </View>
    );
  }

  if (props.status === 'error') {
    return (
      <View style={styles.container} accessibilityRole="alert">
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.errorTitle}>Đã xảy ra sự cố</Text>
        <Text style={styles.stateText}>{props.message}</Text>
        <View style={styles.actionWrapper}>
          <SecondaryButton title="Thử lại kết nối" onPress={props.onRetry} />
        </View>
      </View>
    );
  }

  if (props.status === 'no_match') {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>🔍</Text>
        <Text style={styles.stateTitle}>Không tìm thấy kết quả</Text>
        <Text style={styles.stateText}>Không có thông báo nào khớp với từ khóa "{props.query}".</Text>
        <View style={styles.actionWrapper}>
          <SecondaryButton title="Xóa bộ lọc tìm kiếm" onPress={props.onClear} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📭</Text>
      <Text style={styles.stateTitle}>Chưa có thông báo</Text>
      <Text style={styles.stateText}>{props.message || 'Hiện tại không có thông báo mới nào.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    marginVertical: spacing.md,
  },
  icon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  stateTitle: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  errorTitle: {
    ...typography.title,
    color: colors.danger,
    marginBottom: spacing.xs,
  },
  stateText: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
  },
  actionWrapper: {
    marginTop: spacing.md,
  },
});