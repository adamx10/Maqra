import { Ionicons } from "@expo/vector-icons";
import { BookAnimation } from "../components/BookAnimation";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BookCard } from "../components/BookCard";
import { Input } from "../components/Input";
import { Book } from "../data/mockBooks";
import { COLORS } from "../ui/colors";
import { SPACING } from "../ui/spacing";
import { TYPOGRAPHY } from "../ui/typography";

interface LibraryScreenProps {
  books: Book[];
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  selectedFilter: "All" | "Reading" | "Completed" | "To Read";
  onSelectFilter: (filter: "All" | "Reading" | "Completed" | "To Read") => void;
  onSelectBook: (book: Book) => void;
  onAddBookPress?: () => void;
}

// Zellige Pattern Accent
const ZelligePattern = () => {
  return (
    <View style={styles.zelligeContainer}>
      {Array.from({ length: 15 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.zelligeDiamond,
            {
              backgroundColor:
                i % 3 === 0
                  ? COLORS.majorelleBlue
                  : i % 3 === 1
                  ? COLORS.terracotta
                  : COLORS.mintGreen,
            },
          ]}
        />
      ))}
    </View>
  );
};

export const LibraryScreen = ({
  books,
  searchQuery,
  onChangeSearch,
  selectedFilter,
  onSelectFilter,
  onSelectBook,
  onAddBookPress,
}: LibraryScreenProps) => {
  const filterChips: ("All" | "Reading" | "Completed" | "To Read")[] = [
    "All",
    "Reading",
    "Completed",
    "To Read",
  ];

  return (
    <View style={styles.container}>
      <ZelligePattern />

      {/* Book opening animation */}
      <BookAnimation />

      {/* Header section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Maqra • مقرأ</Text>
          <Text style={styles.headerSubtitle}>Morocco's Reading Companion</Text>
        </View>
        <View style={styles.profileIndicator}>
          <Text style={styles.profileIndicatorText}>🇲🇦</Text>
        </View>
      </View>

      {/* Input composition */}
      <Input
        placeholder="ابحث عن كتاب أو كاتب..."
        value={searchQuery}
        onChangeText={onChangeSearch}
        icon={<Ionicons name="search-outline" size={20} color={COLORS.gray} />}
        style={styles.search}
      />

      {/* Filter Chips Scroll */}
      <View style={styles.chipsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsScroll}>
          {filterChips.map((chip) => {
            const isActive = selectedFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.activeChip]}
                onPress={() => onSelectFilter(chip)}
                activeOpacity={0.8}
              >
                <Text style={[styles.chipText, isActive && styles.activeChipText]}>
                  {chip === "All" && "الكل • All"}
                  {chip === "Reading" && "يقرأ حالياً • Reading"}
                  {chip === "Completed" && "المكتملة • Done"}
                  {chip === "To Read" && "المخططة • To Read"}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Books scroll list composition */}
      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        {books.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={64} color={COLORS.gray} />
            <Text style={styles.emptyStateText}>لا توجد كتب مطابقة</Text>
            <Text style={styles.emptyStateSubtext}>اضغط على الزر أدناه لإضافة كتاب جديد</Text>
          </View>
        ) : (
          books.map((book) => (
            <BookCard key={book.id} book={book} onPress={() => onSelectBook(book)} />
          ))
        )}
      </ScrollView>

      {/* Floating Add Book Button */}
      <TouchableOpacity style={styles.fab} onPress={onAddBookPress} activeOpacity={0.8}>
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.sm,
  },
  zelligeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    height: 6,
    overflow: "hidden",
    marginHorizontal: -SPACING.xl,
    marginBottom: SPACING.lg,
  },
  zelligeDiamond: {
    width: 30,
    height: 30,
    transform: [{ rotate: "45deg" }],
    marginHorizontal: 4,
    marginTop: -15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSizes.huge,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.gray,
    marginTop: 2,
  },
  profileIndicator: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileIndicatorText: {
    fontSize: 20,
  },
  search: {
    marginBottom: SPACING.xl,
  },
  chipsContainer: {
    marginBottom: SPACING.lg,
    marginHorizontal: -SPACING.xl,
  },
  chipsScroll: {
    paddingHorizontal: SPACING.xl,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  activeChip: {
    backgroundColor: COLORS.majorelleBlue,
    borderColor: COLORS.majorelleBlue,
  },
  chipText: {
    fontSize: TYPOGRAPHY.fontSizes.xs,
    color: COLORS.slate,
    fontWeight: TYPOGRAPHY.fontWeights.semibold,
  },
  activeChipText: {
    color: COLORS.white,
  },
  listContainer: {
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: TYPOGRAPHY.fontSizes.lg,
    fontWeight: TYPOGRAPHY.fontWeights.bold,
    color: COLORS.slate,
    marginTop: SPACING.lg,
  },
  emptyStateSubtext: {
    fontSize: TYPOGRAPHY.fontSizes.sm,
    color: COLORS.gray,
    marginTop: SPACING.xs,
  },
  fab: {
    position: "absolute",
    right: SPACING.xl,
    bottom: 90,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.terracotta,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.terracotta,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
});
