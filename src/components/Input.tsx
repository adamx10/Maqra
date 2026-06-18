import React from "react";
import { StyleSheet, TextInput, View, ViewStyle } from "react-native";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";

interface InputProps {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

export const Input = ({ placeholder, value, onChangeText, style, icon }: InputProps) => {
  return (
    <View style={[styles.inputContainer, style]}>
      {icon && <View style={styles.iconWrapper}>{icon}</View>}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: SPACING.lg,
    height: 48,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  iconWrapper: {
    marginRight: SPACING.sm,
  },
  textInput: {
    flex: 1,
    color: COLORS.slate,
    fontSize: TYPOGRAPHY.fontSizes.md,
    textAlign: "left",
  },
});
