import React, { memo, useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { VideoView } from "expo-video";
import { useRouter } from "expo-router";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Colors } from "@/constants/Colors";
import Sizes from "@/constants/Sizes";
import { videoMateri } from "@/data/indo";
import { useVideoScreen } from "@/hooks/useVideoScreen";

interface VideoScreenProps {
  videoTitle: string;
  nextRoute: string;
}

const VideoScreen = memo(({ videoTitle, nextRoute }: VideoScreenProps) => {
  const router = useRouter();

  const video = useMemo(
    () => videoMateri.find((vid) => vid.title === videoTitle),
    [videoTitle]
  );

  const { player, isPlaying, togglePlayPause, navigateBack } = useVideoScreen({
    videoSource: video?.source || null,
  });

  if (!video) {
    return (
      <Container style={styles.container}>
        <Text style={styles.errorText}>Video {videoTitle} tidak ditemukan</Text>
        <Button
          title="Kembali"
          textColor={Colors.White}
          style={styles.buttonBack}
          onPress={navigateBack}
        />
      </Container>
    );
  }

  return (
    <Container style={styles.container}>
      <View>
        <Text style={styles.title}>{video.title}</Text>
        {video.source ? (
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
          onPress={navigateBack}
        />
        {video.source && (
          <Button
            title={isPlaying ? "Pause" : "Play"}
            textColor={Colors.White}
            style={styles.buttonPlayer}
            onPress={togglePlayPause}
          />
        )}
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
});

VideoScreen.displayName = "VideoScreen";

export default VideoScreen;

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
