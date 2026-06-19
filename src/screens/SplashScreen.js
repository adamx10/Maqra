import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";
import LottieView from "lottie-react-native";

const { width, height } = Dimensions.get("window");

// ─── Design tokens (inline to keep component self-contained) ─────────────────
const MAJORELLE_BLUE = "#1C5D99";
const CREAM = "#F5F1E8";
const GOLD = "#C9A84C";
const SLATE = "#2B2D42";

// ─── Zellige tile component ──────────────────────────────────────────────────
const ZelligeTile = ({ x, y, color, size, rotation }) => (
  <View
    style={[
      styles.zelligeTile,
      {
        left: x,
        top: y,
        width: size,
        height: size,
        backgroundColor: color,
        transform: [{ rotate: `${rotation}deg` }],
        opacity: 0.12,
      },
    ]}
  />
);

// Deterministic zellige mosaic pattern (no randomness = no re-renders)
const ZELLIGE_TILES = [
  { x: 10,       y: 40,        color: MAJORELLE_BLUE, size: 20, rotation: 45 },
  { x: 40,       y: 10,        color: GOLD,           size: 14, rotation: 30 },
  { x: 70,       y: 55,        color: MAJORELLE_BLUE, size: 18, rotation: 15 },
  { x: width - 40,  y: 30,    color: MAJORELLE_BLUE, size: 16, rotation: 45 },
  { x: width - 70,  y: 60,    color: GOLD,           size: 20, rotation: 20 },
  { x: width - 20,  y: 70,    color: MAJORELLE_BLUE, size: 12, rotation: 60 },
  { x: 20,       y: height - 80, color: GOLD,         size: 18, rotation: 45 },
  { x: 55,       y: height - 50, color: MAJORELLE_BLUE, size: 14, rotation: 30 },
  { x: width - 60,  y: height - 70, color: MAJORELLE_BLUE, size: 20, rotation: 15 },
  { x: width - 30,  y: height - 45, color: GOLD,     size: 16, rotation: 45 },
];

// ─── Main SplashScreen ────────────────────────────────────────────────────────
/**
 * SplashScreen
 *
 * Shows for ~2.5 s on launch, then calls props.onFinish() to
 * unmount itself and reveal the main app. No Expo Router —
 * navigation is handled by the parent coordinator in app/index.tsx.
 *
 * Props:
 *   onFinish  () => void   called after the exit animation completes
 */
const SplashScreen = ({ onFinish }) => {
  // ── Animated values ────────────────────────────────────────────
  const logoOpacity   = useRef(new Animated.Value(0)).current;
  const logoScale     = useRef(new Animated.Value(0.7)).current;
  const titleOpacity  = useRef(new Animated.Value(0)).current;
  const titleY        = useRef(new Animated.Value(20)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;
  const lottieRef     = useRef(null);

  useEffect(() => {
    // 1. Fade + scale in logo
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Title slides up after 400 ms
    const titleTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(titleY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }, 400);

    // 3. Tagline fades in after 800 ms
    const taglineTimer = setTimeout(() => {
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 800);

    // 4. Fade out the whole screen at 2400 ms, then call onFinish
    const exitTimer = setTimeout(() => {
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        if (onFinish) onFinish();
      });
    }, 2400);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(taglineTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <Animated.View style={[styles.root, { opacity: screenOpacity }]}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      {/* Zellige corner decorations */}
      {ZELLIGE_TILES.map((tile, i) => (
        <ZelligeTile key={i} {...tile} />
      ))}

      {/* Top decorative bar */}
      <View style={styles.topBar}>
        {Array.from({ length: 12 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.barDiamond,
              {
                backgroundColor:
                  i % 3 === 0 ? MAJORELLE_BLUE
                  : i % 3 === 1 ? GOLD
                  : "#4CAF90",
              },
            ]}
          />
        ))}
      </View>

      {/* Centre content */}
      <View style={styles.center}>
        {/* Lottie book-opening animation */}
        <Animated.View
          style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}
        >
          <View style={styles.animationContainer}>
            <LottieView
              ref={lottieRef}
              source={require("../../assets/animations/book-opening.json")}
              autoPlay
              loop={false}
              style={styles.lottie}
              resizeMode="contain"
            />
          </View>
        </Animated.View>

        {/* App name */}
        <Animated.Text
          style={[
            styles.title,
            { opacity: titleOpacity, transform: [{ translateY: titleY }] },
          ]}
        >
          Maqra
        </Animated.Text>
        <Animated.Text
          style={[
            styles.titleAr,
            { opacity: titleOpacity, transform: [{ translateY: titleY }] },
          ]}
        >
          مقرأ
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
          Morocco's Reading Companion
        </Animated.Text>

        {/* Decorative divider */}
        <Animated.View style={[styles.divider, { opacity: taglineOpacity }]}>
          <View style={styles.dividerLine} />
          <View style={styles.dividerDot} />
          <View style={styles.dividerLine} />
        </Animated.View>
      </View>

      {/* Bottom bar — mirrors the top */}
      <View style={styles.bottomBar}>
        {Array.from({ length: 12 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.barDiamond,
              {
                backgroundColor:
                  i % 3 === 0 ? "#4CAF90"
                  : i % 3 === 1 ? MAJORELLE_BLUE
                  : GOLD,
              },
            ]}
          />
        ))}
      </View>
    </Animated.View>
  );
};

export default SplashScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: CREAM,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },

  // ── Zellige tiles
  zelligeTile: {
    position: "absolute",
    borderRadius: 2,
  },

  // ── Decorative top/bottom bars
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 8,
    flexDirection: "row",
    overflow: "hidden",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 8,
    flexDirection: "row",
    overflow: "hidden",
  },
  barDiamond: {
    flex: 1,
    height: 16,
    marginTop: -4,
    transform: [{ rotate: "45deg" }],
    marginHorizontal: 1,
  },

  // ── Centre
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  animationContainer: {
    width: 180,
    height: 180,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: MAJORELLE_BLUE + "12",   // 7 % opacity tint
    borderRadius: 40,
    marginBottom: 8,
  },
  lottie: {
    width: 160,
    height: 160,
  },

  // ── Typography
  title: {
    fontSize: 42,
    fontWeight: "800",
    color: MAJORELLE_BLUE,
    letterSpacing: 2,
    marginTop: 8,
  },
  titleAr: {
    fontSize: 26,
    fontWeight: "700",
    color: SLATE,
    letterSpacing: 1,
    marginTop: 2,
    opacity: 0.75,
  },
  tagline: {
    fontSize: 13,
    color: SLATE,
    letterSpacing: 1.5,
    marginTop: 12,
    opacity: 0.55,
    textTransform: "uppercase",
  },

  // ── Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    width: 140,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: MAJORELLE_BLUE,
    opacity: 0.25,
  },
  dividerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
    marginHorizontal: 8,
  },
});
