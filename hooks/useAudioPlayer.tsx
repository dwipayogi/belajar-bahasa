import { useAudioPlayer } from "expo-audio";
import { useCallback, useRef } from "react";

export const useAudio = () => {
  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const finishQuizAudio = require("@/assets/audios/finish-quiz.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const finishQuizPlayer = useAudioPlayer(finishQuizAudio);

  const allPlayers = [trueAnswerPlayer, wrongAnswerPlayer, finishQuizPlayer];

  const stopAllAudio = useCallback(() => {
    allPlayers.forEach((player) => {
      if (player && player.playing) {
        player.pause();
      }
    });
  }, [allPlayers]);

  const playTrueAnswer = () => {
    stopAllAudio();
    trueAnswerPlayer.seekTo(0);
    trueAnswerPlayer.play();
  };

  const playWrongAnswer = () => {
    stopAllAudio();
    wrongAnswerPlayer.seekTo(0);
    wrongAnswerPlayer.play();
  };

  const playFinishQuiz = () => {
    stopAllAudio();
    finishQuizPlayer.seekTo(0);
    finishQuizPlayer.play();
  };

  return {
    playTrueAnswer,
    playWrongAnswer,
    playFinishQuiz,
    stopAllAudio,
  };
};

// Hook untuk audio dinamis yang bisa digunakan dengan audio source apapun
export const useDynamicAudio = (audioSource: any) => {
  const player = useAudioPlayer(audioSource);
  const currentPlayerRef = useRef<any>(null);

  const playAudio = useCallback(() => {
    if (player && audioSource) {
      // Stop previous audio if it's playing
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

  return {
    player,
    playAudio,
    stopAudio,
  };
};
