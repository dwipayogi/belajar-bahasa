import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import { useAudioPlayer } from "expo-audio";

import { ExitButton } from "@/components/ui/button";
import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { latihanData } from "@/data/aktif-pasif";
import { QuizResultHelper } from "@/utils/userSession";

export default function SusunScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [arrangedWords, setArrangedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [currentWordSetIndex, setCurrentWordSetIndex] = useState(0);

  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);

  const currentId = parseInt(id as string);
  const currentLatihan = latihanData.find(
    (latihan) => latihan.id === currentId
  );

  if (!currentLatihan || currentLatihan.type !== "susun") {
    router.replace("/(indonesia)/aktif-pasif/latihan/1" as any);
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === latihanData.length;

  const backgroundColors = [Colors.LightBlue, Colors.Purple, Colors.Pink, Colors.Orange, Colors.Yellow];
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

  useEffect(() => {
    if (currentLatihan.words && currentLatihan.words[currentWordSetIndex]) {
      const words = [...currentLatihan.words[currentWordSetIndex].word];
      setAvailableWords(words.sort(() => Math.random() - 0.5));
      setArrangedWords([]);
      setShowResult(false);
      nextQuestionPlayer.play();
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

    const userAnswer = arrangedWords.join(" ").toLowerCase();
    const correctAnswer = currentWordSet?.answer.toLowerCase();
    const isCorrect = userAnswer === correctAnswer;

    // Simpan hasil latihan menggunakan QuizResultHelper
    await QuizResultHelper.saveAndSyncQuizResult(
      "Indonesia",
      "Latihan",
      "Drag_n_Drop",
      "AktifPasif",
      currentId,
      isCorrect
    );

    if (isCorrect) {
      trueAnswerPlayer.play();
    } else {
      wrongAnswerPlayer.play();
    }

    setShowResult(true);
  };

  const handleNext = () => {
    if (showResult) {
      if (currentWordSetIndex < (currentLatihan.words?.length || 0) - 1) {
        setCurrentWordSetIndex((prev) => prev + 1);
      } else if (!isLast) {
        router.push(`/(indonesia)/aktif-pasif/latihan/${currentId + 1}` as any);
      } else {
        router.push("/(indonesia)/aktif-pasif/quiz" as any);
      }
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentWordSetIndex > 0) {
      setCurrentWordSetIndex((prev) => prev - 1);
    } else if (!isFirst) {
      router.push(`/(indonesia)/aktif-pasif/latihan/${currentId - 1}` as any);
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
      <Text style={styles.title}>Latihan</Text>
      <Text style={styles.instruction}>
        Klik kotak-kotak kata di bawah untuk menyusun kalimat.
      </Text>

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
              </View>
            )}
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {(currentWordSetIndex > 0 || !isFirst) && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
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
                showResult ||
                arrangedWords.length === currentWordSet?.word.length
                  ? 1
                  : 0.5,
            },
          ]}
          onPress={handleNext}
          disabled={
            !showResult && arrangedWords.length !== currentWordSet?.word.length
          }
        >
          <Text style={styles.buttonText}>
            {showResult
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
    fontSize: Sizes.xSmall,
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
});
