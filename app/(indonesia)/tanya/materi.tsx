import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

export default function MateriScreen() {
  const router = useRouter();

  return (
    <Container style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Kalimat Tanya</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.description}>
            Kalimat tanya adalah kalimat yang ingin mengetahui jawaban terhadap
            suatu masalah atau keadaan.
            {"\n"}
            {"\n"}
            Ciri kalimat tanya adalah kata tanya seperti "apa", "siapa", "di mana",
            "kapan", dan "mengapa".
            {"\n"}
            {"\n"}
            Kalimat tanya diakhiri dengan tanda tanya (?){"\n"}
            {"\n"}
            Contoh kalimat tanya:{"\n"}
            1. Apa yang kamu baca?{"\n"}
            2. Siapa yang datang kemarin?{"\n"}
            3. Di mana kamu meletakkan kunci?{"\n"}
            4. Kapan kita akan bertemu lagi?{"\n"}
            5. Mengapa kamu tidak mengerjakan tugas?{"\n"}
            {"\n"}
            Struktur kalimat tanya:{"\n"}
            1. Kata tanya (apa, siapa, di mana, kapan, mengapa, dsb){"\n"}
            2. Subjek (pelaku yang ditanya){"\n"}
            3. Predikat (kata kerja atau keadaan){"\n"}
          </Text>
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
            router.push("/(indonesia)/tanya/video" as any);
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
  buttonVideo: {
    backgroundColor: Colors.Blue,
  },
  buttonNext: {
    backgroundColor: Colors.Green,
  },
});
