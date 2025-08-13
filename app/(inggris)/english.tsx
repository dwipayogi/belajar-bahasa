import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function EnglishScreen() {
  const router = useRouter();
  const audioSource = require("@/assets/audios/Hello.m4a");
  const player = useAudioPlayer(audioSource);

  useEffect(() => {
    // Reset scores when entering English screen
    const resetScores = async () => {
      await AsyncStorage.setItem("benar", "0");
      await AsyncStorage.setItem("salah", "0");
    };
    player.play();
    resetScores();
  }, []);

  return (
    <Container style={styles.container}>
      <ExitButton />

      <Text style={styles.title}>Hello, How Are You?</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonNumber]}
          onPress={() => {
            router.push("/(inggris)/numbers");
          }}
        >
          <Image
            source={require("@/assets/images/icon/numbers.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Numbers</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonColor]}
          onPress={() => {
            router.push("/(inggris)/colors");
          }}
        >
          <Image
            source={require("@/assets/images/icon/colors.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Colors</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonFamily]}
          onPress={() => {
            router.push("/(inggris)/family/1");
          }}
        >
          <Image
            source={require("@/assets/images/icon/family.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>Family</Text>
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
    fontSize: Sizes.xSmall,
    fontWeight: "bold",
    marginBottom: Sizes.fixMedium,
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
  buttonNumber: {
    backgroundColor: Colors.Orange,
  },
  buttonColor: {
    backgroundColor: Colors.Purple,
  },
  buttonFamily: {
    backgroundColor: Colors.Green,
  },
  button: {
    padding: Sizes.fixMedium,
    flexDirection: "column",
    alignItems: "center",
    borderRadius: Sizes.fixLarge,
  },
  buttonImage: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
});
