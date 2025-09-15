import { useCallback, useEffect, useRef, useMemo } from "react";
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
  const isUnmountedRef = useRef(false);

  const player = useVideoPlayer(videoSource, (player) => {
    if (!isUnmountedRef.current) {
      playerRef.current = player;
      onVideoReady?.(player);
    }
  });

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  const safelyPauseVideo = useCallback(() => {
    if (isUnmountedRef.current) return;

    try {
      if (playerRef.current && typeof playerRef.current.pause === "function") {
        playerRef.current.pause();
      }
    } catch (error) {
      console.warn("Error pausing video:", error);
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isUnmountedRef.current) return;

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

  // Memoize the returned object to prevent unnecessary re-renders
  const returnValue = useMemo(
    () => ({
      player,
      isPlaying,
      togglePlayPause,
      navigateBack,
    }),
    [player, isPlaying, togglePlayPause, navigateBack]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        safelyPauseVideo();
      };
    }, [safelyPauseVideo])
  );

  useEffect(() => {
    return () => {
      isUnmountedRef.current = true;
      safelyPauseVideo();
    };
  }, [safelyPauseVideo]);

  return returnValue;
}
