import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function QuizScreen() {
  const router = useRouter();

  const handleStartQuiz = () => {
    router.push("/(indonesia)/quiz/1" as any);
  };

  return (
    <Container style={styles.container}>
      <ExitButton />
      <View></View>
      <View>
        <Text style={styles.title}>Quiz</Text>
        <Text style={styles.description}>
          Kerjakan kuis berikut untuk melihat kemampuanmu!
        </Text>
      </View>

      <Button
        title="Mulai Kuis"
        textColor={Colors.White}
        onPress={handleStartQuiz}
        style={styles.startButton}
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
  title: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    marginBottom: Sizes.fixSmall,
    textAlign: "center",
  },
  description: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  startButton: {
    backgroundColor: Colors.Purple,
    paddingVertical: Sizes.fixSmall,
    width: "100%",
  },
});
