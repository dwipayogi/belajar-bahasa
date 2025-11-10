import { useState, useRef, useEffect } from "react";
import { Text, StyleSheet, View, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import TextInputComponent from "@/components/ui/textInput";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { colorsQuiz, FillBlankQuestion, matchingColors } from "@/data/color";
import { QuizResultHelper } from "@/utils/userSession";

export default function ColorQuizScreen() {
  const router = useRouter();
  const [userInputs, setUserInputs] = useState<string[][]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<any[]>([]);
  const inputRefs = useRef<any[][]>([]);

  const quizId = 1;
  const questions = colorsQuiz[quizId - 1].questions as FillBlankQuestion[];

  const getColorForWord = (word: string) => {
    const item = matchingColors.find((c) => c.id === word.toLowerCase());
    return item ? item.color : "#CCCCCC";
  };

  useEffect(() => {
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

    if (text && letterIndex < questions[questionIndex].word.length - 1) {
      let nextIndex = letterIndex + 1;

      while (
        nextIndex < questions[questionIndex].word.length &&
        questions[questionIndex].prefilledIndex === nextIndex
      ) {
        nextIndex++;
      }

      if (nextIndex < questions[questionIndex].word.length) {
        inputRefs.current[questionIndex][nextIndex]?.focus();
      } else if (questionIndex < questions.length - 1) {
        const nextQuestion = questions[questionIndex + 1];
        const firstEmptyIndex = nextQuestion.prefilledIndex === 0 ? 1 : 0;
        inputRefs.current[questionIndex + 1][firstEmptyIndex]?.focus();
      }
    } else if (
      text &&
      letterIndex === questions[questionIndex].word.length - 1
    ) {
      if (questionIndex < questions.length - 1) {
        const nextQuestion = questions[questionIndex + 1];
        const firstEmptyIndex = nextQuestion.prefilledIndex === 0 ? 1 : 0;
        inputRefs.current[questionIndex + 1][firstEmptyIndex]?.focus();
      }
    }
  };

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

    // Simpan hasil setiap pertanyaan menggunakan QuizResultHelper
    for (let i = 0; i < answers.length; i++) {
      const answer = answers[i];
      await QuizResultHelper.saveAndSyncQuizResult(
        "English",
        "Quiz",
        "Fill",
        "Color",
        i + 1, // nomor pertanyaan
        answer.isCorrect
      );
    }

    router.replace("/english/color/quiz/answer/1" as any);
  };

  const getInputBorderColor = (questionIndex: number, letterIndex: number) => {
    if (!isSubmitted) return Colors.White;

    const answer = answers[questionIndex];
    if (!answer) return Colors.White;

    return answer.isCorrect ? Colors.Green : Colors.Red;
  };

  return (
    <Container style={styles.container}>
      <ExitButton />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.pageTitle}>Quiz</Text>
          <Text style={styles.subtitle}>
            Isilah kotak kosong supaya menjadi nama warna
          </Text>
        </View>

        {questions.map((question, questionIndex) => (
          <View key={question.id} style={styles.questionBox}>
            <View style={styles.inputWrapper}>
              <View style={styles.colorSwatchContainer}>
                <View
                  style={[
                    styles.colorSwatch,
                    { backgroundColor: getColorForWord(question.word) },
                  ]}
                />
              </View>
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
                    <Text style={styles.correctAnswerLabel}>
                      Correct answer:
                    </Text>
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
            textColor={Colors.White}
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
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Sizes.fixMedium,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: Colors.LightBlue,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    paddingBottom: Sizes.fixLarge,
  },
  pageTitle: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    textAlign: "center",
    color: Colors.White,
  },
  subtitle: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall / 1.2,
    textAlign: "center",
    color: Colors.White,
    opacity: 0.8,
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
  colorSwatchContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: Sizes.fixSmall,
  },
  colorSwatch: {
    width: Sizes.small * 2,
    height: Sizes.small * 1,
    borderRadius: Sizes.fixSmall,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
  },
  inputContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: Sizes.fixMedium,
    marginTop: Sizes.fixSmall,
  },
  letterInput: {
    width: Sizes.small * 1.2,
    height: Sizes.small * 1.2,
    textAlign: "center",
    margin: Sizes.fixXSmall,
    fontSize: Sizes.xSmall,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: Colors.White,
    color: Colors.White,
  },
  prefilledInput: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    fontFamily: "Sniglet-ExtraBold",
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
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.Red,
  },
});
