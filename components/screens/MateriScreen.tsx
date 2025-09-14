import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

interface MateriTemplateProps {
  title: string;
  content: string;
  nextRoute: string;
}

export default function MateriTemplate({
  title,
  content,
  nextRoute,
}: MateriTemplateProps) {
  const router = useRouter();

  return (
    <Container style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.description}>{content}</Text>
        </ScrollView>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Kembali"
          textColor={Colors.White}
          style={styles.buttonBack}
          onPress={() => router.back()}
        />
        <Button
          title="Lanjut"
          textColor={Colors.White}
          onPress={() => {
            router.push(nextRoute as any);
          }}
          style={styles.buttonNext}
        />
      </View>
    </Container>
  );
}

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
