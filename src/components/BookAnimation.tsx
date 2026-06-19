import React from "react";
import { View, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import { SPACING } from "../ui/spacing";

/**
 * BookAnimation
 * Renders a locally-bundled Lottie book-opening animation.
 * ✅ autoPlay + loop — no logic, no state, pure UI.
 */
export const BookAnimation = () => (
  <View style={styles.container}>
    <LottieView
      source={require("../../assets/animations/book-opening.json")}
      autoPlay
      loop
      style={styles.animation}
      resizeMode="contain"
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  animation: {
    width: 130,
    height: 130,
  },
});
