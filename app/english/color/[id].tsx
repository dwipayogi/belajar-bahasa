import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useDynamicAudio } from "@/hooks/useAudioPlayer";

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
  const currentAudio = colors.find((color) => color.id === currentId)?.audio;
  const { player, playAudio, stopAudio } = useDynamicAudio(currentAudio);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  if (!currentColor) {
    router.replace("/english/color");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === colors.length;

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
      case "purple":
        return Colors.Purple;
      case "pink":
        return Colors.Pink;
      case "orange":
        return Colors.Orange;
      case "white":
        return Colors.Black;
      case "black":
        return Colors.White;

      default:
        return Colors.LightBlue;
    }
  };

  const backgroundColor = getBackgroundColor(currentColor.title);

  const previousColor = colors.find((c) => c.id === currentId - 1);
  const nextColor = colors.find((c) => c.id === currentId + 1);

  const previousPageColor = previousColor
    ? getBackgroundColor(previousColor.title)
    : Colors.White;
  const nextPageColor = nextColor
    ? getBackgroundColor(nextColor.title)
    : isLast
    ? Colors.Green // Change background color of "Finish" button to green
    : Colors.Black;

  const handleNext = () => {
    if (!isLast) {
      router.replace(`/english/color/${currentId + 1}` as any);
    } else {
      router.replace("/english/color/quiz/fill" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.replace(`/english/color/${currentId - 1}` as any);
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
        <Text
          style={[
            styles.colorName,
            {
              color:
                currentColor.title.toLowerCase() === "black"
                  ? Colors.Black
                  : Colors.White,
            },
          ]}
        >
          {currentColor.title}
        </Text>
      </View>

      <Text
        style={[
          styles.translation,
          {
            color:
              currentColor.title.toLowerCase() === "black"
                ? Colors.Black
                : Colors.White,
          },
        ]}
      >
        {currentColor.translation}
      </Text>

      <View style={styles.multiButtonContainer}>
        <TouchableOpacity style={styles.playButton} onPress={playAudio}>
          <AntDesign name="sound" size={Sizes.xSmall} color="black" />
        </TouchableOpacity>

        <View style={styles.buttonContainer}>
          {!isFirst && (
            <Button
              title="Previous"
              textColor={
                nextPageColor === Colors.White ? Colors.White : Colors.Black
              }
              style={[styles.button, { backgroundColor: previousPageColor }]}
              onPress={handlePrevious}
            />
          )}
          <Button
            title={isLast ? "Finish" : "Next"}
            style={[styles.button, { backgroundColor: nextPageColor }]}
            textColor={
              nextPageColor === Colors.White ? Colors.Black : Colors.White
            }
            onPress={handleNext}
          />
        </View>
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
  translation: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",
    textAlign: "center",
  },
  multiButtonContainer: {
    flexDirection: "column",
    alignItems: "flex-end",
    gap: Sizes.fixSmall,
    width: "100%",
  },
  playButton: {
    backgroundColor: Colors.White,
    padding: Sizes.fixSmall,
    borderRadius: Sizes.fixLarge,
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
