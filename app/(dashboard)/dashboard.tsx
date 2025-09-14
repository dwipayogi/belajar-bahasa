import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/Colors";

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

  const renderTableHeader = () => (
    <View style={styles.tableRow}>
      <Text style={[styles.tableCell, styles.headerCell]}>No.</Text>
      <Text style={[styles.tableCell, styles.headerCell]}>Username</Text>
      <Text style={[styles.tableCell, styles.headerCell]}>Correct</Text>
      <Text style={[styles.tableCell, styles.headerCell]}>Wrong</Text>
      <Text style={[styles.tableCell, styles.headerCell]}>Total</Text>
      <Text style={[styles.tableCell, styles.headerCell]}>Score</Text>
    </View>
  );

  const renderTableRow = (user: User, index: number) => {
    const totalAnswers = user.totalTrue + user.totalFalse;
    const scorePercentage =
      totalAnswers > 0
        ? ((user.totalTrue / totalAnswers) * 100).toFixed(1)
        : "0.0";

    return (
      <TouchableOpacity
        key={user.id}
        style={styles.tableRow}
        onPress={() => router.push(`/detail/${user.id}` as any)}
      >
        <Text style={styles.tableCell}>{index + 1}</Text>
        <Text style={styles.tableCell}>{user.username}</Text>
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
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Dashboard</Text>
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
              <Text style={styles.noDataText}>No users found</Text>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.Black,
  },
  refreshButton: {
    backgroundColor: Colors.LightBlue,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    minWidth: 80,
  },
  refreshButtonText: {
    color: Colors.White,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  table: {
    backgroundColor: Colors.White,
    borderRadius: 8,
    elevation: 2,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  tableCell: {
    flex: 1,
    minWidth: 100,
    paddingHorizontal: 8,
    fontSize: 14,
    color: "#333",
    textAlign: "center",
  },
  headerCell: {
    fontWeight: "bold",
    backgroundColor: "#f0f0f0",
    color: Colors.LightBlue,
  },
  noDataContainer: {
    padding: 40,
    alignItems: "center",
  },
  noDataText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  statsContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: Colors.White,
    borderRadius: 8,
    elevation: 2,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    borderRadius: 6,
    minWidth: 60,
  },
  exitButtonText: {
    color: Colors.White,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  correctText: {
    color: Colors.Green,
    fontWeight: "bold",
  },
  wrongText: {
    color: Colors.Red,
    fontWeight: "bold",
  },
});

export default Dashboard;
