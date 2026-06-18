import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  sublabel: string;
  iconBgColor?: string;
}

export const StatCard = ({
  icon,
  value,
  label,
  sublabel,
  iconBgColor = "#E6F0FA",
}: StatCardProps) => {
  return (
    <View style={styles.card}>
      <View style={[styles.iconWrapper, { backgroundColor: iconBgColor }]}>
        {icon}
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.sublabel}>{sublabel}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: "center",
    marginHorizontal: SPACING.xs,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  value: {
    fontSize: TYPOGRAPHY.fontSizes.xl,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.slate,
    textAlign: "center",
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
  },
  sublabel: {
    fontSize: 8,
    color: COLORS.gray,
    textAlign: "center",
  },
});
