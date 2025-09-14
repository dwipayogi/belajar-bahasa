import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import { useAudio } from "@/hooks/useAudioPlayer";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { QuestionMaterial, QuizResultHelper } from "@/utils/userSession";

interface WordSet {
  word: string[];
  answer: string;
}

interface SusunData {
  id: number;
  type: string;
  question: string;
  words?: WordSet[];
}

interface SusunScreenProps {
  data: SusunData[];
  title: string;
  showInstruction?: boolean;
  backgroundColors: string[];
  redirectPath: string;
  nextPath?: string;
  category: string;
  subcategory: QuestionMaterial;
  type: "Latihan" | "Quiz";
  showBackButton?: boolean;
}

export default function SusunScreen({
  data,
  title,
  showInstruction = false,
  backgroundColors,
  redirectPath,
  nextPath,
  subcategory,
  type,
  showBackButton = false,
}: SusunScreenProps) {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [arrangedWords, setArrangedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [currentWordSetIndex, setCurrentWordSetIndex] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const { playTrueAnswer, playWrongAnswer } = useAudio();

  const currentId = parseInt(id as string);
  const currentLatihan = data.find((latihan) => latihan.id === currentId);

  if (!currentLatihan || currentLatihan.type !== "susun") {
    router.replace(redirectPath as any);
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === data.length;

  const backgroundColor =
    backgroundColors[(currentId - 1) % backgroundColors.length];
  const previousPageColor =
    currentId > 1
      ? backgroundColors[(currentId - 2) % backgroundColors.length]
      : Colors.White;
  const nextPageColor =
    currentId < data.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  useEffect(() => {
    if (currentLatihan.words && currentLatihan.words[currentWordSetIndex]) {
      const words = [...currentLatihan.words[currentWordSetIndex].word];
      setAvailableWords(words.sort(() => Math.random() - 0.5));
      setArrangedWords([]);
      setShowResult(false);
    }
  }, [currentWordSetIndex, currentLatihan]);

  const handleWordPress = (word: string, fromArranged: boolean) => {
    if (showResult) return;

    if (fromArranged) {
      setArrangedWords((prev) => prev.filter((w) => w !== word));
      setAvailableWords((prev) => [...prev, word]);
    } else {
      setAvailableWords((prev) => prev.filter((w) => w !== word));
      setArrangedWords((prev) => [...prev, word]);
    }
  };

  const handleSubmit = async () => {
    if (arrangedWords.length === 0) {
      Alert.alert("Peringatan", "Silakan susun kata-kata terlebih dahulu!");
      return;
    }

    setIsAudioPlaying(true);

    const userAnswer = arrangedWords.join(" ").toLowerCase();
    const correctAnswer = currentWordSet?.answer.toLowerCase();
    const isCorrect = userAnswer === correctAnswer;

    try {
      if (isCorrect) {
        await playTrueAnswer();
      } else {
        await playWrongAnswer();
      }

      // Add a small delay to ensure audio has started playing
      await new Promise((resolve) => setTimeout(resolve, 500));

      await QuizResultHelper.saveAndSyncQuizResult(
        "Indonesia",
        type,
        "Drag_n_Drop",
        subcategory,
        currentId,
        isCorrect
      );

      setShowResult(true);
    } finally {
      setIsAudioPlaying(false);
    }
  };

  const handleNext = async () => {
    if (showResult) {
      // Add delay when transitioning to ensure any playing audio completes
      if (isAudioPlaying) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      if (currentWordSetIndex < (currentLatihan.words?.length || 0) - 1) {
        setCurrentWordSetIndex((prev) => prev + 1);
      } else if (!isLast) {
        const basePath = redirectPath.split("/").slice(0, -1).join("/");
        router.push(`${basePath}/${currentId + 1}` as any);
      } else {
        router.push((nextPath || "/finish") as any);
      }
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentWordSetIndex > 0) {
      setCurrentWordSetIndex((prev) => prev - 1);
    } else if (!isFirst) {
      const basePath = redirectPath.split("/").slice(0, -1).join("/");
      router.push(`${basePath}/${currentId - 1}` as any);
    }
  };

  const currentWordSet = currentLatihan.words?.[currentWordSetIndex];
  const userAnswer = arrangedWords.join(" ").toLowerCase();
  const correctAnswer = currentWordSet?.answer.toLowerCase();
  const isCorrect = userAnswer === correctAnswer;

  const getWordStyle = (fromArranged: boolean) => {
    if (!showResult) {
      return styles.wordBox;
    }

    if (fromArranged) {
      return isCorrect
        ? [styles.wordBox, styles.correctWordBox]
        : [styles.wordBox, styles.wrongWordBox];
    }

    return [styles.wordBox, styles.disabledWordBox];
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <Text style={styles.title}>{title}</Text>
      {showInstruction && (
        <Text style={styles.instruction}>
          Klik kotak-kotak kata di bawah untuk menyusun kalimat.
        </Text>
      )}

      <View style={styles.contentContainer}>
        <Text style={styles.question}>{currentLatihan.question}</Text>

        {currentWordSet && (
          <View style={styles.wordSetContainer}>
            <Text style={styles.wordSetTitle}>
              Soal {currentWordSetIndex + 1} dari {currentLatihan.words?.length}
            </Text>

            <View style={styles.arrangedWordsContainer}>
              <Text style={styles.arrangedWordsLabel}>Susunan Kalimat:</Text>
              <View style={styles.arrangedWordsArea}>
                {arrangedWords.length > 0 ? (
                  arrangedWords.map((word, index) => (
                    <TouchableOpacity
                      key={`arranged-${index}`}
                      style={getWordStyle(true)}
                      onPress={() => handleWordPress(word, true)}
                      disabled={showResult}
                    >
                      <Text style={styles.wordBoxText}>{word}</Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.emptyAreaText}>
                    Susun kata-kata di sini
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.availableWordsContainer}>
              <Text style={styles.availableWordsLabel}>
                Kata-kata yang tersedia:
              </Text>
              <View style={styles.wordsToArrange}>
                {availableWords.map((word, index) => (
                  <TouchableOpacity
                    key={`available-${index}`}
                    style={getWordStyle(false)}
                    onPress={() => handleWordPress(word, false)}
                    disabled={showResult}
                  >
                    <Text style={styles.wordBoxText}>{word}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {showResult && (
              <View style={styles.resultContainer}>
                <Text
                  style={[
                    styles.resultText,
                    isCorrect
                      ? styles.correctResultText
                      : styles.wrongResultText,
                  ]}
                >
                  {isCorrect ? "Benar!" : "Salah!"}
                </Text>
                <Text style={styles.correctAnswerText}>
                  Jawaban yang benar: {currentWordSet.answer}
                </Text>
                {isAudioPlaying && (
                  <Text style={styles.audioPlayingText}>Memutar audio...</Text>
                )}
              </View>
            )}
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {showBackButton && (currentWordSetIndex > 0 || !isFirst) && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
            disabled={isAudioPlaying}
          >
            <Text style={styles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: nextPageColor,
              opacity:
                (showResult ||
                  arrangedWords.length === currentWordSet?.word.length) &&
                !isAudioPlaying
                  ? 1
                  : 0.5,
            },
          ]}
          onPress={handleNext}
          disabled={
            isAudioPlaying ||
            (!showResult &&
              arrangedWords.length !== currentWordSet?.word.length)
          }
        >
          <Text style={styles.buttonText}>
            {isAudioPlaying
              ? "..."
              : showResult
              ? currentWordSetIndex < (currentLatihan.words?.length || 0) - 1
                ? "Lanjut"
                : isLast
                ? "Selesai"
                : "Lanjut"
              : "Kirim"}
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
    fontSize: Sizes.medium,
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
  instruction: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: "rgba(255, 255, 255, 0.85)",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
  },
  wordSetContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: Sizes.fixMedium,
    borderRadius: Sizes.fixMedium,
    marginBottom: Sizes.fixMedium,
  },
  wordSetTitle: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    marginBottom: Sizes.fixMedium,
  },
  arrangedWordsContainer: {
    width: "100%",
    marginBottom: Sizes.fixLarge,
  },
  arrangedWordsLabel: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
    textAlign: "center",
  },
  arrangedWordsArea: {
    minHeight: 60,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: Sizes.fixSmall,
    padding: Sizes.fixSmall,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: Sizes.fixSmall,
  },
  emptyAreaText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall,
    fontStyle: "italic",
  },
  availableWordsContainer: {
    width: "100%",
    marginBottom: Sizes.fixMedium,
  },
  availableWordsLabel: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    marginBottom: Sizes.fixSmall,
    textAlign: "center",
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
  wordBoxText: {
    color: Colors.Black,
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  correctWordBox: {
    backgroundColor: "#4CAF50",
  },
  wrongWordBox: {
    backgroundColor: "#F44336",
  },
  disabledWordBox: {
    opacity: 0.5,
  },
  resultContainer: {
    alignItems: "center",
    marginTop: Sizes.fixMedium,
    padding: Sizes.fixMedium,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: Sizes.fixSmall,
  },
  resultText: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    marginBottom: Sizes.fixSmall,
  },
  correctResultText: {
    color: "#4CAF50",
  },
  wrongResultText: {
    color: "#F44336",
  },
  correctAnswerText: {
    fontSize: Sizes.xSmall / 1.2,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    textAlign: "center",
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
  audioPlayingText: {
    fontSize: Sizes.xSmall / 1.4,
    fontFamily: "Sniglet-Regular",
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginTop: Sizes.fixSmall,
    fontStyle: "italic",
  },
});
