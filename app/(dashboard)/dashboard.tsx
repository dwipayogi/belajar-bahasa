import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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

const Dashboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<string>("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const language = await AsyncStorage.getItem("language");
      setLanguage(language || "");
      const response = await fetch(
        `https://isolab-ft-uny.space/api/users/language/${language}`
      );
      const result: ApiResponse = await response.json();

      if (result.success && result.data) {
        setUsers(result.data);
      } else {
        Alert.alert("Error", result.error || "Failed to fetch users");
      }
    } catch (error) {
      Alert.alert("Error", "Network error occurred");
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // helper: get initials for avatar
  const getInitials = (name: string) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  // helper: medal for top 3
  const getMedal = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `${index + 1}`;
  };

  const renderTableHeader = () => (
    <View style={styles.tableRowHeader}>
      <Text style={[styles.tableCellHeader, { flex: 0.8 }]}>#</Text>
      <Text style={[styles.tableCellHeader, { flex: 2 }]}>User</Text>
      <Text style={[styles.tableCellHeader]}>Correct</Text>
      <Text style={[styles.tableCellHeader]}>Wrong</Text>
      <Text style={[styles.tableCellHeader]}>Total</Text>
      <Text style={[styles.tableCellHeader]}>Score</Text>
    </View>
  );

  const renderTableRow = (user: User, index: number) => {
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
      >
        <View style={[styles.rankCell]}>
          <Text style={styles.medalText}>{getMedal(index)}</Text>
        </View>

        <View style={styles.userCell}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(user.username)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.usernameText}>{user.username}</Text>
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
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.LightBlue} />
        <Text style={styles.loadingText}>Memuat dashboard...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* decorative header */}
      <View style={styles.headerBackground}>
        <View style={styles.decorationCircleBig} />
        <View style={styles.decorationCircleSmall} />
      </View>

      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.languageText}>
            {language ? `Language • ${language}` : "Select a language"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={fetchUsers}
          disabled={loading}
        >
          <Text style={styles.refreshButtonText}>
            {loading ? "Loading..." : "Refresh"}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          {renderTableHeader()}
          {users.length > 0 ? (
            users.map(renderTableRow)
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataEmoji}>📭</Text>
              <Text style={styles.noDataText}>No users found</Text>
              <Text style={styles.noDataSub}>
                Try refreshing or pick another language.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <Text style={styles.statsText}>Total Users: {users.length}</Text>
          <TouchableOpacity
            style={styles.exitButton}
            onPress={() => router.push("/")}
          >
            <Text style={styles.exitButtonText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    padding: 20,
  },
  headerBackground: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 140,
    backgroundColor: Colors.LightBlue,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    zIndex: -1,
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
    marginBottom: 10,
    paddingTop: 10,
  },
  title: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
  },
  languageText: {
    fontSize: Sizes.xSmall / 2,
    fontFamily: "Sniglet-Regular",
    color: "rgba(255,255,255,0.9)",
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
});

export default Dashboard;
