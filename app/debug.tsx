import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager, QuizResultHelper } from "@/utils/userSession";

export default function DebugScreen() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [quizResults, setQuizResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadDebugData();
  }, []);

  const loadDebugData = async () => {
    try {
      const userSession = await UserSessionManager.getUserSession();
      const results = await UserSessionManager.getQuizResults();

      setSession(userSession);
      setQuizResults(results);
    } catch (error) {
      console.error("Error loading debug data:", error);
    }
  };

  const handleTestLogin = async () => {
    setIsLoading(true);
    try {
      const success = await UserSessionManager.loginToServer(
        "testuser",
        "testpass"
      );
      Alert.alert(
        "Test Login",
        success ? "Login berhasil!" : "Login gagal - server tidak tersedia"
      );

      if (success) {
        await loadDebugData();
      }
    } catch (error) {
      Alert.alert("Error", "Terjadi kesalahan saat test login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncData = async () => {
    setIsLoading(true);
    try {
      await UserSessionManager.syncPendingResults();
      Alert.alert("Sinkronisasi", "Data berhasil disinkronisasi ke server");
    } catch (error) {
      Alert.alert("Error", "Gagal sinkronisasi data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestQuizResult = async () => {
    try {
      await QuizResultHelper.saveAndSyncQuizResult(
        "English",
        "Color",
        "Choice",
        1,
        true
      );

      Alert.alert("Test Quiz", "Data quiz test berhasil disimpan dan dikirim");
      await loadDebugData();
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan data quiz test");
    }
  };

  const handleClearData = async () => {
    Alert.alert("Konfirmasi", "Hapus semua data?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          await UserSessionManager.clearAllData();
          await loadDebugData();
          Alert.alert("Berhasil", "Semua data telah dihapus");
        },
      },
    ]);
  };

  return (
    <Container style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Debug & Test Panel</Text>

        {/* Session Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>User Session:</Text>
          <Text style={styles.debugText}>
            {session ? JSON.stringify(session, null, 2) : "No session data"}
          </Text>
        </View>

        {/* Quiz Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Quiz Results ({quizResults.length}):
          </Text>
          <Text style={styles.debugText}>
            {quizResults.length > 0
              ? JSON.stringify(quizResults.slice(-3), null, 2)
              : "No quiz results"}
          </Text>
        </View>

        {/* Test Buttons */}
        <View style={styles.buttonSection}>
          <Button
            title={isLoading ? "Loading..." : "Test Login to Server"}
            style={styles.button}
            textColor={Colors.White}
            onPress={handleTestLogin}
            disabled={isLoading}
          />

          <Button
            title="Sync Data to Server"
            style={styles.button}
            textColor={Colors.White}
            onPress={handleSyncData}
            disabled={isLoading}
          />

          <Button
            title="Test Quiz Result"
            style={styles.button}
            textColor={Colors.White}
            onPress={handleTestQuizResult}
            disabled={isLoading}
          />

          <Button
            title="Refresh Data"
            style={[styles.button, { backgroundColor: Colors.Blue }]}
            textColor={Colors.White}
            onPress={loadDebugData}
          />

          <Button
            title="Clear All Data"
            style={[styles.button, { backgroundColor: Colors.Red }]}
            textColor={Colors.White}
            onPress={handleClearData}
          />

          <Button
            title="Back to Home"
            style={[styles.button, { backgroundColor: Colors.Black }]}
            textColor={Colors.White}
            onPress={() => router.back()}
          />
        </View>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  scrollView: {
    flex: 1,
  },
  title: {
    fontSize: Sizes.large,
    fontWeight: "bold",
    color: Colors.Blue,
    textAlign: "center",
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: Colors.White,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.Black,
  },
  sectionTitle: {
    fontSize: Sizes.medium,
    fontWeight: "bold",
    color: Colors.Black,
    marginBottom: 10,
  },
  debugText: {
    fontSize: Sizes.small,
    color: Colors.Black,
    fontFamily: "monospace",
  },
  buttonSection: {
    marginTop: 20,
  },
  button: {
    marginBottom: 10,
    backgroundColor: Colors.Blue,
  },
});
