import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useAudio } from "@/hooks/useAudioPlayer";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { QuestionMaterial, QuizResultHelper } from "@/utils/userSession";

interface QuizData {
  id: number;
  type: string;
  question: string;
  answer?: string;
  options?: { id: string; text: string }[];
  words?: { id: string; word: string[]; answer: string }[];
}

interface QuizScreenProps {
  data: QuizData[];
  title: string;
  type: "Quiz" | "Latihan";
  material: QuestionMaterial;
  basePath: string;
  showPreviousButton?: boolean;
  originalData?: QuizData[]; // Add original data to check for susun questions
}

export default function QuizScreen({
  data,
  title,
  type,
  material,
  basePath,
  showPreviousButton = false,
  originalData,
}: QuizScreenProps) {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Filter data to only include choice questions
  const choiceData = data.filter(
    (item) => item.type === "pilihan" && item.options && item.answer
  );

  const currentId = parseInt(id as string);
  const currentItem = choiceData.find((item) => item.id === currentId);

  const { playTrueAnswer, playWrongAnswer } = useAudio();

  if (!currentItem) {
    router.replace("/language");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === choiceData.length;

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
    currentId < choiceData.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleAnswerSelect = (answer: string) => {
    if (!showResult) {
      setSelectedAnswer(answer);
    }
  };

  const handleNext = () => {
    if (showResult) {
      if (!isLast) {
        // Find next choice question
        const nextChoiceItem = choiceData.find((item) => item.id > currentId);
        if (nextChoiceItem) {
          router.push(`${basePath}/${nextChoiceItem.id}` as any);
        } else {
          // No more choice questions, check for susun questions
          const susunQuestions = fullData.filter(
            (item) => item.type === "susun"
          );
          if (susunQuestions.length > 0) {
            const susunPath = basePath.replace("/pilihan", "/susun");
            router.push(`${susunPath}/${susunQuestions[0].id}` as any);
          } else {
            router.push("/finish" as any);
          }
        }
      } else {
        // Last choice question, check for susun questions
        const susunQuestions = fullData.filter((item) => item.type === "susun");
        if (susunQuestions.length > 0) {
          const susunPath = basePath.replace("/pilihan", "/susun");
          router.push(`${susunPath}/${susunQuestions[0].id}` as any);
        } else {
          router.push("/finish" as any);
        }
      }
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!selectedAnswer || !currentItem.answer) {
      return;
    }

    const isCorrect = selectedAnswer === currentItem.answer;

    await QuizResultHelper.saveAndSyncQuizResult(
      "Indonesia",
      type,
      "Choice",
      material,
      currentId,
      isCorrect
    );

    if (isCorrect) {
      playTrueAnswer();
    } else {
      playWrongAnswer();
    }

    setShowResult(true);
  };

  const handlePrevious = () => {
    if (!isFirst) {
      // Find previous choice question
      const previousChoiceItem = choiceData
        .filter((item) => item.id < currentId)
        .sort((a, b) => b.id - a.id)[0];

      if (previousChoiceItem) {
        router.push(`${basePath}/${previousChoiceItem.id}` as any);
      }
    }
  };

  const renderOption = (
    option: { id: string; text: string },
    index: number
  ) => {
    const isCorrect = option.id === currentItem.answer;
    const isSelected = selectedAnswer === option.id;

    let borderColor = Colors.White;
    let backgroundColor = "rgba(255, 255, 255, 0.2)";

    if (!showResult) {
      if (isSelected) {
        backgroundColor = "rgba(255, 255, 255, 0.3)";
        borderColor = Colors.White;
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
              showResult && (isCorrect || (isSelected && !isCorrect)) ? 3 : 2,
          },
        ]}
        onPress={() => handleAnswerSelect(option.id)}
        disabled={showResult}
      >
        <Text style={styles.optionText}>{option.text}</Text>
      </TouchableOpacity>
    );
  };

  // Use originalData if provided, otherwise use filtered data
  const fullData = originalData || data;

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />

      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentItem.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentItem.options?.map((option, index) =>
          renderOption(option, index)
        )}
      </View>

      <View style={styles.buttonContainer}>
        {showPreviousButton && !isFirst && (
          <Button
            title="Kembali"
            textColor={Colors.White}
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          />
        )}
        <Button
          title={showResult ? (isLast ? "Selesai" : "Lanjut") : "Kirim"}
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
    justifyContent: "space-between",
    alignItems: "center",
    padding: Sizes.fixMedium,
  },
  headerContainer: {
    alignItems: "center",
    marginTop: Sizes.fixMedium,
  },
  headerTitle: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.medium,
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
  },
  questionContainer: {
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixLarge,
    marginVertical: Sizes.fixLarge,
    width: "100%",
  },
  questionText: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.small / 1.2,
    color: Colors.White,
    textAlign: "center",
  },
  optionsContainer: {
    width: "100%",
    gap: Sizes.fixSmall,
    flex: 1,
    justifyContent: "center",
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixMedium,
    minHeight: 60,
  },
  optionText: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: Sizes.fixSmall,
    marginBottom: Sizes.fixMedium,
  },
  button: {
    paddingVertical: Sizes.fixMedium,
    borderRadius: Sizes.fixLarge,
    flex: 1,
    minWidth: 100,
  },
});
