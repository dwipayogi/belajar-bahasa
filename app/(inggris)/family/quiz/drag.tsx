import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  Draggable,
  Droppable,
  DropProvider,
} from "react-native-reanimated-dnd";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { familyDragQuiz } from "@/data/family";
import { UserSessionManager } from "@/utils/userSession";

interface PersonItem {
  id: string;
  name: string;
  image: any;
}

interface DroppedPairs {
  [key: string]: string;
}

interface MatchedPairs {
  [key: string]: string;
}

export default function PersonMatchingGame() {
  const router = useRouter();
  const [droppedPairs, setDroppedPairs] = useState<DroppedPairs>({});
  const [validatedPairs, setValidatedPairs] = useState<MatchedPairs>({});
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [usedItems, setUsedItems] = useState<Set<string>>(new Set());

  const shuffleArray = (array: PersonItem[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const [people] = useState(() => shuffleArray(familyDragQuiz));
  const [dropTargets] = useState(() => shuffleArray([...familyDragQuiz]));

  const handleDrop = (data: PersonItem, targetId: string) => {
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

      Object.entries(droppedPairs).forEach(([targetId, droppedPersonId]) => {
        if (targetId === droppedPersonId) {
          correctCount++;
          newValidatedPairs[targetId] = droppedPersonId;
        }
      });

      setValidatedPairs(newValidatedPairs);
      setScore(correctCount);
      setIsSubmitted(true);
    } else {
      try {
        // Simpan hasil drag quiz untuk setiap item
        const entries = Object.entries(droppedPairs);
        for (let i = 0; i < entries.length; i++) {
          const [targetId, droppedPersonId] = entries[i];
          const isCorrect = targetId === droppedPersonId;

          await UserSessionManager.saveQuizResult({
            questionId: i + 1,
            questionType: "family",
            language: "English",
            isCorrect,
            timestamp: new Date().toISOString(),
            userAnswer: droppedPersonId,
            correctAnswer: targetId,
          });
        }

        // Update question type
        await UserSessionManager.updateQuestionType("family");
      } catch (error) {
        console.error("Error saving family drag quiz scores:", error);
      }

      router.push("/(inggris)/family/quiz/listening" as any);
    }
  };

  const isAllPersonDropped = () => {
    return Object.keys(droppedPairs).length === people.length;
  };

  const getPersonById = (personId: string) => {
    return people.find((person) => person.id === personId);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <DropProvider>
        <Container style={styles.content}>
          <ExitButton />
          <Text style={styles.pageTitle}>Quiz</Text>
          <Text style={styles.subtitle}>Cocokkan gambar dengan teks</Text>

          <View style={styles.gameContainer}>
            <View style={styles.draggableSection}>
              <Text style={styles.sectionTitle}>Seret Gambar</Text>
              {people
                .filter((personItem) => !usedItems.has(personItem.id))
                .map((personItem) => (
                  <Draggable key={personItem.id} data={personItem}>
                    <View style={styles.personBox}>
                      <Image
                        source={personItem.image}
                        style={styles.personImage}
                        resizeMode="contain"
                      />
                    </View>
                  </Draggable>
                ))}

              {usedItems.size === people.length && (
                <Text style={styles.emptyMessage}>
                  Semua gambar telah diletakkan!
                </Text>
              )}
            </View>

            <View style={styles.droppableSection}>
              <Text style={styles.sectionTitle}>Letakkan Disini</Text>
              {dropTargets.map((personItem) => (
                <Droppable
                  key={`drop-${personItem.id}`}
                  onDrop={(data) =>
                    handleDrop(data as PersonItem, personItem.id)
                  }
                  activeStyle={styles.dropZoneActive}
                  style={styles.droppable}
                >
                  <View
                    style={[
                      styles.dropZone,
                      droppedPairs[personItem.id] &&
                        !isSubmitted && {
                          backgroundColor: "rgba(34, 197, 94, 0.2)",
                          borderColor: "#22C55E",
                          borderStyle: "solid",
                        },
                      isSubmitted &&
                        droppedPairs[personItem.id] && {
                          backgroundColor: validatedPairs[personItem.id]
                            ? Colors.Green
                            : "rgba(239, 68, 68, 0.2)",
                          borderColor: validatedPairs[personItem.id]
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
                        validatedPairs[personItem.id] && styles.matchedText,
                        droppedPairs[personItem.id] &&
                          !validatedPairs[personItem.id] &&
                          isSubmitted &&
                          styles.incorrectText,
                      ]}
                    >
                      {personItem.name}
                    </Text>
                    {droppedPairs[personItem.id] && (
                      <View style={styles.droppedPersonContainer}>
                        <Image
                          source={
                            getPersonById(droppedPairs[personItem.id])?.image
                          }
                          style={styles.droppedPersonImage}
                          resizeMode="contain"
                        />
                      </View>
                    )}
                  </View>
                </Droppable>
              ))}
            </View>
          </View>

          {isSubmitted && (
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>
                Benar: {score} | Salah: {people.length - score}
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
                  opacity: isAllPersonDropped() ? 1 : 0.5,
                },
              ]}
              onPress={handleSubmit}
              disabled={!isAllPersonDropped()}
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
  personBox: {
    width: 120,
    height: 120,
    borderRadius: 16,
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 2,
    borderColor: Colors.Black,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  personImage: {
    width: 100,
    height: 100,
  },
  droppedPersonContainer: {
    width: 72,
    height: 72,
    borderRadius: 17.5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#333",
  },
  droppedPersonImage: {
    width: 30,
    height: 30,
  },
  droppable: {
    marginBottom: 15,
    overflow: "hidden",
    borderRadius: 16,
  },
  dropZone: {
    width: 120,
    height: 120,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.Black,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  dropZoneActive: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderStyle: "solid",
    transform: [{ scale: 1.05 }],
  },
  dropZoneText: {
    fontSize: Sizes.xSmall / 1.8,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  matchedText: {
    color: Colors.White,
  },
  incorrectText: {
    color: Colors.Black,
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
