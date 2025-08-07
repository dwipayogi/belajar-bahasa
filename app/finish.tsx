import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function FinishScreen() {
  const router = useRouter();

  return (
    <Container style={styles.container}>
      <Text style={styles.title}>Selamat!</Text>
      <Text style={styles.subtitle}>
        Kamu telah menyelesaikan semua pelajaran.
      </Text>
      <Button
        title="Kembali ke Beranda"
        onPress={() => {
          router.push("/home");
        }}
        style={styles.button}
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
    fontSize: Sizes.fixLarge,
    fontWeight: "bold",
    marginBottom: Sizes.fixSmall,
  },
  subtitle: {
    fontSize: Sizes.fixMedium,
    textAlign: "center",
    marginBottom: Sizes.fixSmall,
  },
  button: {
    width: "100%",
    paddingVertical: Sizes.fixXSmall,
    backgroundColor: Colors.Black,
  },
});
