import React, { useState } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import { colors, spacing, typography, radius } from '../../theme';
import SearchField from '../../components/SearchField';
import { FeedState } from '../../components/FeedState';

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: 'Học vụ' | 'Khảo thí' | 'Sự kiện';
  publishedAt: string;
  period: 'Hôm nay' | 'Tuần này' | 'Trước đó';
}

export interface AnnouncementSection {
  title: 'Hôm nay' | 'Tuần này' | 'Trước đó';
  data: Announcement[];
}

const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-01',
    title: '[Học vụ] Đăng ký học phần tín chỉ học kỳ 1 năm học 2026 - 2027',
    summary: 'Hệ thống mở cổng đăng ký từ 08:00 hôm nay cho toàn thể sinh viên Khóa 19.',
    category: 'Học vụ',
    publishedAt: '16/08/2026',
    period: 'Hôm nay',
  },
  {
    id: 'ann-02',
    title: '[Khảo thí] Lịch thi kết thúc học phần đợt 2',
    summary: 'Sinh viên kiểm tra danh sách phòng thi và mang theo thẻ sinh viên có ảnh hợp lệ.',
    category: 'Khảo thí',
    publishedAt: '12/08/2026',
    period: 'Tuần này',
  },
  {
    id: 'ann-03',
    title: '[Sự kiện] Hội thảo Công nghệ Di động và Trí tuệ Nhân tạo 2026',
    summary: 'Diễn đàn giao lưu công nghệ cùng các chuyên gia và kỹ sư doanh nghiệp hàng đầu.',
    category: 'Sự kiện',
    publishedAt: '02/08/2026',
    period: 'Trước đó',
  },
];

export function AnnouncementsScreen() {
  const { fontScale, height } = useWindowDimensions();
  const [query, setQuery] = useState('');

  // Tắt sticky header nếu font chữ phóng to (> 1.2x) hoặc màn hình thấp để tránh che nội dung
  const shouldEnableSticky = fontScale <= 1.2 && height >= 600;

  // Lọc dữ liệu theo từ khóa tìm kiếm
  const filtered = MOCK_ANNOUNCEMENTS.filter(item =>
    `${item.title} ${item.summary} ${item.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  // Nhóm dữ liệu thành 3 Sections
  const sections: AnnouncementSection[] = [
  { title: 'Hôm nay' as const, data: filtered.filter(i => i.period === 'Hôm nay') },
  { title: 'Tuần này' as const, data: filtered.filter(i => i.period === 'Tuần này') },
  { title: 'Trước đó' as const, data: filtered.filter(i => i.period === 'Trước đó') },
].filter(sec => sec.data.length > 0);

  const renderItem = ({ item }: { item: Announcement }) => (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      accessibilityRole="button"
      accessibilityLabel={`${item.category}: ${item.title}`}
      accessibilityHint="Nhấn đúp để xem chi tiết thông báo"
      onPress={() => alert(`Chi tiết thông báo: ${item.title}`)}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{item.category}</Text>
      </View>
      <Text style={styles.rowTitle}>{item.title}</Text>
      <Text style={styles.rowSummary} numberOfLines={2} ellipsizeMode="tail">
        {item.summary}
      </Text>
      <Text style={styles.rowDate}>Ngày đăng: {item.publishedAt}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <SearchField
          value={query}
          placeholder="Tìm kiếm thông báo..."
          onChangeText={setQuery}
          onDeleteText={() => setQuery('')}
        />
      </View>

      <SectionList<Announcement, AnnouncementSection>
        sections={sections}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {title}
            </Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
        stickySectionHeadersEnabled={shouldEnableSticky}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <FeedState
            status="no_match"
            query={query}
            onClear={() => setQuery('')}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  searchWrapper: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  sectionHeader: {
    backgroundColor: colors.background,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.primaryDark,
    textTransform: 'uppercase',
  },
  row: {
    paddingVertical: spacing.md,
    minHeight: 48,
  },
  rowPressed: {
    backgroundColor: colors.background,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
    marginBottom: spacing.xs,
  },
  badgeText: {
    ...typography.meta,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  rowTitle: {
    ...typography.label,
    color: colors.text,
  },
  rowSummary: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs,
    lineHeight: 18,
  },
  rowDate: {
    ...typography.meta,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
  sectionGap: {
    height: 6,
  },
});