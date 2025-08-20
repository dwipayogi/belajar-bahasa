import { useState } from "react";
import { Alert, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

export default function SiswaScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {
    if (!name.trim()) {
      Alert.alert("Nama tidak boleh kosong");
      return;
    }

    setIsLoading(true);

    try {
      // Inisialisasi session baru dengan role siswa
      await UserSessionManager.initializeSession(name, "siswa");

      // Coba login ke server (opsional)
      const connected = await UserSessionManager.loginToServer(name);

      if (connected) {
        Alert.alert(
          "Berhasil!",
          "Login berhasil dan terhubung ke server. Data akan disinkronisasi otomatis.",
          [{ text: "OK", onPress: () => router.push("/language") }]
        );

        // Sinkronisasi data yang pending
        await UserSessionManager.syncPendingResults();
      } else {
        Alert.alert(
          "Login Offline",
          "Login berhasil dalam mode offline. Data akan disinkronisasi saat server tersedia.",
          [{ text: "OK", onPress: () => router.push("/language") }]
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Terjadi kesalahan saat login. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container style={styles.container}>
      <Text style={styles.title}>Siapa namamu?</Text>
      <TextInputComponent
        placeholder="Masukkan Namamu"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <Button
        title={isLoading ? "Loading..." : "Login"}
        style={styles.button}
        textColor={Colors.White}
        onPress={handleLogin}
        disabled={isLoading}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    marginBottom: Sizes.fixMedium,
  },
  input: {
    width: "100%",
    marginBottom: Sizes.fixMedium,
    borderColor: Colors.Orange,
    color: Colors.Orange,
  },
  button: {
    width: "100%",
    backgroundColor: Colors.LightBlue,
  },
});
