import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";
import { Badge } from "./Badge";
import { ProgressRing } from "./ProgressRing";
import { Book } from "../data/mockBooks";

interface BookCardProps {
  book: Book;
  onPress?: () => void;
}

export const BookCard = ({ book, onPress }: BookCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      {/* Cover representation */}
      {book.coverImage ? (
        <Image source={{ uri: book.coverImage }} style={styles.coverImage} />
      ) : (
        <View style={[styles.cover, { backgroundColor: book.coverColor }]}>
          <Text style={styles.coverText}>
            {book.title.charAt(0).toUpperCase()}
          </Text>
          <View style={styles.spine} />
        </View>
      )}

      {/* Book details */}
      <View style={styles.info}>
        <View style={styles.badgeContainer}>
          <Badge text={book.language} type="language" />
          <Badge text={book.status} type={book.status} />
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>

        {book.status !== "To Read" && (
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${book.progress * 100}%`,
                    backgroundColor:
                      book.status === "Completed" ? COLORS.mintGreen : COLORS.majorelleBlue,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressLabel}>
              {book.currentPage}/{book.totalPages} p.
            </Text>
          </View>
        )}
      </View>

      {/* Progress ring indicator */}
      <View style={styles.ringWrapper}>
        <ProgressRing progress={book.progress} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cover: {
    width: 60,
    height: 85,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  spine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: COLORS.transparentBlack,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  coverImage: { width: 60, height: 85, borderRadius: 8 },
  coverText: {
    fontSize: 24,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.white,
  },
  info: {
    flex: 1,
    marginLeft: SPACING.lg,
  },
  badgeContainer: {
    flexDirection: "row",
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  author: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    color: COLORS.gray,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressBarBg: {
    width: 80,
    height: 6,
    backgroundColor: COLORS.lightGray,
    borderRadius: 3,
    marginRight: SPACING.sm,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  progressLabel: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.slate,
  },
  ringWrapper: {
    marginLeft: SPACING.sm,
  },
});
