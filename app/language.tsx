import { useState, useEffect } from "react";
import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

export default function LanguageScreen() {
  const [name, setName] = useState("");
  const router = useRouter();

  async function handleLanguageSelect(language: "indonesia" | "english") {
    // Update current language di session
    await UserSessionManager.updateCurrentLanguage(language);
    router.replace(`/${language}`);
  }

  useEffect(() => {
    const fetchData = async () => {
      const session = await UserSessionManager.getUserSession();
      if (session) {
        setName(session.username);
      }
    };
    fetchData();
  }, []);
  return (
    <Container style={styles.container}>
      <Text style={styles.title}>
        Mau belajar bahasa apa, <Text style={styles.nameText}>{name}</Text>?
      </Text>
      <Button
        title="Indonesia"
        style={[styles.buttonBase, styles.buttonSiswa]}
        textColor={Colors.White}
        onPress={() => {
          handleLanguageSelect("indonesia");
        }}
      />
      <Button
        title="Inggris"
        style={[styles.buttonBase, styles.buttonGuru]}
        textColor={Colors.White}
        onPress={() => {
          handleLanguageSelect("english");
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
