import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

interface User {
  id: string;
  username: string;
  totalTrue: number;
  totalFalse: number;
  createdAt: string;
  lastActivity: string;
}

interface ApiResponse {
  success: boolean;
  data?: User[];
  error?: string;
}

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    title: "Dashboard",
    languagePrefix: "Language • ",
    selectLanguage: "Select a language",
    refresh: "Refresh",
    loading: "Loading...",
    loadingDashboard: "Loading dashboard...",
    noUsers: "No users found",
    noUsersSub: "Try refreshing or pick another language.",
    totalUsers: "Total Users",
    exit: "Exit",
    errorTitle: "Error",
    fetchError: "Failed to fetch users",
    networkError: "Network error occurred",
    headerRank: "Number",
    headerUser: "User",
    headerCorrect: "Correct",
    headerWrong: "Wrong",
    headerTotal: "Total",
    headerScore: "Score",
  },
  id: {
    title: "Dasbor",
    languagePrefix: "Bahasa • ",
    selectLanguage: "Pilih bahasa",
    refresh: "Segarkan",
    loading: "Memuat...",
    loadingDashboard: "Memuat dashboard...",
    noUsers: "Tidak ada pengguna",
    noUsersSub: "Coba segarkan atau pilih bahasa lain.",
    totalUsers: "Total Pengguna",
    exit: "Keluar",
    errorTitle: "Kesalahan",
    fetchError: "Gagal mengambil pengguna",
    networkError: "Terjadi kesalahan jaringan",
    // changed header keys
    headerRank: "Nomor",
    headerUser: "Pengguna",
    headerCorrect: "Benar",
    headerWrong: "Salah",
    headerTotal: "Total",
    headerScore: "Skor",
  },
};

const determineLocale = (lang?: string) => {
  if (!lang) return "en";
  const l = lang.toLowerCase();
  if (
    l.includes("ind") ||
    l.includes("id") ||
    l.includes("indo") ||
    l.includes("bahasa")
  )
    return "id";
  if (l.includes("eng") || l.includes("en") || l.includes("english"))
    return "en";
  return "en";
};

const Dashboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [language, setLanguage] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  // Memoize locale to prevent recalculation on every render
  const locale = useMemo(() => determineLocale(language), [language]);

  // Memoize translator function
  const t = useCallback(
    (key: string) => TRANSLATIONS[locale][key] || TRANSLATIONS.en[key] || key,
    [locale]
  );

  // Fetch users data with improved error handling
  const fetchUsers = useCallback(
    async (showLoadingState = true) => {
      if (showLoadingState) setLoading(true);
      setError(null);

      try {
        // Load saved language
        const savedLang = await AsyncStorage.getItem("language");
        setLanguage(savedLang || "");

        // Fetch users data
        const response = await fetch(
          `https://isolab-ft-uny.space/api/users/language/${savedLang}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result: ApiResponse = await response.json();

        if (result.success && result.data) {
          setUsers(result.data);
        } else {
          setError(result.error || t("fetchError"));
          Alert.alert(t("errorTitle"), result.error || t("fetchError"));
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        setError(t("networkError"));
        Alert.alert(t("errorTitle"), t("networkError"));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [t]
  );

  // Pull-to-refresh handler
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchUsers(false);
  }, [fetchUsers]);

  // Initial data load
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Helper: get initials for avatar (memoized)
  const getInitials = useCallback((name: string) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }, []);

  // Helper: medal for top 3
  const getMedal = useCallback((index: number) => {
    return `${index + 1}`;
  }, []);

  // Render table header
  const renderTableHeader = useCallback(
    () => (
      <View style={styles.tableRowHeader}>
        <Text style={[styles.tableCellHeader, { flex: 0.8 }]}>
          {t("headerRank")}
        </Text>
        <Text style={[styles.tableCellHeader, { flex: 2 }]}>
          {t("headerUser")}
        </Text>
        <Text style={[styles.tableCellHeader]}>{t("headerCorrect")}</Text>
        <Text style={[styles.tableCellHeader]}>{t("headerWrong")}</Text>
        <Text style={[styles.tableCellHeader]}>{t("headerTotal")}</Text>
        <Text style={[styles.tableCellHeader]}>{t("headerScore")}</Text>
      </View>
    ),
    [t]
  );

  // Render user row
  const renderTableRow = useCallback(
    (user: User, index: number) => {
      const totalAnswers = user.totalTrue + user.totalFalse;
      const scorePercentage =
        totalAnswers > 0
          ? ((user.totalTrue / totalAnswers) * 100).toFixed(1)
          : "0.0";

      const rowBg = index % 2 === 0 ? styles.rowEven : styles.rowOdd;

      return (
        <TouchableOpacity
          key={user.id}
          style={[styles.tableRow, rowBg]}
          onPress={() => router.push(`/detail/${user.id}` as any)}
          activeOpacity={0.7}
        >
          <View style={[styles.rankCell]}>
            <Text style={styles.medalText}>{getMedal(index)}</Text>
          </View>

          <View style={styles.userCell}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {getInitials(user.username)}
              </Text>
            </View>
            <View style={styles.userInfo}>
              <Text
                style={styles.usernameText}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {user.username}
              </Text>
            </View>
          </View>

          <Text style={[styles.tableCell, styles.correctText]}>
            {user.totalTrue}
          </Text>
          <Text style={[styles.tableCell, styles.wrongText]}>
            {user.totalFalse}
          </Text>
          <Text style={styles.tableCell}>{totalAnswers}</Text>
          <Text style={styles.tableCell}>{scorePercentage}%</Text>
        </TouchableOpacity>
      );
    },
    [getMedal, getInitials]
  );

  const insets = useSafeAreaInsets();

  // Render loading state
  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.LightBlue} />
        <Text style={styles.loadingText}>{t("loadingDashboard")}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 20), paddingBottom: Math.max(insets.bottom, 20), paddingLeft: Math.max(insets.left, 20), paddingRight: Math.max(insets.right, 20) }]}>
      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.title}>{t("title")}</Text>
          <Text style={styles.languageText}>
            {language
              ? `${t("languagePrefix")}${language}`
              : t("selectLanguage")}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={() => fetchUsers()}
          disabled={loading || refreshing}
          activeOpacity={0.7}
        >
          <Text style={styles.refreshButtonText}>
            {loading || refreshing ? t("loading") : t("refresh")}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.LightBlue]}
            tintColor={Colors.LightBlue}
          />
        }
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.table}>
            {renderTableHeader()}
            {users.length > 0 ? (
              users.map(renderTableRow)
            ) : error ? (
              <View style={styles.noDataContainer}>
                <Text style={styles.noDataEmoji}>⚠️</Text>
                <Text style={styles.noDataText}>{error}</Text>
                <Text style={styles.noDataSub}>{t("noUsersSub")}</Text>
              </View>
            ) : (
              <View style={styles.noDataContainer}>
                <Text style={styles.noDataEmoji}>📭</Text>
                <Text style={styles.noDataText}>{t("noUsers")}</Text>
                <Text style={styles.noDataSub}>{t("noUsersSub")}</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </ScrollView>

      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <Text style={styles.statsText}>{`${t("totalUsers")}: ${
            users.length
          }`}</Text>
          <TouchableOpacity
            style={styles.exitButton}
            onPress={() => router.push("/")}
            activeOpacity={0.7}
          >
            <Text style={styles.exitButtonText}>{t("exit")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  decorationCircleBig: {
    position: "absolute",
    right: -40,
    top: -20,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.08)",
    transform: [{ rotate: "20deg" }],
  },
  decorationCircleSmall: {
    position: "absolute",
    left: -30,
    top: 20,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.Black,
  },
  languageText: {
    fontSize: Sizes.xSmall / 2,
    fontFamily: "Sniglet-Regular",
    color: Colors.Black,
    marginTop: 4,
  },
  refreshButton: {
    backgroundColor: Colors.White,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 90,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  refreshButtonText: {
    color: Colors.LightBlue,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fb",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  table: {
    marginTop: 10,
    backgroundColor: "transparent",
    borderRadius: 12,
    paddingVertical: 6,
    minWidth: Math.max(width - 40, 700),
  },
  tableRowHeader: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  tableCellHeader: {
    flex: 1,
    textAlign: "center",
    color: Colors.LightBlue,
    fontWeight: "800",
    fontSize: 13,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: "center",
    borderBottomWidth: 0,
    marginHorizontal: 6,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  rowEven: {
    backgroundColor: Colors.White,
  },
  rowOdd: {
    backgroundColor: "#fbfdff",
  },
  rankCell: {
    flex: 0.8,
    alignItems: "center",
  },
  medalText: {
    fontSize: 16,
  },
  userCell: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.LightBlue,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarText: {
    color: Colors.White,
    fontWeight: "700",
  },
  userInfo: {
    flexDirection: "column",
  },
  usernameText: {
    fontSize: Sizes.xSmall / 2,
    fontWeight: "700",
    color: "#222",
  },
  tableCell: {
    flex: 1,
    minWidth: 90,
    paddingHorizontal: 6,
    fontSize: Sizes.xSmall / 2,
    color: "#333",
    textAlign: "center",
  },
  noDataContainer: {
    padding: 40,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    margin: 12,
  },
  noDataEmoji: {
    fontSize: 48,
    marginBottom: 6,
  },
  noDataText: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    fontWeight: "700",
  },
  noDataSub: {
    marginTop: 6,
    color: "#7a8596",
    fontSize: 12,
    textAlign: "center",
  },
  statsContainer: {
    marginTop: 18,
    padding: 15,
    backgroundColor: Colors.White,
    borderRadius: 12,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statsText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },
  exitButton: {
    backgroundColor: Colors.Red,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 60,
  },
  exitButtonText: {
    color: Colors.White,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  correctText: {
    color: Colors.Green,
    fontWeight: "700",
  },
  wrongText: {
    color: Colors.Red,
    fontWeight: "700",
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default Dashboard;
