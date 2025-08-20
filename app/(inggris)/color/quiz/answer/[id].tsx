import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import TextInputComponent from "@/components/ui/textInput";
import { colorsQuiz, AnswerQuestion } from "@/data/color";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";

export default function QuizPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const currentId = parseInt(id as string);
  const quiz = colorsQuiz[1];
  const questions = quiz.questions as AnswerQuestion[];

  const currentQuestion = questions.find((q) => q.id === currentId);

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  if (!currentQuestion) {
    return (
      <Container style={styles.container}>
        <Text style={styles.title}>Question not found</Text>
      </Container>
    );
  }

  const [userAnswer, setUserAnswer] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswerChange = (text: string) => {
    setUserAnswer(text.toLowerCase());
  };

  const isQuestionAnswered = () => {
    return userAnswer.trim() !== "";
  };

  const handleSubmit = async () => {
    if (!isSubmitted) {
      const correct = userAnswer === currentQuestion.answer.toLowerCase();
      setIsCorrect(correct);
      setIsSubmitted(true);

      // Simpan hasil quiz menggunakan UserSessionManager
      await UserSessionManager.saveQuizResult({
        questionId: currentQuestion.id,
        questionType: "color",
        language: "English",
        isCorrect: correct,
        timestamp: new Date().toISOString(),
        userAnswer,
        correctAnswer: currentQuestion.answer.toLowerCase(),
      });

      if (correct) {
        trueAnswerPlayer.play();
      } else {
        wrongAnswerPlayer.play();
      }

      return;
    }

    const nextQuestionId = currentId + 1;
    const hasNextQuestion = questions.find((q) => q.id === nextQuestionId);

    if (hasNextQuestion) {
      nextQuestionPlayer.play();
      router.push(`/(inggris)/color/quiz/answer/${nextQuestionId}`);
    } else {
      try {
        // Update question type untuk menandai color quiz selesai
        await UserSessionManager.updateQuestionType("color");
      } catch (error) {
        console.error("Error updating question type:", error);
      }

      router.push("/(inggris)/color/quiz/drag");
    }
  };

  useEffect(() => {
    nextQuestionPlayer.play();
  }, []);

  return (
    <Container style={styles.container}>
      <ExitButton />
      <View>
        <Text style={styles.title}>Quiz</Text>
        <Text style={styles.subtitle}>Tulis nama warna benda</Text>
      </View>

      <Image source={currentQuestion.image} style={styles.image} />
      <TextInputComponent
        style={[
          styles.textInput,
          isSubmitted && {
            borderColor: isCorrect ? Colors.Green : Colors.Red,
            borderWidth: 3,
          },
        ]}
        placeholder="Type your answer"
        value={userAnswer}
        onChangeText={handleAnswerChange}
        autoCapitalize="none"
        editable={!isSubmitted}
      />

      {isSubmitted && !isCorrect && (
        <View style={styles.correctAnswerContainer}>
          <Text style={styles.correctAnswerLabel}>Correct answer:</Text>
          <Text style={styles.correctAnswerText}>
            {currentQuestion.answer.toUpperCase()}
          </Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={isSubmitted ? "Next" : "Check Answer"}
          textColor={Colors.White}
          onPress={handleSubmit}
          style={[styles.button, { opacity: isQuestionAnswered() ? 1 : 0.5 }]}
          disabled={!isQuestionAnswered()}
        />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Sizes.fixMedium,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: Colors.White,
  },
  title: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall / 1.2,
    textAlign: "center",
    color: Colors.Black,
    opacity: 0.8,
  },
  questionNumber: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    marginBottom: Sizes.fixMedium,
  },
  questionContainer: {
    marginVertical: Sizes.fixMedium,
    alignItems: "center",
    backgroundColor: Colors.LightBlue,
    padding: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
    width: "90%",
    alignSelf: "center",
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
  textInput: {
    width: "80%",
    borderColor: Colors.Blue,
    backgroundColor: "white",
    borderWidth: 2,
    borderRadius: Sizes.fixSmall,
    paddingHorizontal: Sizes.fixMedium,
    marginTop: Sizes.fixSmall,
  },
  buttonContainer: {
    width: "100%",
    marginTop: Sizes.fixLarge,
    paddingHorizontal: Sizes.fixLarge,
  },
  button: {
    backgroundColor: Colors.Black,
    paddingVertical: Sizes.fixMedium,
  },
  correctAnswerContainer: {
    marginTop: Sizes.fixSmall,
    padding: Sizes.fixSmall,
    backgroundColor: "rgba(255, 0, 0, 0.1)",
    borderRadius: Sizes.fixSmall,
    alignItems: "center",
  },
  correctAnswerLabel: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: Colors.Red,
    marginBottom: Sizes.fixXSmall,
  },
  correctAnswerText: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.Red,
  },
});
