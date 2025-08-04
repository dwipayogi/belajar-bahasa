import { Colors } from "@/constants/Colors";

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

export const colorsQuiz = [
  {
    id: 1,
    type: "filling the blank",
    question: ["red", "yellow", "green", "blue"],
  },
  {
    id: 2,
    type: "answering question",
    image: require("@/assets/images/icon/numbers.svg"),
    question: "What color is this?",
    answer: "red",
  },
  {
    id: 3,
    type: "matching",
    question: [
      {
        color: "red",
        code: Colors.Red,
      },
      {
        color: "yellow",
        code: Colors.Yellow,
      },
      {
        color: "green",
        code: Colors.Green,
      },
      {
        color: "blue",
        code: Colors.Blue,
      },
    ],
  }
];