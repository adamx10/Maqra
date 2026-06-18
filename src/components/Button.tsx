import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from "react-native";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "outline";
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const Button = ({
  label,
  onPress,
  variant = "primary",
  style,
  textStyle,
  icon,
}: ButtonProps) => {
  let buttonStyle: ViewStyle = styles.primaryButton;
  let labelStyle: TextStyle = styles.primaryButtonText;

  if (variant === "secondary") {
    buttonStyle = styles.secondaryButton;
    labelStyle = styles.secondaryButtonText;
  } else if (variant === "outline") {
    buttonStyle = styles.outlineButton;
    labelStyle = styles.outlineButtonText;
  }

  return (
    <TouchableOpacity
      style={[styles.baseButton, buttonStyle, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {icon}
      <Text style={[labelStyle, textStyle, icon ? { marginLeft: SPACING.sm } : null]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    flexDirection: "row",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
  },
  primaryButton: {
    backgroundColor: COLORS.majorelleBlue,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    fontSize: TYPOGRAPHY.fontSizes.md,
  },
  secondaryButton: {
    backgroundColor: COLORS.cream,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  secondaryButtonText: {
    color: COLORS.slate,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
    fontSize: TYPOGRAPHY.fontSizes.md,
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.mintGreen,
  },
  outlineButtonText: {
    color: COLORS.mintGreen,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    fontSize: TYPOGRAPHY.fontSizes.md,
  },
});
