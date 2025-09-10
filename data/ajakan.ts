export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat yang merupakan kalimat ajakan sederhana!",
    options: [
      { id: "a", text: "Mari kita belajar bersama" },
      { id: "b", text: "Ibu memasak di dapur" },
      { id: "c", text: "Burung terbang tinggi" },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat berikut yang termasuk ajakan adalah:",
    options: [
      { id: "a", text: "Ayah membaca buku" },
      { id: "b", text: "Ayo kita pergi ke taman" },
      { id: "c", text: "Kucing tidur di sofa" },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat ajakan sederhana!",
    words: [
      {
        id: "1",
        word: ["belajar", "bersama", "Mari"],
        answer: "Mari belajar bersama",
      },
      {
        id: "2",
        word: ["bermain", "Ayo", "bola"],
        answer: "Ayo bermain bola",
      },
      {
        id: "3",
        word: ["makan", "kita", "siang", "Yuk"],
        answer: "Yuk kita makan siang",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat ajakan yang benar:",
    options: [
      { id: "a", text: "Ayo kita menjaga kebersihan" },
      { id: "b", text: "Burung berkicau di pagi hari" },
      { id: "c", text: "Anak-anak bermain di taman" },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat berikut yang termasuk ajakan sederhana adalah:",
    options: [
      { id: "a", text: "Ibu memasak di dapur" },
      { id: "b", text: "Mari kita menjaga lingkungan" },
      { id: "c", text: "Kucing tidur di sofa" },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat ajakan sederhana!",
    words: [
      {
        id: "1",
        word: ["bermain", "Ayo", "di", "taman"],
        answer: "Ayo bermain di taman",
      },
      {
        id: "2",
        word: ["membaca", "Mari", "buku"],
        answer: "Mari membaca buku",
      },
      {
        id: "3",
        word: ["Yuk", "kita", "bersepeda"],
        answer: "Yuk kita bersepeda",
      },
    ],
  },
];
