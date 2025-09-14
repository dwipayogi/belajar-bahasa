import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

interface TujuanProps {
  title?: string;
  buttonTitle?: string;
  navigationPath?: string;
  buttonColor?: string;
}

export default function Tujuan({
  title = "Tujuan: Mengenal dan membuat kalimat sederhana.",
  buttonTitle = "Mulai Belajar",
  navigationPath = "/(indonesia)/video/1",
  buttonColor = Colors.Green,
}: TujuanProps) {
  const router = useRouter();

  return (
    <Container style={styles.container}>
      <ExitButton />
      <Text style={styles.title}> "{title}" </Text>
      <Button
        title={buttonTitle}
        textColor={Colors.White}
        onPress={() => {
          router.push(navigationPath as any);
        }}
        style={[styles.button, { backgroundColor: buttonColor }]}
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
    width: "100%",
  },
  button: {
    marginTop: Sizes.fixLarge,
    width: "100%",
  },
});
