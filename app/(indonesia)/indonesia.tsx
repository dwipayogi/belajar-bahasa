import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function IndonesiaScreen() {
  const router = useRouter();

  useEffect(() => {
    const resetScores = async () => {
      await AsyncStorage.setItem("benar", "0");
      await AsyncStorage.setItem("salah", "0");
    };

    resetScores();
  }, []);

  return (
    <Container style={styles.container}>
      <ExitButton />

      <Text style={styles.title}>Halo, Apa Kabar?</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonMateri]}
          onPress={() => {
            router.push("/(indonesia)/tujuan");
          }}
        >
          <Image
            source={require("@/assets/images/icon/book.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Materi</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonVideo]}
          onPress={() => {
            router.push("/(indonesia)/video/1");
          }}
        >
          <Image
            source={require("@/assets/images/icon/video.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Video</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonLatihan]}
          onPress={() => {
            router.push("/(indonesia)/latihan/1");
          }}
        >
          <Image
            source={require("@/assets/images/icon/quest.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Latihan</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonQuiz]}
          onPress={() => {
            router.push("/(indonesia)/quiz");
          }}
        >
          <Image
            source={require("@/assets/images/icon/quiz.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Quiz</Text>
        </TouchableOpacity>
      </View>

      <Image
        source={require("@/assets/images/person/guru-2.svg")}
        style={styles.image}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontSize: Sizes.small,
    marginBottom: Sizes.fixMedium,
    fontFamily: "Sniglet-ExtraBold",
  },
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "space-around",
    gap: Sizes.fixSmall,
    position: "absolute",
    right: 40,
    bottom: 40,
  },
  image: {
    width: 600,
    height: 1000,
    resizeMode: "contain",
    position: "absolute",
    top: 200,
    left: -240,
    zIndex: -1,
  },
  textBase: {
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
  },
  buttonTitle: {
    fontSize: Sizes.xSmall,
  },
  buttonMateri: {
    backgroundColor: Colors.Purple,
  },
  buttonVideo: {
    backgroundColor: Colors.Orange,
  },
  buttonLatihan: {
    backgroundColor: Colors.Green,
  },
  buttonQuiz: {
    backgroundColor: Colors.Pink,
  },
  button: {
    padding: Sizes.fixMedium,
    flexDirection: "column",
    alignItems: "center",
    borderRadius: Sizes.fixLarge,
  },
  buttonImage: {
    width: Sizes.medium * 1.7,
    height: Sizes.medium * 1.7,
    resizeMode: "contain",
  },
});
