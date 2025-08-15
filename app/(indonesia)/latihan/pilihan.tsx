import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useAudioPlayer } from "expo-audio";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { latihanData } from "@/data/indo";

export default function PilihanScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentId = parseInt(id as string);
  const currentLatihan = latihanData.find(
    (latihan) => latihan.id === currentId
  );

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);

  if (!currentLatihan || currentLatihan.type !== "pilihan") {
    router.replace("/(indonesia)/latihan/1" as any);
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === latihanData.length;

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

    if (selectedAnswer === currentLatihan.answer) {
      trueAnswerPlayer.play();
    } else {
      wrongAnswerPlayer.play();
    }
  };

  const getOptionStyle = (optionId: string) => {
    if (!showResult) {
      return selectedAnswer === optionId
        ? [styles.answerButton, styles.selectedAnswer]
        : styles.answerButton;
    }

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
              <Text style={getOptionTextStyle(option.id)}>{option.text}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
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
            <Text style={styles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: nextPageColor }]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {showResult ? (isLast ? "Selesai" : "Lanjut") : "Kirim"}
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
