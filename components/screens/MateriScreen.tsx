import React, { memo, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { ExitButton, Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

interface MateriTemplateProps {
  title: string;
  content: string;
  nextRoute: string;
}

const MateriTemplate = memo(
  ({ title, content, nextRoute }: MateriTemplateProps) => {
    const router = useRouter();

    const handleBack = useCallback(() => {
      router.back();
    }, [router]);

    const handleNext = useCallback(() => {
      router.push(nextRoute as any);
    }, [router, nextRoute]);

    return (
      <Container style={styles.container}>
        <ExitButton />
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{title}</Text>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
          >
            <Text style={styles.description}>{content}</Text>
          </ScrollView>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Kembali"
            textColor={Colors.White}
            style={styles.buttonBack}
            onPress={handleBack}
          />
          <Button
            title="Lanjut"
            textColor={Colors.White}
            onPress={handleNext}
            style={styles.buttonNext}
          />
        </View>
      </Container>
    );
  }
);

MateriTemplate.displayName = "MateriTemplate";

export default MateriTemplate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  contentContainer: {
    flex: 1,
    width: "100%",
    paddingHorizontal: Sizes.fixMedium,
  },
  title: {
    fontSize: Sizes.small,
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
    fontFamily: "Sniglet-ExtraBold",
  },
  scrollView: {
    flex: 1,
    width: "100%",
  },
  description: {
    fontSize: Sizes.xSmall,
    textAlign: "justify",
    fontFamily: "Sniglet-Regular",
    marginBottom: Sizes.fixSmall,
  },
  buttonContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Sizes.fixMedium,
  },
  buttonBack: {
    backgroundColor: Colors.Purple,
  },
  buttonNext: {
    backgroundColor: Colors.Green,
  },
});
