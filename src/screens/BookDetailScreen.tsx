import React from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Book } from "../data/mockBooks";

interface BookDetailScreenProps {
  book: Book;
  onBack: () => void;
}

export const BookDetailScreen = ({ book, onBack }: BookDetailScreenProps) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* Detail Header bar */}
      <View style={styles.detailHeader}>
        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={24} color={COLORS.slate} />
        </TouchableOpacity>
        <Text style={styles.detailHeaderTitle}>تفاصيل الكتاب • Details</Text>
        <TouchableOpacity style={styles.moreButton} activeOpacity={0.8}>
          <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.slate} />
        </TouchableOpacity>
      </View>

      {/* Main Cover & Metadata Card */}
      <View style={styles.detailCard}>
        <View style={[styles.largeCoverMock, { backgroundColor: book.coverColor }]}>
          <Text style={styles.largeCoverTitle}>{book.title}</Text>
          <Text style={styles.largeCoverAuthor}>{book.author}</Text>
          <View style={styles.largeCoverSpine} />
        </View>

        <Text style={styles.detailTitle}>{book.title}</Text>
        <Text style={styles.detailAuthor}>بلمسة من {book.author}</Text>

        <View style={styles.detailBadgeRow}>
          <Badge text={book.language} type="language" />
          <Badge text={book.genre} type="genre" />
          <Badge text={book.status} type={book.status} />
        </View>
      </View>

      {/* Progress card */}
      <View style={styles.statusSectionCard}>
        <Text style={styles.sectionHeading}>التقدم في القراءة • Reading Progress</Text>
        <View style={styles.progressBarContainerBig}>
          <View style={styles.progressBarBigBackground}>
            <View style={[styles.progressBarBigFill, { width: `${book.progress * 100}%` }]} />
          </View>
          <View style={styles.progressStatsLabelRow}>
            <Text style={styles.progressStatsLabelText}>
              صفحة {book.currentPage} من {book.totalPages}
            </Text>
            <Text style={styles.progressPercentText}>{Math.round(book.progress * 100)}%</Text>
          </View>
        </View>

        {/* Buttons Composition */}
        <View style={styles.actionButtonsRow}>
          <Button
            label="ابدأ القراءة"
            variant="primary"
            icon={<Ionicons name="play" size={18} color={COLORS.white} />}
            style={styles.actionButton}
          />
          <Button
            label="تحديث الصفحة"
            variant="secondary"
            icon={<Ionicons name="create-outline" size={18} color={COLORS.slate} />}
            style={styles.actionButton}
          />
        </View>

        <Button
          label="إنهاء الكتاب الحالي"
          variant="outline"
          icon={<Ionicons name="checkmark-done" size={20} color={COLORS.mintGreen} />}
          style={styles.outlineButton}
        />
      </View>

      {/* Star Rating Card (UI Only) */}
      <View style={styles.ratingCard}>
        <Text style={styles.sectionHeading}>تقييمك • Your Rating</Text>
        <View style={styles.starsRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Ionicons
              key={i}
              name={i < book.rating ? "star" : "star-outline"}
              size={28}
              color={i < book.rating ? COLORS.gold : COLORS.gray}
              style={styles.starIcon}
            />
          ))}
        </View>
      </View>

      {/* Reading Session History Card */}
      <View style={styles.historyCard}>
        <Text style={styles.sectionHeading}>جلسات القراءة • Reading Sessions</Text>
        {book.sessions.length === 0 ? (
          <Text style={styles.noHistoryText}>لا توجد جلسات مسجلة بعد لهذا الكتاب.</Text>
        ) : (
          book.sessions.map((session, index) => (
            <View key={index} style={styles.sessionItem}>
              <View style={styles.sessionLeft}>
                <Ionicons name="calendar-outline" size={18} color={COLORS.terracotta} />
                <Text style={styles.sessionDate}>{session.date}</Text>
              </View>
              <View style={styles.sessionRight}>
                <Text style={styles.sessionMetric}>{session.pages} صفحات</Text>
                <Text style={styles.sessionDivider}>•</Text>
                <Text style={styles.sessionTime}>{session.time}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.sm,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  detailHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 50,
    marginBottom: SPACING.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  detailHeaderTitle: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  detailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: SPACING.xl,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: SPACING.xl,
  },
  largeCoverMock: {
    width: 140,
    height: 200,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  largeCoverSpine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 10,
    backgroundColor: COLORS.transparentBlack,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  largeCoverTitle: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    fontSize: TYPOGRAPHY.fontSizes.xl,
    textAlign: "center",
    marginBottom: 6,
  },
  largeCoverAuthor: {
    color: "rgba(255,255,255,0.8)",
    fontSize: TYPOGRAPHY.fontSizes.sm,
  },
  detailTitle: {
    fontSize: TYPOGRAPHY.fontSizes.xxl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
    textAlign: "center",
    marginBottom: SPACING.sm,
  },
  detailAuthor: {
    fontSize: TYPOGRAPHY.fontSizes.md,
    color: COLORS.gray,
    marginBottom: SPACING.lg,
  },
  detailBadgeRow: {
    flexDirection: "row",
  },
  statusSectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeading: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
    marginBottom: SPACING.md,
  },
  progressBarContainerBig: {
    marginBottom: SPACING.xl,
  },
  progressBarBigBackground: {
    height: 10,
    backgroundColor: COLORS.lightGray,
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: SPACING.sm,
  },
  progressBarBigFill: {
    height: "100%",
    backgroundColor: COLORS.majorelleBlue,
    borderRadius: 5,
  },
  progressStatsLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressStatsLabelText: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    color: COLORS.slate,
  },
  progressPercentText: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.majorelleBlue,
  },
  actionButtonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  outlineButton: {
    marginTop: SPACING.xs,
  },
  ratingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    alignItems: "center",
  },
  starsRow: {
    flexDirection: "row",
    marginTop: SPACING.xs,
  },
  starIcon: {
    marginRight: SPACING.sm,
  },
  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SPACING.xl,
  },
  noHistoryText: {
    color: COLORS.gray,
    textAlign: "center",
    marginTop: 10,
  },
  sessionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cream,
  },
  sessionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  sessionDate: {
    marginLeft: SPACING.sm,
    color: COLORS.slate,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
  },
  sessionRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  sessionMetric: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
    color: COLORS.slate,
  },
  sessionDivider: {
    marginHorizontal: 6,
    color: COLORS.gray,
  },
  sessionTime: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    color: COLORS.gray,
  },
});
