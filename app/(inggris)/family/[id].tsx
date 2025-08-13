import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useAudioPlayer } from "expo-audio";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { family } from "@/data/family";

export default function FamilyDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const currentId = parseInt(id as string);
  const currentFamily = family.find((member) => member.id === currentId);
  const currentAudio = family.find((member) => member.id === currentId)?.audio;
  const player = useAudioPlayer(currentAudio);

  if (!currentFamily) {
    router.replace("/(inggris)/english");
    return null;
  }

  const isFirst = currentId === 1;
  const isLast = currentId === family.length;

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
    currentId < family.length
      ? backgroundColors[currentId % backgroundColors.length]
      : Colors.Black;

  const handleNext = () => {
    if (!isLast) {
      router.push(`/(inggris)/family/${currentId + 1}` as any);
    } else {
      router.push("/(inggris)/family/quiz/drag" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.push(`/(inggris)/family/${currentId - 1}` as any);
    }
  };

  return (
    <Container style={[styles.container, { backgroundColor }]}>
      <ExitButton />
      <View style={styles.imageContainer}>
        <Image source={currentFamily.image} style={styles.image} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{currentFamily.title}</Text>
        <Text style={styles.pronunciation}>{currentFamily.pronounced}</Text>
      </View>

      <Text style={styles.translation}>{currentFamily.translation}</Text>

      <View style={styles.multiButtonContainer}>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => {
            player.seekTo(0);
            player.play();
          }}
        >
          <AntDesign name="sound" size={Sizes.xSmall} color="black" />
        </TouchableOpacity>

        <View style={styles.buttonContainer}>
          {!isFirst && (
            <Button
              title="Previous"
              textColor={Colors.White}
              style={[styles.button, { backgroundColor: previousPageColor }]}
              onPress={handlePrevious}
            />
          )}
          <Button
            title={isLast ? "Finish" : "Next"}
            textColor={Colors.White}
            style={[styles.button, { backgroundColor: nextPageColor }]}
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
    fontSize: Sizes.small,
    color: Colors.White,
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
    minHeight: 400,
    maxWidth: 300,
  },
  image: {
    width: Sizes.large,
    height: Sizes.large * 2.4,
    resizeMode: "contain",
  },
  textContainer: {
    alignItems: "center",
  },
  pronunciation: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-Regular",
    color: Colors.White,
    marginBottom: 10,
  },
  translation: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-Regular",

    color: Colors.White,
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
    gap: Sizes.fixSmall,
  },
  button: {
    paddingVertical: Sizes.fixSmall,
    borderRadius: Sizes.fixLarge,
    flex: 1,
    minWidth: 100,
  },
});
