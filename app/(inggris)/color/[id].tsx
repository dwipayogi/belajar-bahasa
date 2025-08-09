import { Text, StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { colors } from "@/data/color";

export default function ColorDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const currentId = parseInt(id as string);
  const currentColor = colors.find((color) => color.id === currentId);

  // If color not found, redirect to colors list
  if (!currentColor) {
    router.replace("/(inggris)/colors");
    return null;
  }

  const isFirst = currentId === 1; // colors start from id 1
  const isLast = currentId === colors.length;

  // Background colors that correspond to actual colors
  const getBackgroundColor = (colorName: string) => {
    switch (colorName.toLowerCase()) {
      case "red":
        return Colors.Red;
      case "blue":
        return Colors.Blue;
      case "green":
        return Colors.Green;
      case "yellow":
        return Colors.Yellow;
      default:
        return Colors.LightBlue;
    }
  };

  const backgroundColor = getBackgroundColor(currentColor.title);

  // Get previous and next page colors
  const previousColor = colors.find((c) => c.id === currentId - 1);
  const nextColor = colors.find((c) => c.id === currentId + 1);

  const previousPageColor = previousColor
    ? getBackgroundColor(previousColor.title)
    : Colors.White;
  const nextPageColor = nextColor
    ? getBackgroundColor(nextColor.title)
    : Colors.Black;

  const handleNext = () => {
    if (!isLast) {
      router.push(`/(inggris)/color/${currentId + 1}` as any);
    } else {
      router.push("/(inggris)/color/quiz/fill" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(inggris)/color/${currentId - 1}` as any);
    }
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <Text style={styles.title}> </Text>

      <View style={styles.imageContainer}>
        <Image source={currentColor.image} style={styles.image} />
      </View>

      <View style={styles.colorDisplay}>
        <Text style={styles.colorName}>{currentColor.title}</Text>
      </View>

      <View style={styles.buttonContainer}>
        {!isFirst && (
          <Button
            title="Previous"
            style={[styles.button, { backgroundColor: previousPageColor }]}
            onPress={handlePrevious}
          />
        )}
        <Button
          title={isLast ? "Finish" : "Next"}
          style={[styles.button, { backgroundColor: nextPageColor }]}
          onPress={handleNext}
        />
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
    fontSize: 80,
    color: Colors.White,
    fontWeight: "bold",
    marginBottom: Sizes.fixMedium,
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  colorDisplay: {
    alignItems: "center",
    marginVertical: Sizes.fixMedium,
  },
  colorName: {
    fontSize: Sizes.medium,
    fontFamily: "Sniglet-ExtraBold",
    color: Colors.White,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: Sizes.fixMedium,
  },
  button: {
    paddingVertical: Sizes.fixSmall,
    borderRadius: Sizes.fixLarge,
    flex: 1,
    minWidth: 100,
  },
});
