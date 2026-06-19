import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// --- PRESENTATIONAL SCREEN IMPORTS ---
import { LibraryScreen } from "../src/screens/LibraryScreen";
import { BookDetailScreen } from "../src/screens/BookDetailScreen";
import { ProfileScreen } from "../src/screens/ProfileScreen";
import SplashScreen from "../src/screens/SplashScreen";

// --- CORE UTILS & DATA IMPORTS ---
import { COLORS } from "../src/ui/colors";
import { MOCK_BOOKS, Book } from "../src/data/mockBooks";
import { StatsScreen } from "@/src/screens/StatsScreen";

export default function App() {
  // Splash screen — shown once on launch
  const [showSplash, setShowSplash] = useState(true);

  // Navigation tabs state managed at the root coordinator level
  const [activeTab, setActiveTab] = useState<"library" | "stats" | "profile">("library");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"All" | "Reading" | "Completed" | "To Read">("All");

  // Filtering calculation logic kept at entry level
  const filteredBooks = MOCK_BOOKS.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "All" || book.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

        {/* Intro splash — rendered on top until dismissed */}
        {showSplash && (
          <SplashScreen onFinish={() => setShowSplash(false)} />
        )}

        {/* Presentational Screen Composition router */}
        {selectedBook ? (
          <BookDetailScreen
            book={selectedBook}
            onBack={() => setSelectedBook(null)}
          />
        ) : activeTab === "library" ? (
          <LibraryScreen
            books={filteredBooks}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            onSelectBook={setSelectedBook}
            onAddBookPress={() => alert("Add Book UI Triggered")}
          />
        ) : activeTab === "stats" ? (
          <StatsScreen />
        ) : (
          <ProfileScreen />
        )}

        {/* Tab Routing Bottom Navigation */}
        {!selectedBook && (
          <View style={styles.tabBar}>
            <TouchableOpacity
              style={[styles.tabItem, activeTab === "library" && styles.activeTabItem]}
              onPress={() => setActiveTab("library")}
              activeOpacity={0.8}
            >
              <Ionicons
                name={activeTab === "library" ? "book" : "book-outline"}
                size={22}
                color={activeTab === "library" ? COLORS.majorelleBlue : COLORS.gray}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: activeTab === "library" ? COLORS.majorelleBlue : COLORS.gray },
                ]}
              >
                المكتبة • Library
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabItem, activeTab === "stats" && styles.activeTabItem]}
              onPress={() => setActiveTab("stats")}
              activeOpacity={0.8}
            >
              <Ionicons
                name={activeTab === "stats" ? "stats-chart" : "stats-chart-outline"}
                size={22}
                color={activeTab === "stats" ? COLORS.majorelleBlue : COLORS.gray}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: activeTab === "stats" ? COLORS.majorelleBlue : COLORS.gray },
                ]}
              >
                الإحصائيات • Stats
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabItem, activeTab === "profile" && styles.activeTabItem]}
              onPress={() => setActiveTab("profile")}
              activeOpacity={0.8}
            >
              <Ionicons
                name={activeTab === "profile" ? "person" : "person-outline"}
                size={22}
                color={activeTab === "profile" ? COLORS.majorelleBlue : COLORS.gray}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: activeTab === "profile" ? COLORS.majorelleBlue : COLORS.gray },
                ]}
              >
                الملف • Profile
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  tabBar: {
    flexDirection: "row",
    height: 72,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    paddingBottom: 12,
    paddingTop: 8,
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  activeTabItem: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 4,
  },
});
