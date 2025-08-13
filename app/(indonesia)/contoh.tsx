import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { useState } from "react";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function ContohScreen() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const examples = [
    {
      text: "Aku bermain bola",
      image: require("@/assets/images/person/guru-2.svg"),
    },
    {
      text: "Ayah membaca koran",
      image: require("@/assets/images/person/guru-2.svg"),
    },
    {
      text: "Ibu mencuci piring",
      image: require("@/assets/images/person/guru-2.svg"),
    },
  ];

  return (
    <Container style={styles.container}>
      <ExitButton />
      {examples.map((example, index) => (
        <View
          key={index}
          style={{ alignItems: "center", marginBottom: Sizes.fixLarge }}
        >
          <TouchableOpacity
            onPress={() =>
              setSelectedImage(selectedImage === index ? null : index)
            }
          >
            <Image style={styles.image} source={example.image} />
          </TouchableOpacity>
          {selectedImage === index && (
            <Text style={styles.text}>{example.text}</Text>
          )}
        </View>
      ))}
      <Button
        style={styles.button}
        textColor={Colors.White}
        title="Selesai"
        onPress={() => router.push("/(indonesia)/latihan/1")}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
  },
  image: {
    width: Sizes.large,
    height: Sizes.large,
    resizeMode: "contain",
  },
  text: {
    fontSize: Sizes.xSmall,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
  },
  button: {
    backgroundColor: Colors.Green,
    marginVertical: Sizes.fixSmall,
    width: "100%",
  },
});
