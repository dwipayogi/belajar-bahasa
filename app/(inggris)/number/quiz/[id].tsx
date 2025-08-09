import { Text, StyleSheet, View, TouchableOpacity, Alert } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { numbersQuiz } from "@/data/number";

export default function NumberQuizScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentId = parseInt(id as string);
  const currentQuiz = numbersQuiz.find((quiz) => quiz.id === currentId);

  // If quiz not found, redirect to quiz list
  if (!currentQuiz) {
    router.replace("/(inggris)/numbers");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === numbersQuiz.length;

  // Background colors that cycle through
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

  // Get previous and next page colors
  const previousPageColor =
    currentId > 1
      ? backgroundColors[(currentId - 2) % backgroundColors.length]
      : Colors.White;
  const nextPageColor =
    currentId < numbersQuiz.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleAnswerSelect = (answer: number) => {
    if (!showResult) {
      setSelectedAnswer(answer);
    }
  };

  const handleNext = () => {
    if (showResult) {
      if (!isLast) {
        router.push(`/(inggris)/number/quiz/${currentId + 1}` as any);
      } else {
        // Go back to home when quiz is finished
        router.push("/(inggris)/english" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswer) {
      Alert.alert("Warning", "Please select an answer first!");
      return;
    }

    setShowResult(true);
    const isCorrect = selectedAnswer === currentQuiz.answer;

    setTimeout(() => {
      Alert.alert(
        isCorrect ? "Correct!" : "Wrong!",
        isCorrect
          ? "Well done! You got it right."
          : `The correct answer is ${currentQuiz.answer}.`,
        [
          {
            text: "OK",
            onPress: () => {
              // Auto proceed to next question or finish
              if (!isLast) {
                router.push(`/(inggris)/number/quiz/${currentId + 1}` as any);
              } else {
                router.push("/(inggris)/english" as any);
              }
            },
          },
        ]
      );
    }, 500);
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(inggris)/number/quiz/${currentId - 1}` as any);
    }
  };

  const renderImageOption = (count: number, index: number) => {
    const isCorrect = count === currentQuiz.answer;
    const isSelected = selectedAnswer === count;

    let borderColor = Colors.White;
    let backgroundColor = "rgba(255, 255, 255, 0.2)";

    if (!showResult) {
      if (isSelected) {
        backgroundColor = "rgba(255, 255, 255, 0.3)";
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
              showResult && (isCorrect || (isSelected && !isCorrect)) ? 5 : 2,
          },
        ]}
        onPress={() => handleAnswerSelect(count)}
        disabled={showResult}
      >
        <Text style={styles.optionNumber}>{count}</Text>
        <View style={styles.optionImageContainer}>
          {Array.from({ length: count }, (_, imgIndex) => (
            <Image
              key={imgIndex}
              source={currentQuiz.image[0]}
              style={styles.optionImage}
            />
          ))}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <View style={styles.questionContainer}>
        <Text style={styles.questionTitle}>How many is</Text>
        <Text style={styles.title}>{currentQuiz.title}?</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentQuiz.question.map((count, index) =>
          renderImageOption(count, index)
        )}
      </View>

      <View style={styles.buttonContainer}>
        {!isFirst && (
          <Button
            title="Previous"
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          />
        )}
        <Button
          title={showResult ? (isLast ? "Finish Quiz" : "Next") : "Submit"}
          style={[styles.button, { backgroundColor: nextPageColor }]}
          onPress={handleNext}
        />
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
  questionContainer: {
    alignItems: "center",
    marginBottom: Sizes.fixMedium,
  },
  questionTitle: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
  },
  title: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    color: Colors.White,
    fontWeight: "bold",
  },
  optionsContainer: {
    flexDirection: "column",
    justifyContent: "space-around",
    gap: Sizes.fixSmall,
    alignItems: "center",
    width: "100%",
    marginVertical: Sizes.fixLarge,
  },
  optionContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixMedium,
    alignItems: "center",
  },
  optionNumber: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
  },
  optionImageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  optionImage: {
    width: Sizes.xSmall,
    height: Sizes.xSmall,
    resizeMode: "contain",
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
  },
});
