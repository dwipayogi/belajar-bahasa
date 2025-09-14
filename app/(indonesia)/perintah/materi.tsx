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
        <Text style={styles.title}>Kalimat Perintah</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.description}>
            Kalimat perintah adalah adalah kalimat yang digunakan untuk menyuruh
            seseorang untuk melakukan sesuatu{"\n"}
            {"\n"}
            Ciri kalimat perintah adalah kata perintah biasanya berakhiran -lah,
            -kan, dan -i
            {"\n"}
            {"\n"}
            Kalimat perintah diakhiri dengan tanda seru (!){"\n"}
            {"\n"}
            Contoh kalimat perintah:{"\n"}
            1. Bacalah buku itu!{"\n"}
            2. Tolong ambilkan air minum!{"\n"}
            3. Kerjakan tugasmu sekarang juga!{"\n"}
            4. Dengarkan penjelasan gurumu!{"\n"}
            5. Datangi rumah nenek setiap minggu!{"\n"}
            {"\n"}
            Struktur kalimat perintah:{"\n"}
            1. Kata perintah (perintah yang diakhiri -lah, -kan, dan -i){"\n"}
            2. Objek (benda atau kegiatan yang diperintahkan){"\n"}
            3. Keterangan (tempat, waktu, cara, dsb) - opsional{"\n"}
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
            router.push("/(indonesia)/perintah/video" as any);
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
