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
import { Colors } from "@/constants/Colors";
import { FontAwesome } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Answer {
  id: string;
  userId: string;
  session: number;
  language: string;
  questionTitle: string;
  questionType: string;
  questionMat: string;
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

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    loadingDetails: "Loading user details...",
    errorTitle: "Error",
    fetchError: "Failed to fetch user details",
    networkError: "Network error occurred",
    notFound: "User details not found",
    goBack: "Go Back",
    back: "← Back",
    refresh: "Refresh",
    loading: "Loading...",
    answerHistory: "Answer History",
    totalAnswers: "Total Answers",
    correct: "Correct",
    wrong: "Wrong",
    score: "Score",
    questionNum: "Question #:",
    material: "Material:",
    date: "Date:",
    statusCorrect: "✓ Correct",
    statusWrong: "✗ Wrong",
  },
  id: {
    loadingDetails: "Memuat detail pengguna...",
    errorTitle: "Kesalahan",
    fetchError: "Gagal mengambil detail pengguna",
    networkError: "Terjadi kesalahan jaringan",
    notFound: "Detail pengguna tidak ditemukan",
    goBack: "Kembali",
    back: "← Kembali",
    refresh: "Segarkan",
    loading: "Memuat...",
    answerHistory: "Riwayat Jawaban",
    totalAnswers: "Total Jawaban",
    correct: "Benar",
    wrong: "Salah",
    score: "Skor",
    questionNum: "Pertanyaan #:",
    material: "Materi:",
    date: "Tanggal:",
    statusCorrect: "✓ Benar",
    statusWrong: "✗ Salah",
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

const UserDetailPage = () => {
  const { id } = useLocalSearchParams();
  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<string>("");

  useEffect(() => {
    if (id) {
      fetchUserDetail();
    }
  }, [id]);

  const formatDate = (dateString: string, localeKey: string) => {
    const date = new Date(dateString);

    const days_en = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const months_en = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const days_id = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];
    const months_id = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];

    const days = localeKey === "id" ? days_id : days_en;
    const months = localeKey === "id" ? months_id : months_en;

    const dayName = days[date.getDay()];
    const day = date.getDate();
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    return `${dayName}, ${day} ${monthName} ${year} ${hours}:${minutes}`;
  };

  const fetchUserDetail = async () => {
    try {
      const savedLang = await AsyncStorage.getItem("language");
      setLanguage(savedLang || "");
      const localeKey = determineLocale(savedLang || "");
      const tLocal = (key: string) =>
        TRANSLATIONS[localeKey][key] || TRANSLATIONS.en[key] || key;

      const response = await fetch(
        `https://isolab-ft-uny.space/api/users/${id}/answers`
      );
      const result: ApiResponse = await response.json();

      if (result.success && result.data) {
        setUserDetail(result.data);
      } else {
        Alert.alert(tLocal("errorTitle"), result.error || tLocal("fetchError"));
      }
    } catch (error) {
      const localeKey = determineLocale(language);
      const tLocal = (key: string) =>
        TRANSLATIONS[localeKey][key] || TRANSLATIONS.en[key] || key;
      Alert.alert(tLocal("errorTitle"), tLocal("networkError"));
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
          <Text
            style={[
              styles.statusText,
              answer.answer ? styles.correctText : styles.wrongText,
            ]}
          >
            {answer.answer ? t("statusCorrect") : t("statusWrong")}
          </Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>{t("questionNum")}</Text>
          <Text style={styles.infoValue}>{answer.number}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>{t("material")}</Text>
          <Text style={styles.infoValue}>{answer.questionMat}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>{t("date")}</Text>
          <Text style={styles.infoValue}>
            {formatDate(answer.createdAt, determineLocale(language))}
          </Text>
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

  // translator for render
  const locale = determineLocale(language);
  const t = (key: string) =>
    TRANSLATIONS[locale][key] || TRANSLATIONS.en[key] || key;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.LightBlue} />
        <Text style={styles.loadingText}>{t("loadingDetails")}</Text>
      </View>
    );
  }

  if (!userDetail) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{t("notFound")}</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>{t("goBack")}</Text>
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
              <Text style={styles.backButtonText}>{t("back")}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={fetchUserDetail}
              disabled={loading}
            >
              <Text style={styles.refreshButtonText}>
                {loading ? t("loading") : t("refresh")}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.username}>{userDetail.username}</Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <FontAwesome
              name="list-alt"
              size={24}
              color="#3A86FF"
              style={styles.statIcon}
            />
            <Text style={styles.statNumber}>{userDetail.totalAnswers}</Text>
            <Text style={styles.statLabel}>{t("totalAnswers")}</Text>
          </View>
          <View style={styles.statCard}>
            <FontAwesome
              name="check-circle"
              size={24}
              color={Colors.Green}
              style={styles.statIcon}
            />
            <Text style={[styles.statNumber, styles.correctText]}>
              {stats.correct}
            </Text>
            <Text style={styles.statLabel}>{t("correct")}</Text>
          </View>
          <View style={styles.statCard}>
            <FontAwesome
              name="times-circle"
              size={24}
              color={Colors.Red}
              style={styles.statIcon}
            />
            <Text style={[styles.statNumber, styles.wrongText]}>
              {stats.wrong}
            </Text>
            <Text style={styles.statLabel}>{t("wrong")}</Text>
          </View>
          <View style={styles.statCard}>
            <FontAwesome
              name="star"
              size={24}
              color="#FFC300"
              style={styles.statIcon}
            />
            <Text style={styles.statNumber}>
              {stats.percentage.toFixed(1)}%
            </Text>
            <Text style={styles.statLabel}>{t("score")}</Text>
          </View>
        </View>

        <View style={styles.answersSection}>
          <Text style={styles.sectionTitle}>{t("answerHistory")}</Text>
          {userDetail.answers.map(renderAnswerCard)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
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
    backgroundColor: "#f0f4f8",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#999",
    marginBottom: 20,
    textAlign: "center",
  },
  header: {
    backgroundColor: Colors.LightBlue,
    padding: 20,
    paddingTop: 40,
    marginBottom: 20,
  },
  headerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  refreshButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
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
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.White,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
  },
  statCard: {
    backgroundColor: Colors.White,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    elevation: 3,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 3,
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
    paddingHorizontal: 5,
  },
  answerCard: {
    backgroundColor: Colors.White,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    marginHorizontal: 5,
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
    marginRight: 10,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  correctBadge: {
    backgroundColor: "#E8F5E9",
  },
  wrongBadge: {
    backgroundColor: "#FFEBEE",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "bold",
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
