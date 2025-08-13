import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useRouter } from "expo-router";
import { useEvent } from "expo";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";

const videoSource =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function VideoScreen() {
  const router = useRouter();
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.play();
  });

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  return (
    <Container style={styles.container}>
      <VideoView style={styles.video} player={player} allowsFullscreen={true} />
      <ScrollView>
        <Text style={styles.description}>
          Pengertian Kalimat Sederhana Kalimat sederhana adalah kalimat yang
          terdiri dari satu subjek (S) dan satu predikat (P), serta dapat
          ditambah objek (O), keterangan (K), atau pelengkap. Ciri-ciri Kalimat
          Sederhana: Memiliki satu gagasan utama. Terdiri dari satu pola S + P.
          Mengandung makna yang jelas. Menggunakan tanda baca yang benar (huruf
          kapital di awal dan tanda titik di akhir). Pola Kalimat Sederhana
          Beberapa pola kalimat sederhana, antara lain: S + P Contoh: Adik
          tidur. S + P + O Contoh: Ibu memasak nasi. S + P + K Contoh: Ayah
          bekerja di kantor. S + P + O + K Contoh: Budi membaca buku di
          perpustakaan.
        </Text>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          title={isPlaying ? "Pause" : "Play"}
          textColor={Colors.White}
          style={styles.buttonPlayer}
          onPress={() => {
            if (isPlaying) {
              player.pause();
            } else {
              player.play();
            }
          }}
        />
        <Button
          title="lanjut"
          textColor={Colors.White}
          onPress={() => router.push("/materi" as any)}
          style={styles.buttonNext}
        />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
  },
  video: {
    width: "100%",
    height: "auto",
    aspectRatio: 16 / 9,
    marginBottom: Sizes.fixMedium,
  },
  description: {
    fontSize: 24,
    textAlign: "justify",
    fontFamily: "Sniglet-Regular",
  },
  buttonContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonPlayer: {
    backgroundColor: Colors.Blue,
  },
  buttonNext: {
    backgroundColor: Colors.Green,
  },
});
