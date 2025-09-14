import { useCallback, useEffect, useRef } from "react";
import { useVideoPlayer, VideoPlayer } from "expo-video";
import { useRouter, useFocusEffect } from "expo-router";
import { useEvent } from "expo";

interface UseVideoScreenProps {
  videoSource: string | null;
  onVideoReady?: (player: VideoPlayer) => void;
}

export function useVideoScreen({
  videoSource,
  onVideoReady,
}: UseVideoScreenProps) {
  const router = useRouter();
  const playerRef = useRef<VideoPlayer | null>(null);

  const player = useVideoPlayer(videoSource, (player) => {
    playerRef.current = player;
    onVideoReady?.(player);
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
      console.warn("Error pausing video:", error);
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    try {
      if (isPlaying) {
        player.pause();
      } else {
        player.play();
      }
    } catch (error) {
      console.warn("Error toggling video playback:", error);
    }
  }, [player, isPlaying]);

  const navigateBack = useCallback(() => {
    safelyPauseVideo();
    router.back();
  }, [router, safelyPauseVideo]);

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

  return {
    player,
    isPlaying,
    togglePlayPause,
    navigateBack,
  };
}
