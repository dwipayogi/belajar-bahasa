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

// Add interface for color matching game
export interface ColorItem {
  id: string;
  color: string;
  name: string;
  backgroundColor: string;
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
    image: require("@/assets/images/icon/backpack.svg"),
  },
  {
    id: 2,
    title: "Blue",
    image: require("@/assets/images/icon/eraser.svg"),
  },
  {
    id: 3,
    title: "Green",
    image: require("@/assets/images/icon/book.svg"),
  },
  {
    id: 4,
    title: "Yellow",
    image: require("@/assets/images/icon/ruler.svg"),
  },
];

// Color matching game data
export const matchingColors: ColorItem[] = [
  { id: "red", color: "#FF0000", name: "RED", backgroundColor: "#FF0000" },
  {
    id: "yellow",
    color: "#FFFF00",
    name: "YELLOW",
    backgroundColor: "#FFFF00",
  },
  { id: "green", color: "#00FF00", name: "GREEN", backgroundColor: "#00FF00" },
  { id: "blue", color: "#0000FF", name: "BLUE", backgroundColor: "#0000FF" },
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
        image: require("@/assets/images/icon/backpack.svg"),
        answer: "red",
      },
      {
        id: 2,
        image: require("@/assets/images/icon/eraser.svg"),
        answer: "blue",
      },
      {
        id: 3,
        image: require("@/assets/images/icon/book.svg"),
        answer: "green",
      },
      {
        id: 4,
        image: require("@/assets/images/icon/ruler.svg"),
        answer: "yellow",
      },
    ] as AnswerQuestion[],
  },
];
