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
      if (player && player.playing) {
        player.pause();
      }
    });
  }, []);

  const playTrueAnswer = useCallback(() => {
    stopAllAudio();
    trueAnswerPlayer.seekTo(0);
    trueAnswerPlayer.play();
  }, [stopAllAudio, trueAnswerPlayer]);

  const playWrongAnswer = useCallback(() => {
    stopAllAudio();
    wrongAnswerPlayer.seekTo(0);
    wrongAnswerPlayer.play();
  }, [stopAllAudio, wrongAnswerPlayer]);

  const playFinishQuiz = useCallback(() => {
    stopAllAudio();
    finishQuizPlayer.seekTo(0);
    finishQuizPlayer.play();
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
      if (currentPlayerRef.current && currentPlayerRef.current.playing) {
        currentPlayerRef.current.pause();
      }

      currentPlayerRef.current = player;
      player.seekTo(0);
      player.play();
    }
  }, [player, audioSource]);

  const stopAudio = useCallback(() => {
    if (currentPlayerRef.current && currentPlayerRef.current.playing) {
      currentPlayerRef.current.pause();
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
