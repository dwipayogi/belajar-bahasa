import { Colors } from "@/constants/Colors";

// Add TypeScript interfaces for our quiz data
export interface FillBlankQuestion {
  id: number;
  word: string;
  translation: string;
  prefilledIndex: number;
}

export interface AnswerQuestion {
  id: number;
  image: any;
  answer: string;
}

export interface Quiz {
  id: number;
  type: string;
  questions: FillBlankQuestion[] | AnswerQuestion[];
}

export const colors = [
  {
    id: 1,
    title: "Red",
    image: require("@/assets/images/icon/numbers.svg"),
  },
  {
    id: 2,
    title: "Blue",
    image: require("@/assets/images/icon/pencil.svg"),
  },
  {
    id: 3,
    title: "Green",
    image: require("@/assets/images/icon/eraser.svg"),
  },
  {
    id: 4,
    title: "Yellow",
    image: require("@/assets/images/icon/book.svg"),
  },
];

export const colorsQuiz: Quiz[] = [
  {
    id: 1,
    type: "filling the blank",
    questions: [
      { id: 1, word: "red", translation: "Merah", prefilledIndex: 1 }, // huruf 'e' sudah terisi
      { id: 2, word: "blue", translation: "Biru", prefilledIndex: 2 }, // huruf 'u' sudah terisi
      { id: 3, word: "green", translation: "Hijau", prefilledIndex: 2 }, // huruf 'e' sudah terisi
      { id: 4, word: "yellow", translation: "Kuning", prefilledIndex: 3 }, // huruf 'l' sudah terisi
    ] as FillBlankQuestion[],
  },
  {
    id: 2,
    type: "answer",
    questions: [
      {
        id: 1,
        image: require("@/assets/images/icon/numbers.svg"),
        answer: "red",
      },
      {
        id: 2,
        image: require("@/assets/images/icon/pencil.svg"),
        answer: "blue",
      },
      {
        id: 3,
        image: require("@/assets/images/icon/eraser.svg"),
        answer: "green",
      },
      {
        id: 4,
        image: require("@/assets/images/icon/book.svg"),
        answer: "yellow",
      },
    ] as AnswerQuestion[],
  },
];
