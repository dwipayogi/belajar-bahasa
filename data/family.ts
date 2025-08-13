export const family = [
  {
    id: 1,
    title: "Father",
    pronounced: "(fadher)",
    translation: "Ayah",
    image: require("@/assets/images/person/ayah.svg"),
    audio: require("@/assets/audios/Father.m4a"),
  },
  {
    id: 2,
    title: "Mother",
    pronounced: "(madher)",
    translation: "Ibu",
    image: require("@/assets/images/person/ibu.svg"),
    audio: require("@/assets/audios/Mother.m4a"),
  },
  {
    id: 3,
    title: "Brother",
    pronounced: "(bradher)",
    translation: "Saudara laki-laki",
    image: require("@/assets/images/person/anak-laki.svg"),
    audio: require("@/assets/audios/Brother.m4a"),
  },
  {
    id: 4,
    title: "Sister",
    pronounced: "(sister)",
    translation: "Saudara perempuan",
    image: require("@/assets/images/person/anak-perempuan.svg"),
    audio: require("@/assets/audios/Sister.m4a"),
  },
  {
    id: 5,
    title: "Grandfather",
    pronounced: "(gren-fadher)",
    translation: "Kakek",
    image: require("@/assets/images/person/kakek.svg"),
    audio: require("@/assets/audios/Grandfather.m4a"),
  },
  {
    id: 6,
    title: "Grandmother",
    pronounced: "(gren-madher)",
    translation: "Nenek",
    image: require("@/assets/images/person/nenek.svg"),
    audio: require("@/assets/audios/Grandmother.m4a"),
  },
];

export const familyQuiz = [
  {
    id: 1,
    type: "match",
    name: ["Grandfather", "Mother", "Sister", "Father"],
    image: [
      require("@/assets/images/person/nenek.svg"),
      require("@/assets/images/person/ibu.svg"),
      require("@/assets/images/person/anak-perempuan.svg"),
      require("@/assets/images/person/ayah.svg"),
    ],
  },
  {
    id: 2,
    type: "listening",
    audio: require("@/assets/audios/Father.m4a"),
  },
  {
    id: 3,
    type: "listening",
    audio: require("@/assets/audios/Mother.m4a"),
  },
  {
    id: 4,
    type: "listening",
    audio: require("@/assets/audios/Brother.m4a"),
  },
  {
    id: 5,
    type: "listening",
    audio: require("@/assets/audios/Sister.m4a"),
  },
  {
    id: 6,
    type: "listening",
    audio: require("@/assets/audios/Grandfather.m4a"),
  },
  {
    id: 7,
    type: "listening",
    audio: require("@/assets/audios/Grandmother.m4a"),
  },
];

export const familyDragQuiz = [
  {
    id: "mother",
    name: "MOTHER",
    image: require("@/assets/images/person/ibu.svg"),
  },
  {
    id: "father",
    name: "FATHER",
    image: require("@/assets/images/person/ayah.svg"),
  },
  {
    id: "sister",
    name: "SISTER",
    image: require("@/assets/images/person/anak-perempuan.svg"),
  },
  {
    id: "grandfather",
    name: "GRANDFATHER",
    image: require("@/assets/images/person/kakek.svg"),
  },
];
