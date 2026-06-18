import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../ui/colors";
import { TYPOGRAPHY } from "../ui/typography";

interface ProgressRingProps {
  progress: number; // 0.0 to 1.0
  size?: number;
  strokeWidth?: number;
}

export const ProgressRing = ({ progress, size = 38, strokeWidth = 2 }: ProgressRingProps) => {
  const percent = Math.round(progress * 100);
  const color = progress === 1 ? COLORS.mintGreen : COLORS.majorelleBlue;

  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: color,
        },
      ]}
    >
      <Text style={styles.ringText}>{percent}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ring: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
  },
  ringText: {
    fontSize: 9,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
});
