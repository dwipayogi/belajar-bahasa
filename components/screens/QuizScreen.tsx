import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useMemo, useCallback } from "react";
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
  originalData?: QuizData[];
}

const BACKGROUND_COLORS = [
  Colors.LightBlue,
  Colors.Purple,
  Colors.Green,
  Colors.Pink,
  Colors.Orange,
  Colors.Yellow,
] as const;

const getColorByIndex = (index: number) =>
  BACKGROUND_COLORS[index % BACKGROUND_COLORS.length];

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

  const currentId = parseInt(id as string);
  const { playTrueAnswer, playWrongAnswer } = useAudio();

  // Memoize filtered data and navigation info
  const { choiceData, currentItem, fullData, navigationInfo } = useMemo(() => {
    const choiceFiltered = data.filter(
      (item) => item.type === "pilihan" && item.options && item.answer
    );

    const current = choiceFiltered.find((item) => item.id === currentId);
    const full = originalData || data;

    const isFirst = currentId === 1;
    const isLast = currentId === choiceFiltered.length;

    const backgroundColor = getColorByIndex(currentId - 1);
    const previousPageColor =
      currentId > 1 ? getColorByIndex(currentId - 2) : Colors.White;
    const nextPageColor =
      currentId < choiceFiltered.length
        ? getColorByIndex(currentId)
        : Colors.Black;

    return {
      choiceData: choiceFiltered,
      currentItem: current,
      fullData: full,
      navigationInfo: {
        isFirst,
        isLast,
        backgroundColor,
        previousPageColor,
        nextPageColor,
      },
    };
  }, [data, originalData, currentId]);

  const handleAnswerSelect = useCallback(
    (answer: string) => {
      if (!showResult) {
        setSelectedAnswer(answer);
      }
    },
    [showResult]
  );

  const handleSubmit = useCallback(async () => {
    if (!selectedAnswer || !currentItem?.answer) {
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
  }, [
    selectedAnswer,
    currentItem,
    type,
    material,
    currentId,
    playTrueAnswer,
    playWrongAnswer,
  ]);

  const handleNext = useCallback(() => {
    if (showResult) {
      if (!navigationInfo.isLast) {
        const nextChoiceItem = choiceData.find((item) => item.id > currentId);
        if (nextChoiceItem) {
          router.push(`${basePath}/${nextChoiceItem.id}` as any);
        } else {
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
  }, [
    showResult,
    navigationInfo.isLast,
    choiceData,
    fullData,
    currentId,
    basePath,
    router,
    handleSubmit,
  ]);

  const handlePrevious = useCallback(() => {
    if (!navigationInfo.isFirst) {
      const previousChoiceItem = choiceData
        .filter((item) => item.id < currentId)
        .sort((a, b) => b.id - a.id)[0];

      if (previousChoiceItem) {
        router.push(`${basePath}/${previousChoiceItem.id}` as any);
      }
    }
  }, [navigationInfo.isFirst, choiceData, currentId, basePath, router]);

  const renderOption = useCallback(
    (option: { id: string; text: string }, index: number) => {
      const isCorrect = option.id === currentItem?.answer;
      const isSelected = selectedAnswer === option.id;

      const styles = getOptionStyles(isCorrect, isSelected, showResult);

      return (
        <TouchableOpacity
          key={index}
          style={[
            optionStyles.container,
            {
              borderColor: styles.borderColor,
              backgroundColor: styles.backgroundColor,
              borderWidth: styles.borderWidth,
            },
          ]}
          onPress={() => handleAnswerSelect(option.id)}
          disabled={showResult}
        >
          <Text style={optionStyles.text}>{option.text}</Text>
        </TouchableOpacity>
      );
    },
    [currentItem, selectedAnswer, showResult, handleAnswerSelect]
  );

  if (!currentItem) {
    router.replace("/language");
    return null;
  }

  const { isFirst, isLast, backgroundColor, previousPageColor, nextPageColor } =
    navigationInfo;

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
        {currentItem.options?.map(renderOption)}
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

const getOptionStyles = (
  isCorrect: boolean,
  isSelected: boolean,
  showResult: boolean
) => {
  let borderColor = Colors.White;
  let backgroundColor = "rgba(255, 255, 255, 0.2)";
  let borderWidth = 2;

  if (!showResult) {
    if (isSelected) {
      backgroundColor = "rgba(255, 255, 255, 0.3)";
    }
  } else {
    if (isCorrect) {
      backgroundColor = "rgba(76, 175, 80, 0.8)";
      borderColor = "#4CAF50";
      borderWidth = 3;
    } else if (isSelected && !isCorrect) {
      backgroundColor = "rgba(244, 67, 54, 0.8)";
      borderColor = "#F44336";
      borderWidth = 3;
    } else {
      backgroundColor = "rgba(255, 255, 255, 0.1)";
    }
  }

  return { borderColor, backgroundColor, borderWidth };
};

const optionStyles = {
  container: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    borderRadius: Sizes.fixLarge,
    padding: Sizes.fixMedium,
    minHeight: 60,
  },
  text: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    color: Colors.White,
    textAlign: "center" as const,
  },
};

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
