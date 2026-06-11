import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";

export const useAudio = () => {
  const trueAnswerAudio = require("@/assets/audios/true-answer.mp3");
  const wrongAnswerAudio = require("@/assets/audios/wrong-answer.mp3");
  const finishQuizAudio = require("@/assets/audios/finish-quiz.mp3");

  const trueAnswerPlayer = useAudioPlayer(trueAnswerAudio);
  const wrongAnswerPlayer = useAudioPlayer(wrongAnswerAudio);
  const finishQuizPlayer = useAudioPlayer(finishQuizAudio);

  const getAudioStatus = (player: any) => {
    const status = useAudioPlayerStatus(player);
    return status;
  };

  const playTrueAnswer = () => {
    trueAnswerPlayer.seekTo(0);
    trueAnswerPlayer.play();
  };

  const playWrongAnswer = () => {
    wrongAnswerPlayer.seekTo(0);
    wrongAnswerPlayer.play();
  };

  const playFinishQuiz = () => {
    finishQuizPlayer.seekTo(0);
    finishQuizPlayer.play();
  };

  const stopAllAudio = () => {
    trueAnswerPlayer.pause();
    wrongAnswerPlayer.pause();
    finishQuizPlayer.pause();
  };

  return {
    playTrueAnswer,
    playWrongAnswer,
    playFinishQuiz,
    stopAllAudio,
    getAudioStatus,
  };
};

export const useDynamicAudio = (audioSource: any) => {
  const player = useAudioPlayer(audioSource);

  const playAudio = () => {
    player.seekTo(0);
    player.play();
  };

  const stopAudio = () => {
    player.pause();
  };

  return {
    player,
    playAudio,
    stopAudio,
  };
};
