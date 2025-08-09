import { Text, StyleSheet, View, TouchableOpacity, Alert } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { numbersQuiz } from "@/data/number";

export default function NumberQuizScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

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
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    if (answer === currentQuiz.answer) {
      Alert.alert("Correct!", "Well done! You got it right.", [{ text: "OK" }]);
    } else {
      Alert.alert("Wrong!", `The correct answer is ${currentQuiz.answer}.`, [
        { text: "OK" },
      ]);
    }
  };

  const handleNext = () => {
    if (!isLast) {
      router.push(`/(inggris)/number/quiz/${currentId + 1}` as any);
    } else {
      // Go back to home when quiz is finished
      router.push("/(inggris)/english" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(inggris)/number/quiz/${currentId - 1}` as any);
    }
  };

  const renderImageOption = (count: number, index: number) => {
    const isCorrect = count === currentQuiz.answer;
    const isSelected = selectedAnswer === count;
    const showResult = isAnswered;

    let borderColor = Colors.White;
    if (showResult) {
      if (isSelected && isCorrect) {
        borderColor = Colors.Green;
      } else if (isSelected && !isCorrect) {
        borderColor = Colors.Red;
      } else if (isCorrect) {
        borderColor = Colors.Green;
      }
    }

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.optionContainer,
          { borderColor, borderWidth: showResult ? 3 : 1 },
        ]}
        onPress={() => handleAnswerSelect(count)}
        disabled={isAnswered}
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
          title={isLast ? "Finish Quiz" : "Next"}
          style={[
            styles.button,
            {
              backgroundColor: nextPageColor,
              opacity: isAnswered ? 1 : 0.5,
            },
          ]}
          onPress={handleNext}
          disabled={!isAnswered}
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
