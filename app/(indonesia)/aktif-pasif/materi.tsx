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
        <Text style={styles.title}>Kalimat Aktif dan Pasif</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.description}>
            Kata kerja ialah kata yang menyatakan suatu keadaan, proses, atau
            kegiatan.{"\n"}
            {"\n"}
            Dalam kalimat, kata kerja menduduki posisi predikat (P).{"\n"}
            {"\n"}
            Jenis kata kerja dibedakan menjadi dua, yaitu:{"\n"}
            1. Kata kerja aktif{"\n"}
            2. Kata kerja pasif{"\n"}
            {"\n"}
            1. Kalimat Aktif{"\n"}
            {"\n"}
            Kalimat aktif adalah kalimat yang subjeknya melakukan perbuatan atau
            tindakan.{"\n"}
            {"\n"}
            Ciri kalimat aktif adalah subjek melakukan tindakan, kata kerja
            tidak berimbuhan me-.{"\n"}
            {"\n"}
            Contoh kata kerja aktif: melihat, menulis, membaca, membeli,
            mencuci, memotong dan lain-lain.{"\n"}
            {"\n"}
            Contoh kalimat aktif:{"\n"}
            1. Ibu membeli buah{"\n"}
            2. Adik mencuci baju{"\n"}
            3. Ayah menulis surat{"\n"}
            4. Kakak memotong kue{"\n"}
            {"\n"}
            Struktur kalimat aktif:{"\n"}
            1. Subjek (pelaku tindakan), contoh: Ibu{"\n"}
            2. Predikat (kata kerja), contoh: membeli{"\n"}
            3. Objek (benda atau kegiatan yang dikenai tindakan), contoh: buah
            {"\n"}
            {"\n"}
            2. Kalimat Pasif{"\n"}
            {"\n"}
            Kalimat pasif adalah kalimat yang subjeknya dikenai perbuatan atau
            tindakan.{"\n"}
            {"\n"}
            Ciri kalimat pasif adalah subjek dikenai tindakan, kata kerja
            berimbuhan di-.{"\n"}
            {"\n"}
            Contoh kata kerja pasif: dilihat, ditulis, dibaca, dibeli, dicuci
            dan lain-lain.{"\n"}
            {"\n"}
            Contoh kalimat pasif:{"\n"}
            1. Buah dibeli ibu{"\n"}
            2. Baju dicuci adik{"\n"}
            3. Surat ditulis ayah{"\n"}
            4. Kue dipotong kakak{"\n"}
            {"\n"}
            Struktur kalimat pasif:{"\n"}
            1. Subjek (pelaku tindakan), contoh: Buah{"\n"}
            2. Predikat (kata kerja), contoh: dibeli{"\n"}
            3. Objek (benda atau kegiatan yang dikenai tindakan), contoh: ibu
            {"\n"}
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
            router.push("/(indonesia)/aktif-pasif/video" as any);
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
