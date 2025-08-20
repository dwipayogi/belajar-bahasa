import { useState, useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  Draggable,
  Droppable,
  DropProvider,
} from "react-native-reanimated-dnd";
import { useRouter } from "expo-router";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { UserSessionManager } from "@/utils/userSession";
import { ColorItem, matchingColors } from "@/data/color";

interface MatchedPairs {
  [key: string]: string;
}

interface DroppedPairs {
  [key: string]: string;
}

export default function ColorMatchingGame() {
  const router = useRouter();
  const [droppedPairs, setDroppedPairs] = useState<DroppedPairs>({});
  const [validatedPairs, setValidatedPairs] = useState<MatchedPairs>({});
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [usedItems, setUsedItems] = useState<Set<string>>(new Set());

  const nextQuestionAudio = require("@/assets/audios/next-question.mp3");
  const nextQuestionPlayer = useAudioPlayer(nextQuestionAudio);

  const shuffleArray = (array: ColorItem[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const [colors] = useState(() => shuffleArray(matchingColors));
  const [dropTargets] = useState(() => shuffleArray([...matchingColors]));

  const handleDrop = (data: ColorItem, targetId: string) => {
    const previousTarget = Object.keys(droppedPairs).find(
      (key) => droppedPairs[key] === data.id
    );

    if (droppedPairs[targetId]) {
      setUsedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(droppedPairs[targetId]);
        return newSet;
      });
    }

    if (previousTarget) {
      setDroppedPairs((prev) => {
        const newPairs = { ...prev };
        delete newPairs[previousTarget];
        return newPairs;
      });
    }

    setDroppedPairs((prev) => ({ ...prev, [targetId]: data.id }));
    setUsedItems((prev) => new Set(prev).add(data.id));
  };
  const handleSubmit = async () => {
    if (!isSubmitted) {
      let correctCount = 0;
      const newValidatedPairs: MatchedPairs = {};

      Object.entries(droppedPairs).forEach(([targetId, droppedColorId]) => {
        if (targetId === droppedColorId) {
          correctCount++;
          newValidatedPairs[targetId] = droppedColorId;
        }
      });

      setValidatedPairs(newValidatedPairs);
      setScore(correctCount);
      setIsSubmitted(true);
    } else {
      try {
        // Simpan hasil drag quiz untuk setiap color
        const entries = Object.entries(droppedPairs);
        for (let i = 0; i < entries.length; i++) {
          const [targetId, droppedColorId] = entries[i];
          const isCorrect = targetId === droppedColorId;

          await UserSessionManager.saveQuizResult({
            questionId: i + 1,
            questionType: "color",
            language: "English",
            isCorrect,
            timestamp: new Date().toISOString(),
            userAnswer: droppedColorId,
            correctAnswer: targetId,
          });
        }

        // Update question type untuk menandai color drag quiz selesai
        await UserSessionManager.updateQuestionType("color");
      } catch (error) {
        console.error("Error saving final scores:", error);
      }

      router.push("/finish" as any);
    }
  };

  useEffect(() => {
    nextQuestionPlayer.play();
  }, []);

  const isAllColorsDropped = () => {
    return Object.keys(droppedPairs).length === colors.length;
  };

  const getWrongColor = (colorId: string) => {
    return colors.find((color) => color.id === colorId);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <DropProvider>
        <Container style={styles.content}>
          <ExitButton />
          <Text style={styles.pageTitle}>Quiz</Text>
          <Text style={styles.subtitle}>Cocokkan warna dengan teks</Text>

          <View style={styles.gameContainer}>
            <View style={styles.draggableSection}>
              <Text style={styles.sectionTitle}>Seret Warna</Text>
              {colors
                .filter((colorItem) => !usedItems.has(colorItem.id))
                .map((colorItem) => (
                  <Draggable key={colorItem.id} data={colorItem}>
                    <View
                      style={[
                        styles.colorBox,
                        { backgroundColor: colorItem.backgroundColor },
                      ]}
                    ></View>
                  </Draggable>
                ))}

              {usedItems.size === colors.length && (
                <Text style={styles.emptyMessage}>
                  Semua warna telah diletakkan!
                </Text>
              )}
            </View>

            <View style={styles.droppableSection}>
              <Text style={styles.sectionTitle}>Letakkan Disini</Text>
              {dropTargets.map((colorItem) => (
                <Droppable
                  key={`drop-${colorItem.id}`}
                  onDrop={(data) => handleDrop(data as ColorItem, colorItem.id)}
                  activeStyle={styles.dropZoneActive}
                  style={styles.droppable}
                >
                  <View
                    style={[
                      styles.dropZone,
                      droppedPairs[colorItem.id] &&
                        !isSubmitted && {
                          backgroundColor:
                            getWrongColor(droppedPairs[colorItem.id])
                              ?.backgroundColor + "60",
                          borderColor: getWrongColor(droppedPairs[colorItem.id])
                            ?.backgroundColor,
                          borderStyle: "solid",
                        },
                      isSubmitted &&
                        droppedPairs[colorItem.id] && {
                          backgroundColor:
                            getWrongColor(droppedPairs[colorItem.id])
                              ?.backgroundColor + "60",
                          borderColor: validatedPairs[colorItem.id]
                            ? Colors.Green
                            : Colors.Red,
                          borderWidth: 3,
                          borderStyle: "solid",
                        },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dropZoneText,
                        validatedPairs[colorItem.id] && styles.matchedText,
                        droppedPairs[colorItem.id] &&
                          !validatedPairs[colorItem.id] &&
                          styles.droppedText,
                      ]}
                    >
                      {colorItem.name}
                    </Text>
                  </View>
                </Droppable>
              ))}
            </View>
          </View>

          {isSubmitted && (
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>
                Benar: {score} | Salah: {colors.length - score}
              </Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <Button
              title={isSubmitted ? "Finish" : "Check Answers"}
              textColor={Colors.White}
              style={[
                styles.button,
                {
                  backgroundColor: Colors.Black,
                  opacity: isAllColorsDropped() ? 1 : 0.5,
                },
              ]}
              onPress={handleSubmit}
              disabled={!isAllColorsDropped()}
            />
          </View>
        </Container>
      </DropProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Sizes.fixMedium,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: Colors.White,
  },
  pageTitle: {
    fontFamily: "Sniglet-ExtraBold",
    fontSize: Sizes.small,
    textAlign: "center",
    color: Colors.Black,
  },
  subtitle: {
    fontFamily: "Sniglet-Regular",
    fontSize: Sizes.xSmall / 1.2,
    textAlign: "center",
    color: Colors.Black,
    marginBottom: Sizes.fixSmall,
    opacity: 0.8,
  },
  gameContainer: {
    flexDirection: "row",
    flex: 1,
    gap: Sizes.fixLarge,
    width: "100%",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: Colors.Black,
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    marginBottom: Sizes.fixLarge,
    textAlign: "center",
  },
  draggableSection: {
    flex: 1,
    alignItems: "center",
  },
  droppableSection: {
    flex: 1,
    alignItems: "center",
  },
  colorBox: {
    width: Sizes.medium,
    height: Sizes.medium,
    borderRadius: Sizes.fixMedium,
    marginBottom: Sizes.fixMedium,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  droppable: {
    marginBottom: Sizes.fixMedium,
    overflow: "hidden",
    borderRadius: Sizes.fixMedium,
  },
  dropZone: {
    width: Sizes.large,
    height: Sizes.medium,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.Black,
    borderRadius: Sizes.fixMedium,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  dropZoneActive: {
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    borderStyle: "solid",
    transform: [{ scale: 1.05 }],
  },
  dropZoneText: {
    color: Colors.Black,
    fontSize: Sizes.xSmall / 1.2,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  matchedText: {
    color: Colors.White,
    fontFamily: "Sniglet-ExtraBold",
  },
  droppedText: {
    color: Colors.Black,
    fontFamily: "Sniglet-Regular",
  },
  emptyMessage: {
    color: Colors.Black,
    fontSize: Sizes.xSmall / 1.4,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
    marginTop: Sizes.fixLarge,
    opacity: 0.7,
  },
  scoreContainer: {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    borderRadius: Sizes.fixMedium,
    paddingVertical: Sizes.fixMedium,
    paddingHorizontal: Sizes.fixLarge,
    marginVertical: Sizes.fixMedium,
  },
  scoreText: {
    color: Colors.Black,
    fontSize: Sizes.xSmall / 1.1,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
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
});
