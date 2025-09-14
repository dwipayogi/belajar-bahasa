import { View, Text, StyleSheet } from "react-native";
import { useVideoPlayer, VideoView, VideoPlayer } from "expo-video";
import { useRouter, useFocusEffect } from "expo-router";
import { useEvent } from "expo";
import { useCallback, useEffect, useRef } from "react";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { videoMateri } from "@/data/indo";

export default function VideoScreen() {
  const router = useRouter();
  const playerRef = useRef<VideoPlayer | null>(null);

  const aktifPasifVideo = videoMateri.find(
    (video) => video.title === "Kalimat Aktif dan Pasif"
  );

  if (!aktifPasifVideo) {
    return (
      <Container style={styles.container}>
        <Text style={styles.errorText}>
          Video Kalimat Aktif dan Pasif tidak ditemukan
        </Text>
        <Button
          title="Kembali"
          textColor={Colors.White}
          style={styles.buttonBack}
          onPress={() => router.back()}
        />
      </Container>
    );
  }

  const player = useVideoPlayer(aktifPasifVideo.source, (player) => {
    playerRef.current = player;
    player.loop = true;
    player.play();
  });

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  const safelyPauseVideo = useCallback(() => {
    try {
      if (playerRef.current && typeof playerRef.current.pause === "function") {
        playerRef.current.pause();
      }
    } catch (error) {
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        safelyPauseVideo();
      };
    }, [safelyPauseVideo])
  );

  useEffect(() => {
    return () => {
      safelyPauseVideo();
    };
  }, [safelyPauseVideo]);

  return (
    <Container style={styles.container}>
      <View>
        <Text style={styles.title}>{aktifPasifVideo.title}</Text>
        {aktifPasifVideo.source ? (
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
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Kembali"
          textColor={Colors.White}
          style={styles.buttonBack}
          onPress={() => router.back()}
        />
        {aktifPasifVideo.source && (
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
            router.push("/(indonesia)/aktif-pasif/latihan/1" as any);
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
  title: {
    fontSize: Sizes.small,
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
  errorText: {
    color: Colors.Red,
    fontSize: 18,
    marginBottom: Sizes.fixMedium,
    textAlign: "center",
  },
});
