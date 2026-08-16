import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { Header } from '../../components/Header';
import StudentCard from '../../components/StudentCard';
import SearchField from '../../components/SearchField';
import { CourseCard, Course } from '../../components/CourseCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SecondaryButton } from '../../components/SecondaryButton';
import { IconButton } from '../../components/IconButton';
import { AnnouncementsScreen } from '../announcements/AnnouncementsScreen';
import { RegistrationFormScreen } from '../profile/RegistrationFormScreen';

const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Lập trình thiết bị di động nâng cao',
    instructor: 'TS. Nguyễn Văn B',
    progress: 85,
    thumbnailUri: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
  },
  {
    id: 'c2',
    title: 'Kiến trúc và thiết kế phần mềm',
    instructor: 'ThS. Trần Thị C',
    progress: 40,
    thumbnailUri: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
  },
];

export function DashboardScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;

  const [tab, setTab] = useState<'dashboard' | 'announcements' | 'profile'>('dashboard');
  const [search, setSearch] = useState('');

  if (tab === 'announcements') {
    return (
      <View style={styles.screen}>
        <View style={styles.navBar}>
          <IconButton
            icon={<Text style={styles.navIcon}>←</Text>}
            accessibilityLabel="Quay lại bảng điều khiển"
            onPress={() => setTab('dashboard')}
          />
          <Header title="BẢNG TIN THÔNG BÁO" />
        </View>
        <AnnouncementsScreen />
      </View>
    );
  }

  if (tab === 'profile') {
    return (
      <View style={styles.screen}>
        <View style={styles.navBar}>
          <IconButton
            icon={<Text style={styles.navIcon}>←</Text>}
            accessibilityLabel="Quay lại bảng điều khiển"
            onPress={() => setTab('dashboard')}
          />
          <Header title="CHỈNH SỬA HỒ SƠ" />
        </View>
        <RegistrationFormScreen />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.topHeader}>
        <Header title="HỆ THỐNG CỔNG THÔNG TIN" subtitle="SMARTCAMPUS" />
        <IconButton
          icon={<Text style={styles.navIcon}>👤</Text>}
          accessibilityLabel="Chuyển đến màn hình hồ sơ sinh viên"
          onPress={() => setTab('profile')}
        />
      </View>

      <StudentCard onEditPress={() => setTab('profile')} />

      <View style={styles.searchSection}>
        <SearchField
          value={search}
          placeholder="Tìm kiếm môn học, tài liệu, tin tức..."
          onChangeText={setSearch}
          onDeleteText={() => setSearch('')}
        />
      </View>

      <Text style={styles.sectionHeading} accessibilityRole="header">
        DANH SÁCH MÔN HỌC THEO KỲ
      </Text>
      <View style={[styles.courseGrid, isWide && styles.courseGridWide]}>
        {COURSES.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => alert(`Mở khóa học: ${course.title}`)}
          />
        ))}
      </View>

      <Text style={styles.sectionHeading} accessibilityRole="header">
        TÁC VỤ NHANH
      </Text>
      <View style={styles.actionsGrid}>
        <View style={styles.actionCol}>
          <SecondaryButton
            title="Bảng tin thông báo"
            onPress={() => setTab('announcements')}
          />
        </View>
        <View style={styles.actionCol}>
          <SecondaryButton
            title="Xem điểm tổng hợp"
            onPress={() => alert('Đang tải điểm số tổng hợp...')}
          />
        </View>
      </View>

      <View style={styles.primaryAction}>
        <PrimaryButton
          title="THANH TOÁN HỌC PHÍ TRỰC TUYẾN"
          onPress={() => alert('Chuyển hướng đến cổng thanh toán')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  navIcon: {
    fontSize: 18,
    color: colors.primaryDark,
  },
  searchSection: {
    marginVertical: spacing.sm,
  },
  sectionHeading: {
    ...typography.title,
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  courseGridWide: {
    flexDirection: 'row',
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  actionCol: {
    flex: 1,
  },
  primaryAction: {
    marginTop: spacing.xs,
  },
});