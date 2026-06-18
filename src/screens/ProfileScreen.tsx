import React from "react";
import { StyleSheet, View, Text, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";
import { Button } from "../components/Button";

// Placeholder data for history of profile photos
const PHOTO_HISTORY = [
  { id: "1", uri: "https://via.placeholder.com/100" },
  { id: "2", uri: "https://via.placeholder.com/100" },
  { id: "3", uri: "https://via.placeholder.com/100" },
];

export const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profil • Profile</Text>
      </View>

      {/* Avatar placeholder */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarLetter}>R</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.buttonsRow}>
        <Button
          label="Prendre une photo"
          variant="primary"
          icon={<Ionicons name="camera" size={20} color={COLORS.white} />}
          style={styles.button}
        />
        <Button
          label="Choisir depuis la galerie"
          variant="secondary"
          icon={<Ionicons name="images" size={20} color={COLORS.slate} />}
          style={styles.button}
        />
      </View>

      {/* History of previous profile photos */}
      <View style={styles.historyContainer}>
        <Text style={styles.sectionHeading}>Historique des photos</Text>
        <View style={styles.historyList}>
          {PHOTO_HISTORY.map((item) => (
            <Image key={item.id} source={{ uri: item.uri }} style={styles.historyImage} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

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
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: SPACING.lg,
  },
  button: {
    flex: 1,
    marginHorizontal: SPACING.sm,
  },
  historyContainer: {
    marginTop: SPACING.lg,
  },
  sectionHeading: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
    color: COLORS.slate,
    marginBottom: SPACING.sm,
  },
  historyList: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  historyImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: COLORS.lightGray,
  },
});
