import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useVideoPlayer, VideoView, VideoPlayer } from "expo-video";
import { useRouter, useLocalSearchParams, useFocusEffect } from "expo-router";
import { useEvent } from "expo";
import { useCallback, useEffect, useRef } from "react";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { videoMateri } from "@/data/indo";

// Function to get description based on video ID
function getDescriptionForVideo(id: number): string {
  const descriptions: { [key: number]: string } = {
    1: "Kalimat ajakan adalah kalimat yang digunakan untuk mengajak orang lain melakukan sesuatu. Kalimat ini biasanya menggunakan kata 'ayo', 'mari', atau 'yuk'. Contoh: 'Ayo pergi ke sekolah!', 'Mari belajar bersama!', 'Yuk bermain di taman!'",
    2: "Kalimat perintah adalah kalimat yang digunakan untuk menyuruh atau meminta seseorang melakukan sesuatu. Kalimat ini biasanya menggunakan intonasi tinggi dan kata kerja dasar. Contoh: 'Tutup pintu!', 'Buka jendela!', 'Duduk di sini!'",
    3: "Kalimat tanya adalah kalimat yang digunakan untuk menanyakan sesuatu. Kalimat ini menggunakan kata tanya seperti apa, siapa, kapan, di mana, mengapa, dan bagaimana. Contoh: 'Apa yang kamu lakukan?', 'Siapa nama kamu?', 'Kapan kamu datang?'",
    4: "Kalimat aktif adalah kalimat yang subjeknya melakukan tindakan. Kalimat pasif adalah kalimat yang subjeknya dikenai tindakan. Contoh aktif: 'Ibu memasak nasi.' Contoh pasif: 'Nasi dimasak oleh ibu.'",
  };
  return descriptions[id] || "Deskripsi video akan segera tersedia.";
}

export default function VideoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const playerRef = useRef<VideoPlayer | null>(null);

  // Find the video data based on the ID
  const currentVideo = videoMateri.find(
    (video) => video.id === parseInt(id as string)
  );

  // If video not found, show error or redirect
  if (!currentVideo) {
    return (
      <Container style={styles.container}>
        <Text>Video tidak ditemukan</Text>
      </Container>
    );
  }

  const player = useVideoPlayer(currentVideo.source, (player) => {
    playerRef.current = player;
    player.loop = true;
    player.play();
  });

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  // Cleanup function to safely pause video
  const safelyPauseVideo = useCallback(() => {
    try {
      if (playerRef.current && typeof playerRef.current.pause === "function") {
        playerRef.current.pause();
      }
    } catch (error) {
      // Silently handle the error if player is already released
      console.log("Video player already released");
    }
  }, []);

  // Pause video when user navigates away from this screen
  useFocusEffect(
    useCallback(() => {
      return () => {
        safelyPauseVideo();
      };
    }, [safelyPauseVideo])
  );

  // Cleanup when component unmounts
  useEffect(() => {
    return () => {
      safelyPauseVideo();
    };
  }, [safelyPauseVideo]);

  return (
    <Container style={styles.container}>
      <Text style={styles.title}>{currentVideo.title}</Text>
      {currentVideo.source ? (
        <VideoView
          style={styles.video}
          player={player}
          allowsFullscreen={true}
        />
      ) : (
        <View style={[styles.video, styles.placeholderVideo]}>
          <Text style={styles.placeholderText}>Video akan segera hadir</Text>
        </View>
      )}
      <ScrollView style={styles.scrollView}>
        <Text style={styles.description}>
          {getDescriptionForVideo(currentVideo.id)}
        </Text>
      </ScrollView>
      <View style={styles.buttonContainer}>
        {currentVideo.id > 1 && (
          <Button
            title="Kembali"
            textColor={Colors.White}
            style={styles.buttonBack}
            onPress={() => {
              const prevVideoId = currentVideo.id - 1;
              router.push(`/video/${prevVideoId}` as any);
            }}
          />
        )}
        {currentVideo.source && (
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
        )}
        <Button
          title="Lanjut"
          textColor={Colors.White}
          onPress={() => {
            const nextVideoId = currentVideo.id + 1;
            const nextVideo = videoMateri.find(
              (video) => video.id === nextVideoId
            );

            if (nextVideo) {
              router.push(`/video/${nextVideoId}` as any);
            } else {
              router.push("/materi" as any);
            }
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
    justifyContent: "space-around",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: Sizes.fixMedium,
    fontFamily: "Sniglet-ExtraBold",
  },
  video: {
    width: "100%",
    height: "auto",
    aspectRatio: 16 / 9,
    marginBottom: Sizes.fixMedium,
  },
  placeholderVideo: {
    backgroundColor: Colors.Purple,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 18,
    color: Colors.White,
    fontFamily: "Sniglet-Regular",
  },
  scrollView: {
    flex: 1,
    width: "100%",
    paddingHorizontal: Sizes.fixMedium,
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
  buttonBack: {
    backgroundColor: Colors.Purple,
  },
  buttonPlayer: {
    backgroundColor: Colors.Blue,
  },
  buttonNext: {
    backgroundColor: Colors.Green,
  },
});
