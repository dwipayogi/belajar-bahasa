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

  async function handleLogin() {
    if (!name.trim()) {
      Alert.alert("Error", "Nama tidak boleh kosong");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Password tidak boleh kosong");
      return;
    }

    // Simple password validation (bisa diperbaiki dengan authentication yang lebih secure)
    if (password !== "guru123") {
      Alert.alert("Error", "Password salah!");
      return;
    }

    try {
      // Jalankan migrasi data lama jika ada
      await UserSessionManager.migrateOldData();

      // Inisialisasi session dengan role guru
      await UserSessionManager.initializeSession(name, "guru");

      // Navigate ke language selection atau dashboard guru
      router.push("/language");
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Gagal login. Silakan coba lagi.");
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
        title="Login"
        style={styles.button}
        onPress={() => {
          // Handle login logic here
          // router.push("/(tabs)/dashboard");
        }}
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
