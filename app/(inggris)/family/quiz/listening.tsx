import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Vibration,
} from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useAudioPlayer } from "expo-audio";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { family, familyQuiz } from "@/data/family";

export default function FamilyListeningQuiz() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Filter only listening type questions
  const listeningQuestions = familyQuiz.filter((q) => q.type === "listening");
  const currentQuestion = listeningQuestions[currentQuestionIndex];
  const player = useAudioPlayer(currentQuestion?.audio);

  // Get quiz options for current question
  const getQuizOptions = (question: any) => {
    if (!question?.audio) return { options: [], correctAnswer: null };

    // Find the correct answer based on audio
    const correctFamily = family.find((f) => f.audio === question.audio);
    if (!correctFamily) return { options: [], correctAnswer: null };

    // Get 3 random wrong answers
    const wrongAnswers = family
      .filter((f) => f.id !== correctFamily.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    // Combine correct answer with wrong answers and shuffle
    const allOptions = [correctFamily, ...wrongAnswers].sort(
      () => Math.random() - 0.5
    );

    return { options: allOptions, correctAnswer: correctFamily };
  };

  // Generate options when question changes
  const currentQuizData = React.useMemo(() => {
    return getQuizOptions(currentQuestion);
  }, [currentQuestionIndex]);

  const quizOptions = currentQuizData.options;
  const correctAnswer = currentQuizData.correctAnswer;

  const handleAnswerSelect = (selectedFamily: any) => {
    if (!showResult) {
      setSelectedAnswer(selectedFamily.id.toString());
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswer) {
      Alert.alert("Warning", "Please select an answer first!");
      return;
    }

    setHasAnswered(true);

    if (selectedAnswer === correctAnswer?.id.toString()) {
      setScore(score + 1);
      Vibration.vibrate(100);
    } else {
      Vibration.vibrate([100, 100, 100]);
    }

    setShowResult(true);
  };

  const handleNext = async () => {
    if (showResult) {
      if (currentQuestionIndex < listeningQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setHasAnswered(false);
      } else {
        // This is the last question, save final scores and navigate to finish
        try {
          // Get scores from previous quiz (drag quiz)
          const previousCorrect = await AsyncStorage.getItem("benar");
          const previousIncorrect = await AsyncStorage.getItem("salah");

          // Calculate total scores from all quizzes
          const totalCorrect =
            score + (previousCorrect ? parseInt(previousCorrect) : 0);
          const totalIncorrect =
            listeningQuestions.length -
            score +
            (previousIncorrect ? parseInt(previousIncorrect) : 0);

          // Save final total scores
          await AsyncStorage.setItem("benar", totalCorrect.toString());
          await AsyncStorage.setItem("salah", totalIncorrect.toString());
          await AsyncStorage.setItem("language", "english");
        } catch (error) {
          console.error("Error saving final family quiz scores:", error);
        }

        router.push("/finish" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const playAudio = () => {
    if (player) {
      player.seekTo(0);
      player.play();
    }
  };

  if (!currentQuestion) {
    return (
      <Container style={styles.container}>
        <Text style={styles.title}>No listening questions available</Text>
        <Button
          title="Back to Family"
          onPress={() => router.push("/(inggris)/family" as any)}
        />
      </Container>
    );
  }

  return (
    <Container style={styles.container}>
      <ExitButton />

      <View style={styles.header}>
        <Text style={styles.title}>Listen and Choose</Text>
        <Text style={styles.progress}>
          {currentQuestionIndex + 1} / {listeningQuestions.length}
        </Text>
      </View>

      <View style={styles.audioSection}>
        <Text style={styles.instruction}>
          Listen to the audio and select the correct image
        </Text>

        <TouchableOpacity style={styles.playButton} onPress={playAudio}>
          <AntDesign name="sound" size={40} color={Colors.White} />
          <Text style={styles.playText}>Play Audio</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.optionsContainer}>
        {quizOptions.map((option, index) => {
          const isSelected = selectedAnswer === option.id.toString();
          const isCorrect = option.id === correctAnswer?.id;
          const isWrong = showResult && isSelected && !isCorrect;
          const showCorrect = showResult && isCorrect;

          return (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionCard,
                isSelected && styles.selectedOption,
                showCorrect && styles.correctOption,
                isWrong && styles.wrongOption,
                showResult &&
                  !isCorrect &&
                  !isSelected &&
                  styles.disabledOption,
              ]}
              onPress={() => handleAnswerSelect(option)}
              disabled={showResult}
            >
              <Image source={option.image} style={styles.optionImage} />

              {showResult && isCorrect && (
                <View style={styles.resultIcon}>
                  <AntDesign
                    name="checkcircle"
                    size={24}
                    color={Colors.White}
                  />
                </View>
              )}
              {isWrong && (
                <View style={styles.resultIcon}>
                  <AntDesign
                    name="closecircle"
                    size={24}
                    color={Colors.White}
                  />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: showResult ? Colors.Green : Colors.Purple,
              opacity: !showResult && !selectedAnswer ? 0.5 : 1,
            },
          ]}
          onPress={handleNext}
          disabled={!showResult && !selectedAnswer}
        >
          <Text style={styles.buttonText}>
            {showResult
              ? currentQuestionIndex < listeningQuestions.length - 1
                ? "Next"
                : "Finish"
              : "Submit"}
          </Text>
        </TouchableOpacity>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.LightBlue,
    padding: Sizes.fixMedium,
    justifyContent: "space-around",
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: Sizes.fixLarge,
  },
  title: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    textAlign: "center",
  },
  progress: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    marginTop: Sizes.fixSmall,
  },
  audioSection: {
    alignItems: "center",
    marginBottom: Sizes.fixLarge,
  },
  instruction: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
  },
  playButton: {
    backgroundColor: Colors.Purple,
    paddingVertical: Sizes.fixMedium,
    paddingHorizontal: Sizes.fixLarge,
    borderRadius: Sizes.fixLarge,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: Sizes.fixSmall,
  },
  playText: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
  },
  optionsContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: Sizes.fixMedium,
    width: "100%",
  },
  optionCard: {
    width: "47%",
    backgroundColor: Colors.White,
    borderRadius: Sizes.fixMedium,
    padding: Sizes.fixLarge,
    alignItems: "center",
    borderWidth: 5,
    borderColor: Colors.White,
    aspectRatio: 1,
    justifyContent: "center",
  },
  selectedOption: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderColor: Colors.Yellow,
  },
  correctOption: {
    backgroundColor: "rgba(76, 175, 80, 0.8)",
    borderColor: "#4CAF50",
  },
  wrongOption: {
    backgroundColor: "rgba(244, 67, 54, 0.8)",
    borderColor: "#F44336",
  },
  disabledOption: {
    opacity: 0.5,
  },
  optionImage: {
    width: "80%",
    height: "80%",
    resizeMode: "contain",
  },
  resultIcon: {
    position: "absolute",
    top: 5,
    right: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    marginTop: Sizes.fixMedium,
  },
  button: {
    paddingVertical: Sizes.fixMedium,
    paddingHorizontal: Sizes.fixLarge,
    borderRadius: Sizes.fixLarge,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    fontSize: Sizes.xSmall,
  },
});
