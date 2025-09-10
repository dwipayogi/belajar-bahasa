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
        <Text style={styles.title}>Kalimat Ajakan</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.description}>
            Kalimat ajakan adalah kalimat yang digunakan untuk mengajak orang
            lain melakukan sesuatu. Kalimat ini biasanya menggunakan kata 'ayo',
            'mari', atau 'yuk'. • Menggunakan kata ajakan seperti 'ayo', 'mari',
            'yuk', 'ayuk', 'marilah'{"\n"}• Bertujuan untuk mengajak atau
            mengundang orang lain
            {"\n"}• Biasanya diakhiri dengan tanda seru (!) atau titik (.) • Ayo
            pergi ke sekolah!{"\n"}• Mari belajar bersama!{"\n"}• Yuk bermain di
            taman!{"\n"}• Marilah kita jaga kebersihan lingkungan!
            {"\n"}• Ayo kita bantu ibu membersihkan rumah! 1. Kata ajakan + kata
            kerja + objek/keterangan{"\n"}
            2. Kata ajakan + subjek + kata kerja + objek/keterangan{"\n"}
            {"\n"}
            Contoh:{"\n"}• Ayo bermain (kata ajakan + kata kerja){"\n"}• Mari
            kita belajar (kata ajakan + subjek + kata kerja)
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
            router.push("/(indonesia)/ajakan/video" as any);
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
    fontSize: 28,
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
    fontFamily: "Sniglet-ExtraBold",
  },
  subTitle: {
    fontSize: 22,
    fontFamily: "Sniglet-ExtraBold",
    marginTop: Sizes.fixMedium,
    marginBottom: Sizes.fixSmall,
    color: Colors.Purple,
  },
  scrollView: {
    flex: 1,
    width: "100%",
  },
  description: {
    fontSize: 18,
    textAlign: "justify",
    fontFamily: "Sniglet-Regular",
    lineHeight: 26,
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
