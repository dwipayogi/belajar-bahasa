import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { quizData } from "@/data/indo";

export default function QuizScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentId = parseInt(id as string);
  const currentQuiz = quizData.find((quiz) => quiz.id === currentId);

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  if (!currentQuiz) {
    router.replace("/(indonesia)/quiz/1" as any);
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === quizData.length;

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
    currentId < quizData.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleAnswerSelect = (optionId: string) => {
    if (!showResult) {
      setSelectedAnswer(optionId);
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswer) {
      Alert.alert("Peringatan", "Silakan pilih jawaban terlebih dahulu!");
      return;
    }

    setShowResult(true);

    if (selectedAnswer === currentQuiz.answer) {
      trueAnswerPlayer.play();
    } else {
      wrongAnswerPlayer.play();
    }
  };

  const handleNext = async () => {
    if (showResult) {
      // Save answer result when moving to next question
      const isCorrect = selectedAnswer === currentQuiz.answer;
      await saveQuizAnswer(currentId, isCorrect);

      if (!isLast) {
        nextQuestionPlayer.play();
        router.push(`/(indonesia)/quiz/${currentId + 1}` as any);
      } else {
        // Calculate and save final scores
        await calculateAndSaveFinalScores();
        router.push("/finish" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const saveQuizAnswer = async (questionId: number, isCorrect: boolean) => {
    try {
      const existingAnswers = await AsyncStorage.getItem(
        "indonesiaQuizAnswers"
      );
      const allAnswers = existingAnswers ? JSON.parse(existingAnswers) : [];

      // Remove existing answer for this question if any
      const filteredAnswers = allAnswers.filter(
        (answer: any) => answer.questionId !== questionId
      );

      // Add new answer
      filteredAnswers.push({
        questionId,
        isCorrect,
        timestamp: new Date().toISOString(),
      });

      await AsyncStorage.setItem(
        "indonesiaQuizAnswers",
        JSON.stringify(filteredAnswers)
      );
    } catch (error) {
      console.error("Error saving quiz answer:", error);
    }
  };

  const calculateAndSaveFinalScores = async () => {
    try {
      const answersData = await AsyncStorage.getItem("indonesiaQuizAnswers");
      const answers = answersData ? JSON.parse(answersData) : [];

      const correctCount = answers.filter(
        (answer: any) => answer.isCorrect
      ).length;
      const incorrectCount = answers.length - correctCount;

      await AsyncStorage.setItem("benar", correctCount.toString());
      await AsyncStorage.setItem("salah", incorrectCount.toString());
      await AsyncStorage.setItem("language", "indonesia");
    } catch (error) {
      console.error("Error calculating final scores:", error);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(indonesia)/quiz/${currentId - 1}` as any);
    }
  };

  const getOptionStyle = (optionId: string) => {
    if (!showResult) {
      return selectedAnswer === optionId
        ? [styles.answerButton, styles.selectedAnswer]
        : styles.answerButton;
    }

    if (optionId === currentQuiz.answer) {
      return [styles.answerButton, styles.correctAnswer];
    } else if (optionId === selectedAnswer && optionId !== currentQuiz.answer) {
      return [styles.answerButton, styles.wrongAnswer];
    }
    return [styles.answerButton, styles.disabledAnswer];
  };

  const getOptionTextStyle = (optionId: string) => {
    if (showResult && optionId === currentQuiz.answer) {
      return [styles.answerButtonText, styles.correctAnswerText];
    } else if (
      showResult &&
      optionId === selectedAnswer &&
      optionId !== currentQuiz.answer
    ) {
      return [styles.answerButtonText, styles.wrongAnswerText];
    }
    return styles.answerButtonText;
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <Text style={styles.title}>Quiz {currentId}</Text>

      <View style={styles.contentContainer}>
        <Text style={styles.question}>{currentQuiz.question}</Text>
        <View style={styles.optionsContainer}>
          {currentQuiz.options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={getOptionStyle(option.id)}
              onPress={() => handleAnswerSelect(option.id)}
              disabled={showResult}
            >
              <Text style={getOptionTextStyle(option.id)}>{option.text}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        {!isFirst && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          >
            <Text style={styles.buttonText}>Previous</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: nextPageColor }]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {showResult ? (isLast ? "Selesai" : "Next") : "Submit"}
          </Text>
        </TouchableOpacity>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    padding: Sizes.fixMedium,
  },
  title: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    color: Colors.White,
    marginBottom: Sizes.fixMedium,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  question: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    textAlign: "center",
    marginBottom: Sizes.fixLarge,
    paddingHorizontal: Sizes.fixMedium,
  },
  optionsContainer: {
    width: "100%",
    alignItems: "center",
    gap: Sizes.fixMedium,
  },
  answerButton: {
    borderColor: Colors.White,
    borderWidth: 5,
    paddingVertical: Sizes.fixMedium,
    paddingHorizontal: Sizes.fixLarge,
    borderRadius: Sizes.fixLarge,
    width: "100%",
  },
  selectedAnswer: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  correctAnswer: {
    backgroundColor: "rgba(76, 175, 80, 0.8)",
    borderColor: "#4CAF50",
  },
  wrongAnswer: {
    backgroundColor: "rgba(244, 67, 54, 0.8)",
    borderColor: "#F44336",
  },
  disabledAnswer: {
    opacity: 0.5,
  },
  answerButtonText: {
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    fontSize: Sizes.xSmall,
    textAlign: "center",
  },
  correctAnswerText: {
    color: Colors.White,
    fontFamily: "Sniglet-ExtraBold",
  },
  wrongAnswerText: {
    color: Colors.White,
    fontFamily: "Sniglet-ExtraBold",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: Sizes.fixSmall,
  },
  button: {
    paddingVertical: Sizes.fixSmall,
    borderRadius: Sizes.fixLarge,
    flex: 1,
    minWidth: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    fontSize: Sizes.xSmall,
  },
});
