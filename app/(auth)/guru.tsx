import { useState } from "react";
import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function GuruScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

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
    fontWeight: "bold",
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