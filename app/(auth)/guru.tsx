import { useState } from "react";
import { Text, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

export default function GuruScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {
    if (!name.trim()) {
      Alert.alert("Error", "Nama tidak boleh kosong");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Password tidak boleh kosong");
      return;
    }

    setIsLoading(true);

    try {
      // Inisialisasi session dengan role guru
      await UserSessionManager.initializeSession(name, "guru");

      // Coba login ke server dengan password
      const connected = await UserSessionManager.loginToServer(name, password);

      if (connected) {
        Alert.alert(
          "Berhasil!",
          "Login guru berhasil dan terhubung ke server. Data akan disinkronisasi otomatis.",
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
      Alert.alert("Error", "Gagal login. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInputComponent
        placeholder="Nama"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInputComponent
        placeholder="Kata Sandi"
        value={password}
        onChangeText={setPassword}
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
    fontSize: Sizes.small,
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
