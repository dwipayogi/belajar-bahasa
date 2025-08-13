import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function MateriScreen() {
  const router = useRouter();
  return (
    <Container style={styles.container}>
      <ExitButton />
      <Text style={styles.text}>Contoh “Ibu memasak.”</Text>
      <Button
        style={styles.button}
        title="contoh lain"
        textColor={Colors.White}
        onPress={() => router.push("/contoh")}
      />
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
    justifyContent: "space-around",
    alignItems: "center",
  },
  text: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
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
  button: {
    backgroundColor: Colors.Green,
    marginVertical: Sizes.fixSmall,
    width: "100%",
  },
});
