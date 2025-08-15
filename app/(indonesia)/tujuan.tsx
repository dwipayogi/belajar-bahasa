import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function TujuanScreen() {
  const router = useRouter();

  return (
    <Container style={styles.container}>
      <ExitButton />
      <Text style={styles.title}>
        “Tujuan: Mengenal dan membuat kalimat sederhana.”
      </Text>
      <Button
        title="Mulai Belajar"
        textColor={Colors.White}
        onPress={() => {
          router.push("/(indonesia)/video/1" as any);
        }}
        style={styles.button}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    padding: Sizes.fixLarge,
  },
  title: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
  },
  button: {
    marginTop: Sizes.fixLarge,
    backgroundColor: Colors.Green,
    width: "100%",
  },
});
