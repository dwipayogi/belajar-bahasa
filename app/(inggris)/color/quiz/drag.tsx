import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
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

interface ColorItem {
  id: string;
  color: string;
  name: string;
  backgroundColor: string;
}

interface MatchedPairs {
  [key: string]: string;
}

interface DroppedPairs {
  [key: string]: string; // targetId -> droppedColorId
}

export default function ColorMatchingGame() {
  const router = useRouter();
  const [droppedPairs, setDroppedPairs] = useState<DroppedPairs>({});
  const [validatedPairs, setValidatedPairs] = useState<MatchedPairs>({});
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [usedItems, setUsedItems] = useState<Set<string>>(new Set()); // Track used items

  const colors: ColorItem[] = [
    { id: "red", color: "#FF0000", name: "RED", backgroundColor: "#FF0000" },
    {
      id: "yellow",
      color: "#FFFF00",
      name: "YELLOW",
      backgroundColor: "#FFFF00",
    },
    {
      id: "green",
      color: "#00FF00",
      name: "GREEN",
      backgroundColor: "#00FF00",
    },
    { id: "blue", color: "#0000FF", name: "BLUE", backgroundColor: "#0000FF" },
  ];

  const handleDrop = (data: ColorItem, targetId: string) => {
    // Check if this item is already used elsewhere
    const previousTarget = Object.keys(droppedPairs).find(
      (key) => droppedPairs[key] === data.id
    );

    // If target already has an item, remove it from used items
    if (droppedPairs[targetId]) {
      setUsedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(droppedPairs[targetId]);
        return newSet;
      });
    }

    // If this item was used elsewhere, remove it from that location
    if (previousTarget) {
      setDroppedPairs((prev) => {
        const newPairs = { ...prev };
        delete newPairs[previousTarget];
        return newPairs;
      });
    }

    // Add the item to new location
    setDroppedPairs((prev) => ({ ...prev, [targetId]: data.id }));
    setUsedItems((prev) => new Set(prev).add(data.id));
  };
  const handleSubmit = () => {
    if (!isSubmitted) {
      // First click - check answers
      let correctCount = 0;
      const newValidatedPairs: MatchedPairs = {};

      // Check each dropped pair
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
      // Second click - finish and go to home
      router.push("/english" as any);
    }
  };

  const resetGame = () => {
    setDroppedPairs({});
    setValidatedPairs({});
    setUsedItems(new Set());
    setScore(0);
    setIsSubmitted(false);
  };

  // Check if all colors are dropped
  const isAllColorsDropped = () => {
    return Object.keys(droppedPairs).length === colors.length;
  };

  // Function to get wrong color by ID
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
            {/* Draggable Colors - Left Side */}
            <View style={styles.draggableSection}>
              <Text style={styles.sectionTitle}>Seret Warna</Text>
              {colors
                .filter((colorItem) => !usedItems.has(colorItem.id)) // Hide used items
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

              {/* Show empty message when all items are used */}
              {usedItems.size === colors.length && (
                <Text style={styles.emptyMessage}>
                  Semua warna telah diletakkan!
                </Text>
              )}
            </View>

            {/* Droppable Text Zones - Right Side */}
            <View style={styles.droppableSection}>
              <Text style={styles.sectionTitle}>Letakkan Disini</Text>
              {colors.map((colorItem) => (
                <Droppable
                  key={`drop-${colorItem.id}`}
                  onDrop={(data) => handleDrop(data as ColorItem, colorItem.id)}
                  activeStyle={styles.dropZoneActive}
                  style={styles.droppable}
                >
                  <View
                    style={[
                      styles.dropZone,
                      // Show dropped color background (not validated yet)
                      droppedPairs[colorItem.id] &&
                        !isSubmitted && {
                          backgroundColor:
                            getWrongColor(droppedPairs[colorItem.id])
                              ?.backgroundColor + "60", // Light transparency
                          borderColor: getWrongColor(droppedPairs[colorItem.id])
                            ?.backgroundColor,
                          borderStyle: "solid",
                        },
                      // Show validation results after submission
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
