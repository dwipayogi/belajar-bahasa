import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

const IMAGES = {
  siswa: require("@/assets/images/person/siswa-1.svg"),
  guru: require("@/assets/images/person/guru-1.svg"),
} as const;

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Container style={styles.container}>
      <Text style={styles.title}>Pilih Menu</Text>
      <TouchableOpacity
        style={[styles.buttonBase, styles.buttonSiswa]}
        onPress={() => {
          router.push("/(auth)/siswa");
        }}
      >
        <View style={styles.wrapper}>
          <Text style={[styles.textBase, styles.subtitle]}>sebagai</Text>
          <Text style={[styles.textBase, styles.buttonTitle]}>Siswa</Text>
        </View>
        <Image
          source={IMAGES.siswa}
          style={styles.image}
          contentFit="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.buttonBase, styles.buttonGuru]}
        onPress={() => {
          router.push("/(auth)/guru");
        }}
      >
        <View style={styles.wrapper}>
          <Text style={[styles.textBase, styles.subtitle]}>sebagai</Text>
          <Text style={[styles.textBase, styles.buttonTitle]}>Guru</Text>
        </View>
        <Image source={IMAGES.guru} style={styles.image} contentFit="contain" />
      </TouchableOpacity>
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
    color: Colors.Black,
  },
  buttonBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    width: "100%",
    marginVertical: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
    paddingTop: Sizes.fixSmall,
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)", // cross-platform modern prop
    elevation: 3, // Android fallback
  },
  buttonSiswa: {
    backgroundColor: Colors.LightBlue,
  },
  buttonGuru: {
    backgroundColor: Colors.Purple,
    flexDirection: "row-reverse",
  },
  buttonTitle: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
  },
  wrapper: {
    paddingHorizontal: Sizes.fixMedium,
    paddingTop: Sizes.fixSmall,
  },
  textBase: {
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
  },
  subtitle: {
    fontSize: Sizes.xSmall,
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
  },
});
