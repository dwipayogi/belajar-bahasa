import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useDynamicAudio } from "@/hooks/useAudioPlayer";

import Container from "@/components/container";
import { Button, ExitButton } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { numbers } from "@/data/number";

export default function NumberDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const currentId = parseInt(id as string);
  const currentNumber = numbers.find((num) => num.id === currentId);
  const currentAudio = numbers.find((num) => num.id === currentId)?.audio;
  const { playAudio } = useDynamicAudio(currentAudio);

  if (!currentNumber) {
    router.replace("/english/number");
    return null;
  }

  const isFirst = currentId === 0;
  const isLast = currentId === numbers.length - 1;

  const backgroundColors = [
    Colors.LightBlue,
    Colors.Purple,
    Colors.Green,
    Colors.Pink,
    Colors.Orange,
    Colors.Yellow,
  ];
  const backgroundColor = backgroundColors[currentId % backgroundColors.length];

  const previousPageColor =
    currentId > 0
      ? backgroundColors[(currentId - 1) % backgroundColors.length]
      : Colors.White;
  const nextPageColor =
    currentId < numbers.length - 1
      ? backgroundColors[(currentId + 1) % backgroundColors.length]
      : Colors.Black;

  const handleNext = () => {
    if (!isLast) {
      router.replace(`/english/number/${currentId + 1}` as any);
    } else {
      router.replace("/english/number/quiz/1" as any);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      router.replace(`/english/number/${currentId - 1}` as any);
    }
  };

  return (
    <Container style={{ flex: 1, backgroundColor }}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >
        <ExitButton />
        <Text style={styles.title}>{currentNumber.subtitle}</Text>
        <View style={styles.imageContainer}>
          {Array.from({ length: currentId }, (_, index) => (
            <Image
              key={index}
              source={currentNumber.image}
              style={styles.image}
            />
          ))}
          {currentId === 0 && (
            <View style={styles.zeroContainer}>
              <Text style={styles.zeroText}>∅</Text>
            </View>
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.subtitle}>{currentNumber.title}</Text>
          <Text style={styles.translation}>{currentNumber.translation}</Text>
        </View>

        <View style={styles.multiButtonContainer}>
          <TouchableOpacity style={styles.playButton} onPress={playAudio}>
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
              textColor={Colors.White}
              title={isLast ? "Finish" : "Next"}
              style={[styles.button, { backgroundColor: nextPageColor }]}
              onPress={handleNext}
            />
          </View>
        </View>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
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
    width: Sizes.medium * 1.2,
    height: Sizes.medium * 1.2,
    resizeMode: "contain",
    margin: Sizes.fixSmall,
  },
  imageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 420,
    maxWidth: "auto",
  },
  zeroContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  zeroText: {
    fontSize: Sizes.medium,
    color: Colors.White,
    fontFamily: "Sniglet-ExtraBold",
  },
  textContainer: {
    alignItems: "center",
    marginVertical: Sizes.fixMedium,
  },
  subtitle: {
    fontSize: Sizes.medium,
    fontFamily: "Sniglet-ExtraBold",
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
