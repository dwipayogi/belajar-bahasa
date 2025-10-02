export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat yang merupakan kalimat ajakan!",
    options: [
      { id: "a", text: "Mari kita belajar bersama!" },
      { id: "b", text: "Ibu memasak di dapur." },
      { id: "c", text: "Burung terbang tinggi." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat ajakan yang benar adalah ...",
    options: [
      { id: "a", text: "Ayah membaca buku." },
      { id: "b", text: "Ayo, kita bermain bola!" },
      { id: "c", text: "Kucing tidur di sofa." },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat ajakan yang benar!",
    words: [
      {
        id: "1",
        word: ["kita", "Ayo", "bermain", "bola"],
        answer: "Ayo kita bermain bola",
      },
      {
        id: "2",
        word: ["belajar", "Mari", "bersama"],
        answer: "Mari belajar bersama",
      },
      {
        id: "3",
        word: ["Yuk", "kita", "makan", "siang"],
        answer: "Yuk kita makan siang",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat ajakan yang benar!",
    options: [
      { id: "a", text: "Ayo, kita menjaga lingkungan!" },
      { id: "b", text: "Burung berkicau di pagi hari." },
      { id: "c", text: "Anak-anak bermain di taman." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat ajakan mana yang menggunakan kata ajakan 'Mari'?",
    options: [
      { id: "a", text: "Ibu memasak di dapur." },
      { id: "b", text: "Mari kita menanam pohon." },
      { id: "c", text: "Kucing tidur di sofa." },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat ajakan yang benar!",
    words: [
      {
        id: "1",
        word: ["Yuk", "kita", "bersepeda"],
        answer: "Yuk kita bersepeda",
      },
      {
        id: "2",
        word: ["pohon", "Mari", "menanam"],
        answer: "Mari menanam pohon",
      },
      {
        id: "3",
        word: ["Ayo", "kita", "menjaga", "lingkungan"],
        answer: "Ayo kita menjaga lingkungan",
      },
    ],
  },
];
