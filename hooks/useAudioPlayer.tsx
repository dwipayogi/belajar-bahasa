import { useAudioPlayer } from "expo-audio";
import { useRef, useCallback } from "react";

// Global audio manager to ensure only one audio plays at a time
class AudioManager {
  private currentPlayer: any = null;
  private static instance: AudioManager;

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  setCurrentPlayer(player: any) {
    // Stop current player if exists
    if (this.currentPlayer && this.currentPlayer !== player) {
      this.currentPlayer.pause();
    }
    this.currentPlayer = player;
  }

  stopCurrent() {
    if (this.currentPlayer) {
      this.currentPlayer.pause();
      this.currentPlayer = null;
    }
  }
}

export const useAudio = () => {
  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const finishQuizAudio = require("@/assets/audios/finish-quiz.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const finishQuizPlayer = useAudioPlayer(finishQuizAudio);

  const audioManager = useRef(AudioManager.getInstance()).current;

  const playTrueAnswer = useCallback(() => {
    audioManager.setCurrentPlayer(trueAnswerPlayer);
    trueAnswerPlayer.play();
  }, [trueAnswerPlayer, audioManager]);

  const playWrongAnswer = useCallback(() => {
    audioManager.setCurrentPlayer(wrongAnswerPlayer);
    wrongAnswerPlayer.play();
  }, [wrongAnswerPlayer, audioManager]);

  const playFinishQuiz = useCallback(() => {
    audioManager.setCurrentPlayer(finishQuizPlayer);
    finishQuizPlayer.play();
  }, [finishQuizPlayer, audioManager]);

  const stopAll = useCallback(() => {
    audioManager.stopCurrent();
  }, [audioManager]);

  return {
    playTrueAnswer,
    playWrongAnswer,
    playFinishQuiz,
    stopAll,
  };
};
