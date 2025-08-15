import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAudioPlayer } from "expo-audio";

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

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  if (!currentQuiz) {
    router.replace("/(inggris)/numbers");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === numbersQuiz.length;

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
        nextQuestionPlayer.play();
        router.push(`/(inggris)/number/quiz/${currentId + 1}` as any);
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

    const isCorrect = selectedAnswer === currentQuiz.answer;

    const currentBenar = await AsyncStorage.getItem("benar");
    const currentSalah = await AsyncStorage.getItem("salah");

    let benarCount = currentBenar ? parseInt(currentBenar) : 0;
    let salahCount = currentSalah ? parseInt(currentSalah) : 0;

    if (isCorrect) {
      benarCount += 1;
      trueAnswerPlayer.play();
      await AsyncStorage.setItem("benar", benarCount.toString());
    } else {
      salahCount += 1;
      wrongAnswerPlayer.play();
      await AsyncStorage.setItem("salah", salahCount.toString());
    }

    setShowResult(true);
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
            textColor={Colors.White}
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          />
        )}
        <Button
          title={showResult ? (isLast ? "Finish Quiz" : "Next") : "Submit"}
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
