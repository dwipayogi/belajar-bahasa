import { View, Text, StyleSheet } from "react-native";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function FinishScreen() {
  return (
    <Container>
      <View style={styles.container}>
        <Text style={styles.title}>Selamat!</Text>
        <Text style={styles.subtitle}>Kamu telah menyelesaikan semua pelajaran.</Text>
        <Button
        title="Kembali ke Beranda"
          onPress={() => {
            // Navigate to home or any other screen
          }}
          style={styles.button}
        />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Sizes.fixSmall,
    backgroundColor: Colors.White,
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
  },
});