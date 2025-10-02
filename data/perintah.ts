export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat yang merupakan kalimat perintah!",
    options: [
      { id: "a", text: "Tolong ambilkan buku itu!" },
      { id: "b", text: "Saya membaca buku setiap hari." },
      { id: "c", text: "Matahari terbit di pagi hari." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat perintah yang menggunakan akhiran '-kan' adalah ...",
    options: [
      { id: "a", text: "Bacalah halaman ini!" },
      { id: "b", text: "Ambilkan air minum untuk saya!" },
      { id: "c", text: "Ia sedang tidur." },
    ],
    answer: "b",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat perintah yang benar!",
    words: [
      {
        id: "1",
        word: ["Tolong", "bawakan", "buku", "!"],
        answer: "Tolong bawakan buku !",
      },
      {
        id: "2",
        word: ["Kerjakan", "tugasmu", "sekarang", "!"],
        answer: "Kerjakan tugasmu sekarang !",
      },
      {
        id: "3",
        word: ["Dengarkan", "penjelasan", "gurumu", "!"],
        answer: "Dengarkan penjelasan gurumu !",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    type: "pilihan",
    question: "Manakah kalimat perintah yang diakhiri tanda seru?",
    options: [
      { id: "a", text: "Jangan lupa mengerjakan PR!" },
      { id: "b", text: "Mereka pergi ke pasar." },
      { id: "c", text: "Rumah itu besar." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question: "Kalimat perintah yang menggunakan kata ajakan 'Ayo' adalah ...",
    options: [
      { id: "a", text: "Ayo kita membersihkan kelas!" },
      { id: "b", text: "Ia menyapu lantai." },
      { id: "c", text: "Bunga itu harum." },
    ],
    answer: "a",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata berikut menjadi kalimat perintah yang tepat!",
    words: [
      {
        id: "1",
        word: ["Berolahragalah", "agar", "badanmu", "sehat", "!"],
        answer: "berolahragalah agar badanmu sehat !",
      },
      {
        id: "2",
        word: ["Bacalah", "buku", "itu", "dengan", "teliti", "!"],
        answer: "Bacalah buku itu dengan teliti !",
      },
      {
        id: "3",
        word: ["Tolong", "ambilkan", "air", "minum", "!"],
        answer: "Tolong ambilkan air minum !",
      },
    ],
  },
];
