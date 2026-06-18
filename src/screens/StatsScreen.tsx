import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";
import { StatCard } from "../components/StatCard";

// Zellige Pattern Accent
const ZelligePattern = () => {
  return (
    <View style={styles.zelligeContainer}>
      {Array.from({ length: 15 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.zelligeDiamond,
            {
              backgroundColor:
                i % 3 === 0
                  ? COLORS.majorelleBlue
                  : i % 3 === 1
                  ? COLORS.terracotta
                  : COLORS.mintGreen,
            },
          ]}
        />
      ))}
    </View>
  );
};

export const StatsScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <ZelligePattern />

      {/* Profile Info Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>R</Text>
        </View>
        <View>
          <Text style={styles.profileName}>أنس • Anass</Text>
          <Text style={styles.profileTitle}>قارئ مجتهد • Avid Reader</Text>
        </View>
      </View>

      {/* Grid of Stat Cards */}
      <View style={styles.statsGrid}>
        <StatCard
          icon={<Ionicons name="book" size={24} color={COLORS.majorelleBlue} />}
          value="12"
          label="كتب مقروءة"
          sublabel="Total Books"
          iconBgColor="#E6F0FA"
        />
        <StatCard
          icon={<Ionicons name="document-text" size={24} color={COLORS.terracotta} />}
          value="1,480"
          label="صفحات مقروءة"
          sublabel="Pages Read"
          iconBgColor="#FDF0EC"
        />
        <StatCard
          icon={<Ionicons name="time" size={24} color={COLORS.mintGreen} />}
          value="32.5h"
          label="وقت القراءة"
          sublabel="Reading Time"
          iconBgColor="#EAF7F2"
        />
      </View>

      {/* Weekly Activity Mock Chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartHeading}>نشاط القراءة الأسبوعي • Weekly Activity</Text>
        <View style={styles.mockChartContainer}>
          <View style={styles.chartYAxis}>
            <Text style={styles.yAxisText}>60m</Text>
            <Text style={styles.yAxisText}>30m</Text>
            <Text style={styles.yAxisText}>0m</Text>
          </View>
          <View style={styles.chartBarsRow}>
            {[
              { day: "Lun", val: 30, color: COLORS.majorelleBlue },
              { day: "Mar", val: 45, color: COLORS.terracotta },
              { day: "Mer", val: 15, color: COLORS.majorelleBlue },
              { day: "Jeu", val: 60, color: COLORS.mintGreen },
              { day: "Ven", val: 0, color: COLORS.gray },
              { day: "Sam", val: 40, color: COLORS.majorelleBlue },
              { day: "Dim", val: 55, color: COLORS.terracotta },
            ].map((bar, i) => (
              <View key={i} style={styles.barItem}>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { height: `${(bar.val / 60) * 100}%`, backgroundColor: bar.color }]} />
                </View>
                <Text style={styles.barLabel}>{bar.day}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Language breakdown bar chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartHeading}>توزيع اللغات • Language Breakdown</Text>
        <View style={styles.langBreakdownContainer}>
          <View style={styles.langBar}>
            <View style={[styles.langSegment, { width: "50%", backgroundColor: COLORS.majorelleBlue }]} />
            <View style={[styles.langSegment, { width: "35%", backgroundColor: COLORS.terracotta }]} />
            <View style={[styles.langSegment, { width: "15%", backgroundColor: COLORS.mintGreen }]} />
          </View>
          <View style={styles.langLabelsRow}>
            <View style={styles.langLabelItem}>
              <View style={[styles.langIndicator, { backgroundColor: COLORS.majorelleBlue }]} />
              <Text style={styles.langLabelText}>العربية (50%)</Text>
            </View>
            <View style={styles.langLabelItem}>
              <View style={[styles.langIndicator, { backgroundColor: COLORS.terracotta }]} />
              <Text style={styles.langLabelText}>Français (35%)</Text>
            </View>
            <View style={styles.langLabelItem}>
              <View style={[styles.langIndicator, { backgroundColor: COLORS.mintGreen }]} />
              <Text style={styles.langLabelText}>Amazigh (15%)</Text>
            </View>
          </View>
        </View>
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
    paddingBottom: 80,
  },
  zelligeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    height: 6,
    overflow: "hidden",
    marginHorizontal: -SPACING.xl,
    marginBottom: SPACING.lg,
  },
  zelligeDiamond: {
    width: 30,
    height: 30,
    transform: [{ rotate: "45deg" }],
    marginHorizontal: 4,
    marginTop: -15,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xxl,
    marginTop: SPACING.sm,
  },
  avatarContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.terracotta,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg,
  },
  avatarText: {
    fontSize: TYPOGRAPHY.fontSizes.xxl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.white,
  },
  profileName: {
    fontSize: TYPOGRAPHY.fontSizes.xl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  profileTitle: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.gray,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.xxl,
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  chartHeading: {
    fontSize: TYPOGRAPHY.fontSizes.md,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
    marginBottom: SPACING.lg,
  },
  mockChartContainer: {
    flexDirection: "row",
    height: 120,
    alignItems: "flex-end",
  },
  chartYAxis: {
    justifyContent: "space-between",
    height: "100%",
    paddingBottom: 16,
    marginRight: 12,
  },
  yAxisText: {
    fontSize: 9,
    color: COLORS.gray,
  },
  chartBarsRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    height: "100%",
  },
  barItem: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
    width: 25,
  },
  barTrack: {
    flex: 1,
    width: 10,
    backgroundColor: COLORS.cream,
    borderRadius: 5,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 5,
  },
  barLabel: {
    fontSize: 9,
    color: COLORS.gray,
    marginTop: 6,
  },
  langBreakdownContainer: {
    marginTop: 6,
  },
  langBar: {
    flexDirection: "row",
    height: 16,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: SPACING.lg,
  },
  langSegment: {
    height: "100%",
  },
  langLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  langLabelItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  langIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  langLabelText: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.slate,
  },
});
