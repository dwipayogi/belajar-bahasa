import { useAudioPlayer } from "expo-audio";
import { useCallback, useRef, useEffect } from "react";

export const useAudio = () => {
  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const finishQuizAudio = require("@/assets/audios/finish-quiz.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const finishQuizPlayer = useAudioPlayer(finishQuizAudio);

  const allPlayersRef = useRef([
    trueAnswerPlayer,
    wrongAnswerPlayer,
    finishQuizPlayer,
  ]);

  // Update ref when players change
  useEffect(() => {
    allPlayersRef.current = [
      trueAnswerPlayer,
      wrongAnswerPlayer,
      finishQuizPlayer,
    ];
  }, [trueAnswerPlayer, wrongAnswerPlayer, finishQuizPlayer]);

  const stopAllAudio = useCallback(() => {
    allPlayersRef.current.forEach((player) => {
      try {
        if (player && player.playing) {
          player.pause();
        }
      } catch (error) {
        console.warn("Error stopping audio:", error);
      }
    });
  }, []);

  const playTrueAnswer = useCallback(() => {
    try {
      stopAllAudio();
      trueAnswerPlayer.seekTo(0);
      trueAnswerPlayer.play();
    } catch (error) {
      console.warn("Error playing true answer audio:", error);
    }
  }, [stopAllAudio, trueAnswerPlayer]);

  const playWrongAnswer = useCallback(() => {
    try {
      stopAllAudio();
      wrongAnswerPlayer.seekTo(0);
      wrongAnswerPlayer.play();
    } catch (error) {
      console.warn("Error playing wrong answer audio:", error);
    }
  }, [stopAllAudio, wrongAnswerPlayer]);

  const playFinishQuiz = useCallback(() => {
    try {
      stopAllAudio();
      finishQuizPlayer.seekTo(0);
      finishQuizPlayer.play();
    } catch (error) {
      console.warn("Error playing finish quiz audio:", error);
    }
  }, [stopAllAudio, finishQuizPlayer]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  return {
    playTrueAnswer,
    playWrongAnswer,
    playFinishQuiz,
    stopAllAudio,
  };
};

export const useDynamicAudio = (audioSource: any) => {
  const player = useAudioPlayer(audioSource);
  const currentPlayerRef = useRef<any>(null);

  const playAudio = useCallback(() => {
    if (player && audioSource) {
      try {
        if (currentPlayerRef.current && currentPlayerRef.current.playing) {
          currentPlayerRef.current.pause();
        }

        currentPlayerRef.current = player;
        player.seekTo(0);
        player.play();
      } catch (error) {
        console.warn("Error playing dynamic audio:", error);
      }
    }
  }, [player, audioSource]);

  const stopAudio = useCallback(() => {
    try {
      if (currentPlayerRef.current && currentPlayerRef.current.playing) {
        currentPlayerRef.current.pause();
      }
    } catch (error) {
      console.warn("Error stopping dynamic audio:", error);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  return {
    player,
    playAudio,
    stopAudio,
  };
};
