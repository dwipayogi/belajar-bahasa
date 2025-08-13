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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<any[]>([]);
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

  const checkAnswers = () => {
    const answersToSave = questions.map((question, index) => {
      const userAnswer = (userInputs[index] || []).join("");
      const correctAnswer = question.word.toLowerCase();
      const isCorrect = userAnswer === correctAnswer;

      return {
        questionId: question.id,
        question: question.translation,
        userAnswer,
        correctAnswer,
        isCorrect,
      };
    });

    setAnswers(answersToSave);
    setIsSubmitted(true);
  };

  const handleNext = async () => {
    if (!isSubmitted) {
      checkAnswers();
      return;
    }

    // Save to AsyncStorage and navigate
    let correctCount = 0;
    answers.forEach((answer) => {
      if (answer.isCorrect) correctCount++;
    });

    try {
      const existingAnswers = await AsyncStorage.getItem("colorQuizAnswers");
      const allAnswers = existingAnswers ? JSON.parse(existingAnswers) : [];

      const newQuizResult = {
        quizId: quizId,
        timestamp: new Date().toISOString(),
        score: correctCount,
        totalQuestions: questions.length,
        answers: answers,
      };

      allAnswers.push(newQuizResult);
      await AsyncStorage.setItem(
        "colorQuizAnswers",
        JSON.stringify(allAnswers)
      );

      // Save answer counts for finish page
      const incorrectCount = questions.length - correctCount;
      await AsyncStorage.setItem("benar", correctCount.toString());
      await AsyncStorage.setItem("salah", incorrectCount.toString());
      await AsyncStorage.setItem("language", "english");
    } catch (error) {
      console.error("Error saving quiz answers:", error);
    }

    router.push("/(inggris)/color/quiz/answer/1" as any);
  };

  const getInputBorderColor = (questionIndex: number, letterIndex: number) => {
    if (!isSubmitted) return Colors.Black;

    const answer = answers[questionIndex];
    if (!answer) return Colors.Black;

    return answer.isCorrect ? Colors.Green : Colors.Red;
  };

  return (
    <Container style={styles.container}>
      <ExitButton />
      <Text style={styles.pageTitle}>Quiz</Text>

      {questions.map((question, questionIndex) => (
        <View key={question.id} style={styles.questionBox}>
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
                      {
                        borderColor: getInputBorderColor(
                          questionIndex,
                          letterIndex
                        ),
                        borderWidth: isSubmitted ? 3 : 1,
                      },
                    ]}
                    maxLength={1}
                    value={userInputs[questionIndex]?.[letterIndex] || ""}
                    onChangeText={(text) =>
                      handleInputChange(text, questionIndex, letterIndex)
                    }
                    autoCapitalize="none"
                    editable={
                      question.prefilledIndex !== letterIndex && !isSubmitted
                    }
                  />
                )
              )}
            </View>
            {isSubmitted &&
              answers[questionIndex] &&
              !answers[questionIndex].isCorrect && (
                <View style={styles.correctAnswerContainer}>
                  <Text style={styles.correctAnswerLabel}>Correct answer:</Text>
                  <Text style={styles.correctAnswerText}>
                    {question.word.toUpperCase()}
                  </Text>
                </View>
              )}
          </View>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button
          title={isSubmitted ? "Next" : "Check Answers"}
          style={[
            styles.button,
            {
              backgroundColor: Colors.Black,
              opacity: isAllInputsFilled() ? 1 : 0.5,
            },
          ]}
          onPress={handleNext}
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
    borderColor: Colors.Black,
    color: Colors.Black,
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
  correctAnswerContainer: {
    backgroundColor: "rgba(255, 0, 0, 0.1)",
    borderRadius: Sizes.fixSmall,
    alignItems: "center",
  },
  correctAnswerLabel: {
    fontSize: Sizes.xSmall / 1.4,
    fontFamily: "Sniglet-Regular",
    color: Colors.Red,
  },
  correctAnswerText: {
    fontSize: Sizes.xSmall / 1.2,
    fontFamily: "Sniglet-Regular",
    fontWeight: "bold",
    color: Colors.Red,
  },
});
