import React, { useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  thumbnailUri?: string;
  isDecorative?: boolean;
}

interface CourseCardProps {
  course: Course;
  onPress: (id: string) => void;
}

export function CourseCard({ course, onPress }: CourseCardProps) {
  const [imgState, setImgState] = useState<'loading' | 'success' | 'error'>('loading');

  return (
    <Pressable
      onPress={() => onPress(course.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${course.title}, Giảng viên: ${course.instructor}, Tiến độ: ${course.progress}%`}
      accessibilityHint="Nhấn đúp để mở chi tiết khóa học"
    >
      <View style={styles.imageWrapper}>
        {course.thumbnailUri && imgState !== 'error' ? (
          <>
            <Image
              source={{ uri: course.thumbnailUri }}
              style={styles.image}
              resizeMode="cover"
              onLoadStart={() => setImgState('loading')}
              onLoad={() => setImgState('success')}
              onError={() => setImgState('error')}
              aria-hidden={course.isDecorative}
              accessibilityLabel={!course.isDecorative ? `Hình minh họa ${course.title}` : undefined}
            />
            {imgState === 'loading' && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            )}
          </>
        ) : (
          <View style={styles.fallbackSurface} aria-hidden={true}>
            <Text style={styles.fallbackText}>Không thể tải ảnh</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {course.title}
        </Text>
        <Text style={styles.instructor}>GV: {course.instructor}</Text>

        <View style={styles.progressRow}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${course.progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{course.progress}%</Text>
        </View>

        <View style={styles.actionBtn}>
          <Text style={styles.actionText}>VÀO HỌC</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexBasis: 160,
    minWidth: 150,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.2,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  imageWrapper: {
    width: '100%',
    height: 80,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  fallbackSurface: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e2e8f0',
  },
  fallbackText: {
    ...typography.meta,
    color: colors.muted,
    fontWeight: '600',
  },
  content: {
    padding: spacing.sm,
  },
  title: {
    ...typography.label,
    color: colors.text,
    minHeight: 32,
  },
  instructor: {
    ...typography.meta,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  progressBar: {
    flex: 1,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
  },
  progressText: {
    ...typography.meta,
    fontWeight: '700',
    color: colors.muted,
    width: 30,
    textAlign: 'right',
  },
  actionBtn: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.sm,
    paddingVertical: 6,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  actionText: {
    ...typography.meta,
    fontWeight: '700',
    color: colors.surface,
  },
});