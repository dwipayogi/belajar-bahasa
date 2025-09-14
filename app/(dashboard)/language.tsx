import { useState} from "react";
import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function LanguageScreen() {
  const [name, setName] = useState("");
  const router = useRouter();

  async function handleLanguageSelect(language: "Indonesia" | "English") {
    await AsyncStorage.setItem("language", language);
    router.push(`/(dashboard)/dashboard`);
  }

  return (
    <Container style={styles.container}>
      <Text style={styles.title}>
        Pilih bahasa
      </Text>
      <Button
        title="Indonesia"
        style={[styles.buttonBase, styles.buttonSiswa]}
        textColor={Colors.White}
        onPress={() => {
          handleLanguageSelect("Indonesia");
        }}
      />
      <Button
        title="Inggris"
        style={[styles.buttonBase, styles.buttonGuru]}
        textColor={Colors.White}
        onPress={() => {
          handleLanguageSelect("English");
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
    fontSize: Sizes.xSmall,
    textAlign: "center",
    fontFamily: "Sniglet-ExtraBold",
  },
  nameText: {
    color: "orange",
  },
  buttonBase: {
    alignItems: "center",
    width: "100%",
  },
  buttonSiswa: {
    backgroundColor: Colors.LightBlue,
  },
  buttonGuru: {
    backgroundColor: Colors.Purple,
    marginTop: Sizes.fixMedium,
  },
});
