import React, { memo, useCallback } from "react";
import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

interface TujuanProps {
  title?: string;
  imageSource?: any;
  buttonTitle?: string;
  navigationPath?: string;
  buttonColor?: string;
}

const Tujuan = memo(
  ({
    title = "Tujuan: Mengenal dan membuat kalimat sederhana.",
    imageSource = "",
    buttonTitle = "Mulai Belajar",
    navigationPath = "/(indonesia)/video/1",
    buttonColor = Colors.Green,
  }: TujuanProps) => {
    const router = useRouter();

    const handleNavigation = useCallback(() => {
      router.replace(navigationPath as any);
    }, [router, navigationPath]);

    return (
      <Container style={styles.container}>
        <ExitButton />
        {imageSource && (
          <Image
            source={imageSource}
            style={styles.image}
          />
        )}
        <Text style={styles.title}>{title}</Text>
        <Button
          title={buttonTitle}
          textColor={Colors.White}
          onPress={handleNavigation}
          style={[styles.button, { backgroundColor: buttonColor }]}
        />
      </Container>
    );
  }
);

Tujuan.displayName = "Tujuan";

export default Tujuan;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    padding: Sizes.fixLarge,
  },
  image: {
    resizeMode: "contain",
    width: Sizes.xxLarge,
    height: Sizes.xxLarge,
  },
  title: {
    fontSize: Sizes.small,
    fontFamily: "Sniglet-ExtraBold",
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
    width: "100%",
  },
  button: {
    marginTop: Sizes.fixLarge,
    width: "100%",
  },
});
