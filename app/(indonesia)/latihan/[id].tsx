import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { latihanData } from "@/data/indo";

export default function LatihanScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [arrangedWords, setArrangedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);

  const currentId = parseInt(id as string);
  const currentLatihan = latihanData.find(
    (latihan) => latihan.id === currentId
  );

  // If latihan not found, redirect to first latihan
  if (!currentLatihan) {
    router.replace("/(indonesia)/latihan/1" as any);
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === latihanData.length;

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
    currentId < latihanData.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleNext = () => {
    if (showResult) {
      if (!isLast) {
        router.push(`/(indonesia)/latihan/${currentId + 1}` as any);
      } else {
        router.push("/(indonesia)/quiz" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(indonesia)/latihan/${currentId - 1}` as any);
    }
  };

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
    const isCorrect = selectedAnswer === currentLatihan.answer;

    setTimeout(() => {
      Alert.alert(
        isCorrect ? "Benar!" : "Salah!",
        isCorrect
          ? "Jawaban Anda benar!"
          : `Jawaban yang benar adalah: ${
              currentLatihan.options?.find(
                (opt) => opt.id === currentLatihan.answer
              )?.text
            }`,
        [
          {
            text: "OK",
            onPress: () => {
              // Auto proceed to next question or finish
              if (!isLast) {
                router.push(`/(indonesia)/latihan/${currentId + 1}` as any);
              } else {
                router.push("/(indonesia)/quiz" as any);
              }
            },
          },
        ]
      );
    }, 500);
  };

  const getOptionStyle = (optionId: string) => {
    if (!showResult) {
      return selectedAnswer === optionId
        ? [styles.answerButton, styles.selectedAnswer]
        : styles.answerButton;
    }

    // Show results
    if (optionId === currentLatihan.answer) {
      return [styles.answerButton, styles.correctAnswer];
    } else if (
      optionId === selectedAnswer &&
      optionId !== currentLatihan.answer
    ) {
      return [styles.answerButton, styles.wrongAnswer];
    }
    return [styles.answerButton, styles.disabledAnswer];
  };

  const getOptionTextStyle = (optionId: string) => {
    if (showResult && optionId === currentLatihan.answer) {
      return [styles.answerButtonText, styles.correctAnswerText];
    } else if (
      showResult &&
      optionId === selectedAnswer &&
      optionId !== currentLatihan.answer
    ) {
      return [styles.answerButtonText, styles.wrongAnswerText];
    }
    return styles.answerButtonText;
  };

  const renderContent = () => {
    if (currentLatihan.type === "pilihan") {
      return (
        <View style={styles.contentContainer}>
          <Text style={styles.question}>{currentLatihan.question}</Text>
          <View style={styles.optionsContainer}>
            {currentLatihan.options?.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={getOptionStyle(option.id)}
                onPress={() => handleAnswerSelect(option.id)}
                disabled={showResult}
              >
                <Text style={getOptionTextStyle(option.id)}>
                  {option.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    } else if (currentLatihan.type === "susun") {
      return (
        <View style={styles.contentContainer}>
          <Text style={styles.question}>{currentLatihan.question}</Text>
          <View style={styles.wordsContainer}>
            {currentLatihan.words?.map((wordSet) => (
              <View key={wordSet.id} style={styles.wordSetContainer}>
                <View style={styles.wordsToArrange}>
                  {wordSet.word.map((word, index) => (
                    <Text key={index} style={styles.wordBox}>
                      {word}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      );
    }
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <Text style={styles.title}>Latihan {currentId}</Text>

      {renderContent()}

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
    fontWeight: "bold",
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
    fontWeight: "bold",
  },
  wrongAnswerText: {
    color: Colors.White,
    fontWeight: "bold",
  },
  wordsContainer: {
    width: "100%",
    alignItems: "center",
    gap: Sizes.fixLarge,
  },
  wordSetContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: Sizes.fixMedium,
    borderRadius: Sizes.fixMedium,
    marginBottom: Sizes.fixMedium,
  },
  wordsToArrange: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Sizes.fixSmall,
  },
  wordBox: {
    backgroundColor: Colors.White,
    color: Colors.Black,
    padding: Sizes.fixSmall,
    borderRadius: Sizes.fixSmall,
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
    minWidth: 80,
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
