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

  // Get the ajakan video directly (first video in the array)
  const ajakanVideo = videoMateri.find(
    (video) => video.title === "Kalimat Ajakan"
  );

  // If ajakan video not found, show error
  if (!ajakanVideo) {
    return (
      <Container style={styles.container}>
        <Text style={styles.errorText}>
          Video Kalimat Ajakan tidak ditemukan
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

  const player = useVideoPlayer(ajakanVideo.source, (player) => {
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
      <View>
        <Text style={styles.title}>{ajakanVideo.title}</Text>
        {ajakanVideo.source ? (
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
        {ajakanVideo.source && (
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
            router.push("/(indonesia)/ajakan/latihan/1" as any);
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
  errorText: {
    color: Colors.Red,
    fontSize: 18,
    marginBottom: Sizes.fixMedium,
    textAlign: "center",
  },
});
