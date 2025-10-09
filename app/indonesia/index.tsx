import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { CommonActions } from "@react-navigation/native";
import { Image } from "expo-image";
import { useEffect } from "react";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

export default function IndonesiaScreen() {
  const router = useRouter();

  useEffect(() => {
    const resetScores = async () => {
      await UserSessionManager.resetScore();
    };
    resetScores();
  }, []);

  return (
    <Container style={styles.container}>
      <ExitButton />

      <Text style={styles.title}>Halo, Apa Kabar?</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonAjakan]}
          onPress={() => {
            router.push("/indonesia/ajakan");
          }}
        >
          <Image
            source={require("@/assets/images/icon/book.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>
            Kalimat{"\n"}Ajakan
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonPerintah]}
          onPress={() => {
            router.push("/indonesia/perintah");
          }}
        >
          <Image
            source={require("@/assets/images/icon/video.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>
            Kalimat{"\n"}Perintah
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonTanya]}
          onPress={() => {
            router.push("/indonesia/tanya");
          }}
        >
          <Image
            source={require("@/assets/images/icon/quest.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>
            Kalimat{"\n"}Tanya
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonAktifPasif]}
          onPress={() => {
            router.push("/indonesia/aktif-pasif");
          }}
        >
          <Image
            source={require("@/assets/images/icon/quiz.svg")}
            style={styles.buttonImage}
          />
          <Text style={[styles.textBase, styles.buttonTitle]}>
            Kalimat{"\n"}Aktif dan Pasif
          </Text>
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
    width: 1000,
    height: 1400,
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
    fontSize: Sizes.xSmall / 1.5,
    textAlign: "center",
  },
  buttonAjakan: {
    backgroundColor: Colors.Purple,
  },
  buttonPerintah: {
    backgroundColor: Colors.Orange,
  },
  buttonTanya: {
    backgroundColor: Colors.Green,
  },
  buttonAktifPasif: {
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
