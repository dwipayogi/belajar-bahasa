import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function ContohScreen() {
  const router = useRouter();
  return (
    <Container style={styles.container}>
      <View style={{ alignItems: "center", marginBottom: Sizes.fixLarge }}>
        <Image
          style={styles.image}
          source={require("@/assets/images/person/guru-2.svg")}
        />
        <Text style={styles.text}>Aku bermain bola</Text>
      </View>
      <View style={{ alignItems: "center", marginBottom: Sizes.fixLarge }}>
        <Image
          style={styles.image}
          source={require("@/assets/images/person/guru-2.svg")}
        />
        <Text style={styles.text}>Ayah membaca koran</Text>
      </View>
      <View style={{ alignItems: "center", marginBottom: Sizes.fixLarge }}>
        <Image
          style={styles.image}
          source={require("@/assets/images/person/guru-2.svg")}
        />
        <Text style={styles.text}>Ibu mencuci piring</Text>
      </View>
      <Button
        style={styles.button}
        title="Selesai"
        onPress={() => router.push("/(indonesia)/latihan")}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
  text: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
  },
  button: {
    backgroundColor: Colors.Green,
    marginVertical: Sizes.fixSmall,
    width: "100%",
  },
});
