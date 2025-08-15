import { useState } from "react";
import { Alert, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function SiswaScreen() {
  const router = useRouter();
  const [name, setName] = useState("");

  async function handleLogin() {
    if (!name.trim()) {
      Alert.alert("Nama tidak boleh kosong");
      return;
    }
    await AsyncStorage.setItem("name", name);
    router.push("/language");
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
        title="Login"
        style={styles.button}
        textColor={Colors.White}
        onPress={handleLogin}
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
