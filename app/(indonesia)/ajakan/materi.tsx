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
            Kalimat ajakan adalah kalimat yang isinya mengajak orang lain untuk
            melakukan sesuatu tanpa memaksa{"\n"}
            {"\n"}
            Ciri kalimat ajakan biasanya disertai dengan kata "Ayo, Mari, Yuk"
            {"\n"}
            {"\n"}
            Kalimat ajakan biasanya diakhiri dengan tanda seru (!) atau titik
            (.){"\n"}{"\n"}
            Contoh kalimat ajakan:{"\n"}
            1. Ayo kita bermain bola!{"\n"}
            2. Mari kita belajar bersama.{"\n"}
            3. Yuk kita makan siang!{"\n"}
            4. Ayo kita menjaga kebersihan lingkungan.{"\n"}
            5. Mari kita menanam pohon di halaman sekolah.{"\n"}
            {"\n"}
            Struktur kalimat ajakan:{"\n"}
            1. Kata ajakan (Ayo, Mari, Yuk){"\n"}
            2. Subjek (kita, kalian, teman-teman){"\n"}
            3. Predikat (kata kerja yang mengajak){"\n"}
            4. Objek (benda atau kegiatan yang diajak){"\n"}
            5. Keterangan (tempat, waktu, cara, dsb) - opsional{"\n"}{" "}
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
