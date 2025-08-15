import { useState, useEffect } from "react";
import { Text, View, StyleSheet, Vibration } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function FinishScreen() {
  const router = useRouter();
  const [benar, setBenar] = useState(0);
  const [salah, setSalah] = useState(0);
  const [language, setLanguage] = useState<"english" | "indonesia" | null>(
    null
  );

  const audioSource = require("@/assets/audios/finish-quiz.mp3");
  const player = useAudioPlayer(audioSource);

  const handleBackToHome = () => {
    // Tambahkan console.log untuk debugging
    console.log("Current language:", language);

    if (language === "english") {
      router.push("/english");
    } else {
      router.push("/indonesia");
    }
  };

  const getScore = () => {
    const total = benar + salah;
    const percentage = total > 0 ? (benar / total) * 100 : 0;
    return Math.round(percentage);
  };

  useEffect(() => {
    const fetchData = async () => {
      const benarScore = await AsyncStorage.getItem("benar");
      const salahScore = await AsyncStorage.getItem("salah");
      const languageValue = await AsyncStorage.getItem("language");
      if (benarScore) setBenar(parseInt(benarScore));
      if (salahScore) setSalah(parseInt(salahScore));
      setLanguage(languageValue as "english" | "indonesia");
    };
    Vibration.vibrate(100);
    player.play();
    fetchData();
  }, []);

  return (
    <Container style={styles.container}>
      <View>
        <Text style={styles.title}>Selamat!</Text>
        <Text style={styles.subtitle}>Kamu telah menyelesaikan kuis</Text>
      </View>

      <View style={styles.scoreContainer}>
        <Text style={styles.scoreTextSubtitle}>Skor Anda:</Text>
        <Text style={styles.scoreTextTitle}>{getScore()}</Text>
      </View>

      <View style={styles.pointContainer}>
        <Text style={styles.pointText}>
          Benar: {benar} | Salah: {salah}
        </Text>
      </View>
      <Button
        title="Kembali ke Beranda"
        textColor={Colors.White}
        onPress={handleBackToHome}
        style={styles.button}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    backgroundColor: Colors.LightBlue,
    alignItems: "center",
  },
  title: {
    fontSize: Sizes.small,
    color: Colors.White,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixSmall,
  },
  subtitle: {
    fontSize: Sizes.xSmall,
    color: Colors.White,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  scoreContainer: {
    borderWidth: 6,
    borderColor: "#ffae00ff",
    borderRadius: Sizes.fixSmall,
    paddingVertical: Sizes.fixSmall,
    paddingHorizontal: Sizes.small,
  },
  scoreTextSubtitle: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
    color: Colors.White,
  },
  scoreTextTitle: {
    fontSize: Sizes.medium,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    color: "#ffae00ff",
  },
  pointContainer: {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    borderRadius: Sizes.fixMedium,
    paddingVertical: Sizes.fixMedium,
    paddingHorizontal: Sizes.fixLarge,
    marginVertical: Sizes.fixMedium,
  },
  pointText: {
    color: Colors.White,
    fontSize: Sizes.xSmall / 1.1,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
  },
  button: {
    width: "100%",
    backgroundColor: "#ffae00ff",
    paddingVertical: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
  },
});
