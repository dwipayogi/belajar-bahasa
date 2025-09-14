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
import { useLocalSearchParams, router } from "expo-router";
import { Colors } from "../../../constants/Colors";

interface Answer {
  id: string;
  userId: string;
  session: number;
  language: string;
  questionTitle: string;
  questionType: string;
  number: number;
  answer: boolean;
  createdAt: string;
}

interface UserDetail {
  userId: string;
  username: string;
  totalAnswers: number;
  answers: Answer[];
}

interface ApiResponse {
  success: boolean;
  data?: UserDetail;
  error?: string;
}

const UserDetailPage = () => {
  const { id } = useLocalSearchParams();
  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchUserDetail();
    }
  }, [id]);

  const fetchUserDetail = async () => {
    try {
      const response = await fetch(
        `https://isolab-ft-uny.space/api/users/${id}/answers`
      );
      const result: ApiResponse = await response.json();

      if (result.success && result.data) {
        setUserDetail(result.data);
      } else {
        Alert.alert("Error", result.error || "Failed to fetch user details");
      }
    } catch (error) {
      Alert.alert("Error", "Network error occurred");
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderAnswerCard = (answer: Answer, index: number) => (
    <View key={answer.id} style={styles.answerCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>
          {answer.questionTitle} - {answer.questionType}
        </Text>
        <View
          style={[
            styles.statusBadge,
            answer.answer ? styles.correctBadge : styles.wrongBadge,
          ]}
        >
          <Text style={styles.statusText}>
            {answer.answer ? "Correct" : "Wrong"}
          </Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Question #:</Text>
          <Text style={styles.infoValue}>{answer.number}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Language:</Text>
          <Text style={styles.infoValue}>{answer.language}</Text>
        </View>
      </View>
    </View>
  );

  const getStatistics = () => {
    if (!userDetail) return { correct: 0, wrong: 0, percentage: 0 };

    const correct = userDetail.answers.filter((a) => a.answer).length;
    const wrong = userDetail.answers.filter((a) => !a.answer).length;
    const percentage =
      userDetail.totalAnswers > 0
        ? (correct / userDetail.totalAnswers) * 100
        : 0;

    return { correct, wrong, percentage };
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.LightBlue} />
        <Text style={styles.loadingText}>Loading user details...</Text>
      </View>
    );
  }

  if (!userDetail) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>User details not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const stats = getStatistics();

  return (
    <SafeAreaView style={styles.container}>
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchUserDetail}
            disabled={loading}
          >
            <Text style={styles.refreshButtonText}>
              {loading ? "Loading..." : "Refresh"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.username}>{userDetail.username}</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{userDetail.totalAnswers}</Text>
          <Text style={styles.statLabel}>Total Answers</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, styles.correctText]}>
            {stats.correct}
          </Text>
          <Text style={styles.statLabel}>Correct</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, styles.wrongText]}>
            {stats.wrong}
          </Text>
          <Text style={styles.statLabel}>Wrong</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.percentage.toFixed(1)}%</Text>
          <Text style={styles.statLabel}>Score</Text>
        </View>
      </View>

      <View style={styles.answersSection}>
        <Text style={styles.sectionTitle}>Answer History</Text>
        {userDetail.answers.map(renderAnswerCard)}
      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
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
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#999",
    marginBottom: 20,
    textAlign: "center",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  backButton: {
    backgroundColor: Colors.LightBlue,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  refreshButton: {
    backgroundColor: Colors.LightBlue,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  backButtonText: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: "500",
  },
  refreshButtonText: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: "500",
  },
  userInfo: {
    alignItems: "center",
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.Black,
    marginBottom: 5,
  },
  statsContainer: {
    flexDirection: "row",
    padding: 20,
    justifyContent: "space-between",
  },
  statCard: {
    backgroundColor: Colors.White,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  correctText: {
    color: Colors.Green,
  },
  wrongText: {
    color: Colors.Red,
  },
  answersSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  answerCard: {
    backgroundColor: Colors.White,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  correctBadge: {
    backgroundColor: "#E8F5E8",
  },
  wrongBadge: {
    backgroundColor: "#FFEBEE",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardContent: {
    padding: 15,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    color: "#333",
  },
});

export default UserDetailPage;
