import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { radius, spacing, typography } from '../theme';
import Avatar from './Avatar';
import { SecondaryButton } from './SecondaryButton';

interface StudentCardProps {
  onEditPress?: () => void;
}

export default function StudentCard({ onEditPress }: StudentCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.profileRow}>
        <Avatar name="Nguyen Van A" size={56} />
        <View style={styles.infoColumn}>
          <Text style={styles.welcomeText}>Chào mừng bạn quay trở lại</Text>
          <Text style={styles.nameText} numberOfLines={2}>Nguyễn Văn A</Text>
          <Text style={styles.metaText}>MSSV: SC-2026-0089</Text>
          <Text style={styles.metaText}>Ngành: Kỹ thuật Phần mềm</Text>
        </View>
      </View>
      {onEditPress && (
        <View style={styles.actionWrapper}>
          <SecondaryButton title="Sửa hồ sơ" onPress={onEditPress} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#eef2ff',
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    marginVertical: spacing.xs,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  infoColumn: {
    flex: 1,
    minWidth: 0,
  },
  welcomeText: {
    ...typography.meta,
    color: '#4338ca',
    fontWeight: '700',
  },
  nameText: {
    ...typography.title,
    color: '#1e1b4b',
    marginTop: 2,
  },
  metaText: {
    ...typography.body,
    fontSize: 11.5,
    color: '#6366f1',
    marginTop: 2,
  },
  actionWrapper: {
    marginTop: spacing.sm,
    alignSelf: 'flex-end',
  },
});