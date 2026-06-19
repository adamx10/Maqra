import React from "react";
import { View, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import { SPACING } from "../ui/spacing";

/**
 * Lightweight book-opening animation component.
 * Placed at the top of Home screen (LibraryScreen).
 * Uses a small Lottie animation from a public URL.
 * No additional logic – pure UI component.
 */
export const BookAnimation = () => {
  return (
    <View style={styles.container}>
      <LottieView
        source={{ uri: "https://assets2.lottiefiles.com/packages/lf20_x62chJ.json" }}
        autoPlay
        loop={false}
        style={styles.animation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  animation: {
    width: 120,
    height: 120,
  },
});
