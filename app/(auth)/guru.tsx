import { useState } from "react";
import { Text, StyleSheet, Alert, Keyboard } from "react-native";
import { useRouter } from "expo-router";
import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function GuruScreen() {
  const router = useRouter();
  const [username, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  async function handleLogin() {
    if (!username.trim()) {
      Alert.alert("Error", "Nama tidak boleh kosong");
      return;
    }
    if (!password.trim()) {
      Alert.alert("Error", "Password tidak boleh kosong");
      return;
    }
    setIsLoading(true);
    try {
      let response = await fetch(
        `https://belajar-bahasa-api.vercel.app/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }
      );
      if (response.ok) {
        Keyboard.dismiss(); // ensure no input remains focused before navigation
        router.replace("/(dashboard)/language");
      } else {
        Alert.alert("Username atau password salah");
      }
    } catch (error) {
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
        value={username}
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
