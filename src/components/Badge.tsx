import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";

interface BadgeProps {
  text: string;
  type: string;
}

export const Badge = ({ text, type }: BadgeProps) => {
  let bgColor = COLORS.lightGray;
  let textColor = COLORS.slate;

  if (type === "Reading") {
    bgColor = "#E6F0FA";
    textColor = COLORS.majorelleBlue;
  } else if (type === "Completed") {
    bgColor = "#EAF7F2";
    textColor = COLORS.mintGreen;
  } else if (type === "To Read") {
    bgColor = "#FDF0EC";
    textColor = COLORS.terracotta;
  } else if (type === "language") {
    bgColor = COLORS.lightGray;
    textColor = COLORS.slate;
  }

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.badgeText, { color: textColor }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
    marginRight: SPACING.sm,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
  },
});
