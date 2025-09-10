import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { latihanData } from "@/data/ajakan";
import { QuizResultHelper } from "@/utils/userSession";

export default function IndonesianPracticeScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentId = parseInt(id as string);
  const currentPractice = latihanData.find(
    (practice) => practice.id === currentId
  );

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  if (!currentPractice) {
    router.replace("/language");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === latihanData.length;

  const backgroundColors = [
    Colors.LightBlue,
    Colors.Purple,
    Colors.Green,
    Colors.Pink,
    Colors.Orange,
    Colors.Yellow,
  ];
  const backgroundColor =
    backgroundColors[(currentId - 1) % backgroundColors.length];

  const previousPageColor =
    currentId > 1
      ? backgroundColors[(currentId - 2) % backgroundColors.length]
      : Colors.White;
  const nextPageColor =
    currentId < latihanData.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleAnswerSelect = (answer: string) => {
    if (!showResult) {
      setSelectedAnswer(answer);
    }
  };

  const handleNext = () => {
    if (showResult) {
      if (!isLast) {
        nextQuestionPlayer.play();
        router.push(`/(indonesia)/ajakan/latihan/${currentId + 1}` as any);
      } else {
        router.push("/finish" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!selectedAnswer) {
      return;
    }

    const isCorrect = selectedAnswer === currentPractice.answer;

    // Simpan hasil latihan menggunakan QuizResultHelper
    await QuizResultHelper.saveAndSyncQuizResult(
      "Indonesia",
      "Latihan",
      "Choice",
      currentId,
      isCorrect
    );

    if (isCorrect) {
      trueAnswerPlayer.play();
    } else {
      wrongAnswerPlayer.play();
    }

    setShowResult(true);
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(indonesia)/ajakan/latihan/${currentId - 1}` as any);
    }
  };

  const renderOption = (
    option: { id: string; text: string },
    index: number
  ) => {
    const isCorrect = option.id === currentPractice.answer;
    const isSelected = selectedAnswer === option.id;

    let borderColor = Colors.White;
    let backgroundColor = "rgba(255, 255, 255, 0.2)";

    if (!showResult) {
      if (isSelected) {
        backgroundColor = "rgba(255, 255, 255, 0.3)";
        borderColor = Colors.White;
      }
    } else {
      if (isCorrect) {
        backgroundColor = "rgba(76, 175, 80, 0.8)";
        borderColor = "#4CAF50";
      } else if (isSelected && !isCorrect) {
        backgroundColor = "rgba(244, 67, 54, 0.8)";
        borderColor = "#F44336";
      } else {
        backgroundColor = "rgba(255, 255, 255, 0.1)";
      }
    }

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.optionContainer,
          {
            borderColor,
            backgroundColor,
            borderWidth:
              showResult && (isCorrect || (isSelected && !isCorrect)) ? 3 : 2,
          },
        ]}
        onPress={() => handleAnswerSelect(option.id)}
        disabled={showResult}
      >
        <Text style={styles.optionText}>{option.text}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />

      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Latihan</Text>
        <Text style={styles.questionNumber}>
          Soal {currentId} dari {latihanData.length}
        </Text>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentPractice.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentPractice.options?.map((option, index) =>
          renderOption(option, index)
        )}
      </View>

      <View style={styles.buttonContainer}>
        {!isFirst && (
          <Button
            title="Sebelumnya"
            textColor={Colors.White}
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          />
        )}
        <Button
          title={showResult ? (isLast ? "Selesai" : "Selanjutnya") : "Submit"}
          textColor={Colors.White}
          style={[
            styles.button,
            {
              backgroundColor: nextPageColor,
              opacity: !showResult && !selectedAnswer ? 0.5 : 1,
            },
          ]}
          onPress={handleNext}
          disabled={!showResult && !selectedAnswer}
        />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    padding: Sizes.fixMedium,
  },
  headerContainer: {
    alignItems: "center",
    marginTop: Sizes.fixMedium,
  },
  headerTitle: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.medium,
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
  },
  questionNumber: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    opacity: 0.8,
  },
  questionContainer: {
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixLarge,
    marginVertical: Sizes.fixLarge,
    width: "100%",
  },
  questionText: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.small / 1.2,
    color: Colors.White,
    textAlign: "center",
    lineHeight: Sizes.small * 1.5,
  },
  optionsContainer: {
    width: "100%",
    gap: Sizes.fixSmall,
    flex: 1,
    justifyContent: "center",
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", // Center-align text
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixMedium,
    minHeight: 60,
  },
  optionText: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    textAlign: "center", // Center-align text
    lineHeight: Sizes.xSmall * 1.4,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: Sizes.fixSmall,
    marginBottom: Sizes.fixMedium,
  },
  button: {
    paddingVertical: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
    flex: 1,
    minWidth: 100,
  },
});
