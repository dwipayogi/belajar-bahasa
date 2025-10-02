export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat yang merupakan kalimat tanya!",
    options: [
      { id: "a", text: "Apakah kamu sudah makan?" },
      { id: "b", text: "Saya sudah makan." },
      { id: "c", text: "Mereka belajar di kelas." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat tanya yang menggunakan kata 'mengapa' adalah ...",
    options: [
      { id: "a", text: "Siapa yang datang pagi ini?" },
      { id: "b", text: "Mengapa kamu terlambat?" },
      { id: "c", text: "Dia sedang istirahat." },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat tanya yang benar!",
    words: [
      {
        id: "1",
        word: ["Siapa", "yang", "datang", "tadi", "?"],
        answer: "Siapa yang datang tadi ?",
      },
      {
        id: "2",
        word: ["Mengapa", "ia", "tidak", "hadir", "?"],
        answer: "Mengapa ia tidak hadir ?",
      },
      {
        id: "3",
        word: ["Di", "mana", "kamu", "meletakkan", "buku", "?"],
        answer: "Di mana kamu meletakkan buku ?",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    type: "pilihan",
    question: "Manakah kalimat tanya yang menggunakan kata 'berapa'?",
    options: [
      { id: "a", text: "Berapa harga buku ini?" },
      { id: "b", text: "Harga buku ini mahal." },
      { id: "c", text: "Saya membeli buku kemarin." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question:
      "Kalimat tanya yang menanyakan tempat diawali dengan kata 'di mana' adalah ...",
    options: [
      { id: "a", text: "Di mana kamu menyimpan kunci?" },
      { id: "b", text: "Kamu menyimpan kunci di meja." },
      { id: "c", text: "Kuncinya hilang." },
    ],
    answer: "a",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata berikut menjadi kalimat tanya yang tepat!",
    words: [
      {
        id: "1",
        word: ["Apa", "yang", "dia", "lakukan", "?"],
        answer: "Apa yang dia lakukan ?",
      },
      {
        id: "2",
        word: ["Kapan", "kamu", "pergi", "ke", "sekolah", "?"],
        answer: "Kapan kamu pergi ke sekolah ?",
      },
      {
        id: "3",
        word: ["Mengapa", "mereka", "tidak", "datang", "?"],
        answer: "Mengapa mereka tidak datang ?",
      },
    ],
  },
];
