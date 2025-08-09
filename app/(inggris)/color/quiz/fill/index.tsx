import { useState, useRef, useEffect } from "react";
import { Text, StyleSheet, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { colorsQuiz, FillBlankQuestion } from "@/data/color";

export default function ColorQuizScreen() {
  const router = useRouter();
  const [userInputs, setUserInputs] = useState<string[][]>([]);
  const inputRefs = useRef<any[][]>([]);

  const quizId = 1; // Currently we only have one quiz type
  // Use type assertion to tell TypeScript we know this is a FillBlankQuestion[]
  const questions = colorsQuiz[quizId - 1].questions as FillBlankQuestion[];

  // Initialize refs and inputs for all questions
  useEffect(() => {
    // Initialize input refs and inputs simultaneously
    inputRefs.current = questions.map(() => []);

    const initialInputs = questions.map((question) => {
      const inputs = Array(question.word.length).fill("");
      if (question.prefilledIndex !== undefined) {
        inputs[question.prefilledIndex] =
          question.word[question.prefilledIndex];
      }
      return inputs;
    });
    setUserInputs(initialInputs);

    // Set initial focus after render
    setTimeout(() => {
      const firstEmptyIndex = questions[0]?.prefilledIndex === 0 ? 1 : 0;
      inputRefs.current[0]?.[firstEmptyIndex]?.focus();
    }, 300);
  }, []);

  const handleInputChange = (
    text: string,
    questionIndex: number,
    letterIndex: number
  ) => {
    const newInputs = [...userInputs];
    if (!newInputs[questionIndex]) {
      newInputs[questionIndex] = Array(
        questions[questionIndex].word.length
      ).fill("");
    }

    newInputs[questionIndex][letterIndex] = text.toLowerCase();
    setUserInputs(newInputs);

    // Auto-focus next input if this one is filled
    if (text && letterIndex < questions[questionIndex].word.length - 1) {
      // Cari indeks input berikutnya yang bisa diisi (tidak prefilled)
      let nextIndex = letterIndex + 1;

      // Jika input berikutnya adalah prefilled, lewati ke berikutnya lagi
      while (
        nextIndex < questions[questionIndex].word.length &&
        questions[questionIndex].prefilledIndex === nextIndex
      ) {
        nextIndex++;
      }

      // Jika masih dalam batas kata, fokuskan
      if (nextIndex < questions[questionIndex].word.length) {
        inputRefs.current[questionIndex][nextIndex]?.focus();
      } else if (questionIndex < questions.length - 1) {
        // Jika sudah di akhir kata, pindah ke pertanyaan berikutnya
        // Cari input pertama di pertanyaan berikutnya yang tidak prefilled
        const nextQuestion = questions[questionIndex + 1];
        const firstEmptyIndex = nextQuestion.prefilledIndex === 0 ? 1 : 0;
        inputRefs.current[questionIndex + 1][firstEmptyIndex]?.focus();
      }
    } else if (
      text &&
      letterIndex === questions[questionIndex].word.length - 1
    ) {
      // Pindah ke pertanyaan berikutnya jika ada
      if (questionIndex < questions.length - 1) {
        // Cari input pertama yang tidak prefilled di pertanyaan berikutnya
        const nextQuestion = questions[questionIndex + 1];
        const firstEmptyIndex = nextQuestion.prefilledIndex === 0 ? 1 : 0;
        inputRefs.current[questionIndex + 1][firstEmptyIndex]?.focus();
      }
    }
  };

  // Check if all inputs across all questions are filled
  const isAllInputsFilled = () => {
    if (userInputs.length === 0) return false;

    return userInputs.every(
      (questionInputs, qIndex) =>
        questionInputs.length === questions[qIndex].word.length &&
        questionInputs.every((input) => input.trim() !== "")
    );
  };

  const checkAllAnswers = async () => {
    let correctCount = 0;

    // Prepare answers to save
    const answersToSave = questions.map((question, index) => {
      const userAnswer = (userInputs[index] || []).join("");
      const correctAnswer = question.word.toLowerCase();
      const isCorrect = userAnswer === correctAnswer;

      if (isCorrect) correctCount++;

      return {
        questionId: question.id,
        question: question.translation,
        userAnswer,
        correctAnswer,
        isCorrect,
      };
    });

    // Save to AsyncStorage
    try {
      const existingAnswers = await AsyncStorage.getItem("colorQuizAnswers");
      const allAnswers = existingAnswers ? JSON.parse(existingAnswers) : [];

      const newQuizResult = {
        quizId: quizId,
        timestamp: new Date().toISOString(),
        score: correctCount,
        totalQuestions: questions.length,
        answers: answersToSave,
      };

      allAnswers.push(newQuizResult);
      await AsyncStorage.setItem(
        "colorQuizAnswers",
        JSON.stringify(allAnswers)
      );
    } catch (error) {
      console.error("Error saving quiz answers:", error);
    }

    router.push("/(inggris)/color/quiz/answer/1" as any);

    // Show results alert
    // Alert.alert(
    //   "Quiz Results",
    //   `You got ${correctCount} out of ${questions.length} correct!`,
    //   [{ text: "OK", onPress: () => router.push("/(inggris)/colors") }]
    // );
  };

  const getQuestionColor = (index: number) => {
    const backgroundColors = [
      Colors.Red,
      Colors.Blue,
      Colors.Green,
      Colors.Yellow,
    ];
    return backgroundColors[index % backgroundColors.length];
  };

  return (
    <Container style={styles.container}>
      <ExitButton />
      <Text style={styles.pageTitle}>Quiz</Text>

      {questions.map((question, questionIndex) => (
        <View
          key={question.id}
          style={[
            styles.questionBox,
            { backgroundColor: getQuestionColor(questionIndex) },
          ]}
        >
          <View style={styles.inputWrapper}>
            <View style={styles.inputContainer}>
              {Array.from({ length: question.word.length }).map(
                (_, letterIndex) => (
                  <TextInputComponent
                    key={letterIndex}
                    ref={(el: any) => {
                      if (!inputRefs.current[questionIndex]) {
                        inputRefs.current[questionIndex] = [];
                      }
                      inputRefs.current[questionIndex][letterIndex] = el;
                    }}
                    style={[
                      styles.letterInput,
                      question.prefilledIndex === letterIndex
                        ? styles.prefilledInput
                        : {},
                    ]}
                    maxLength={1}
                    value={userInputs[questionIndex]?.[letterIndex] || ""}
                    onChangeText={(text) =>
                      handleInputChange(text, questionIndex, letterIndex)
                    }
                    autoCapitalize="none"
                    editable={question.prefilledIndex !== letterIndex}
                  />
                )
              )}
            </View>
          </View>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button
          title="Next"
          style={[
            styles.button,
            {
              backgroundColor: Colors.Black,
              opacity: isAllInputsFilled() ? 1 : 0.5,
            },
          ]}
          onPress={checkAllAnswers}
          disabled={!isAllInputsFilled()}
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
  pageTitle: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    textAlign: "center",
  },
  questionBox: {
    width: "100%",
    borderRadius: Sizes.fixMedium,
    marginBottom: Sizes.fixMedium,
  },
  inputWrapper: {
    width: "100%",
    alignItems: "center",
  },
  inputContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: Sizes.fixMedium,
    marginTop: Sizes.fixSmall,
  },
  letterInput: {
    width: Sizes.small,
    height: Sizes.small,
    textAlign: "center",
    margin: Sizes.fixXSmall,
    fontSize: Sizes.xSmall,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: Colors.White,
    color: Colors.White,
  },
  prefilledInput: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    fontWeight: "bold",
  },
  buttonContainer: {
    width: "100%",
    marginTop: Sizes.fixLarge,
    marginBottom: Sizes.fixLarge,
  },
  button: {
    paddingVertical: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
  },
});
