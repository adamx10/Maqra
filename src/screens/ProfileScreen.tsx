import React from "react";
import { StyleSheet, View, Text, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";
import { Badge } from "../components/Badge";
import  Permissions  from "expo";
// Static mock data for reading history
const READING_HISTORY = [
  {
    id: "1",
    cover: "https://via.placeholder.com/80",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    date: "2023-07-12",
  },
  {
    id: "2",
    cover: "https://via.placeholder.com/80",
    title: "مقدمة ابن خلدون",
    author: "Ibn Khaldun",
    date: "2023-06-30",
  },
];

export const ProfileScreen = () => (
  <ScrollView
    style={styles.container}
    contentContainerStyle={styles.scrollContent}
    showsVerticalScrollIndicator={false}
  >
    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.title}>Profil • Profile</Text>
    </View>

    {/* Avatar and user info */}
    <View style={styles.avatarContainer}>
      <View style={styles.avatarPlaceholder}>
        <Text style={styles.avatarLetter}>R</Text>
      </View>
      <Text style={styles.userName}>Rachid BenAli</Text>
      <Text style={styles.subtitle}>Reader</Text>
    </View>

    {/* Reading History Section */}
    <View style={styles.historySection}>
      <Text style={styles.sectionTitle}>Reading History</Text>
      {READING_HISTORY.map((item) => (
        <View key={item.id} style={styles.historyItem}>
          <Image source={{ uri: item.cover }} style={styles.historyCover} />
          <View style={styles.historyInfo}>
            <Text style={styles.historyTitle}>{item.title}</Text>
            <Text style={styles.historyAuthor}>{item.author}</Text>
            <Badge text="Completed" type="Completed" />
            <Text style={styles.historyDate}>{item.date}</Text>
          </View>
        </View>
      ))}
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.sm,
    paddingBottom: 100,
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSizes.xl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.lightGray,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  avatarLetter: {
    fontSize: 48,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.white,
  },
  userName: {
    marginTop: SPACING.sm,
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
    color: COLORS.slate,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    color: COLORS.gray,
  },
  historySection: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
    color: COLORS.slate,
    marginBottom: SPACING.sm,
  },
  historyItem: {
    flexDirection: "row",
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  historyCover: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  historyInfo: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  historyTitle: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  historyAuthor: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.gray,
  },
  historyDate: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.gray,
    marginTop: 2,
  },
});
