import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

import Container from "@/components/container";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { latihanData } from "@/data/indo";

export default function LatihanScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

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
    if (!isLast) {
      router.push(`/(indonesia)/latihan/${currentId + 1}` as any);
    } else {
      // Go back to materi when finished
      router.push("/(indonesia)/quiz" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(indonesia)/latihan/${currentId - 1}` as any);
    }
  };

  const renderContent = () => {
    if (currentLatihan.type === "pilihan") {
      return (
        <View style={styles.contentContainer}>
          <Text style={styles.question}>{currentLatihan.question}</Text>
          <View style={styles.optionsContainer}>
            {currentLatihan.options?.map((option) => (
              <TouchableOpacity key={option.id} style={styles.answerButton}>
                <Text style={styles.answerButtonText}>{option.text}</Text>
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
          <Text style={styles.buttonText}>{isLast ? "Selesai" : "Next"}</Text>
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
  answerButtonText: {
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    fontSize: Sizes.xSmall,
    textAlign: "center",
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
