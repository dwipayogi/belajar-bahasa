export const videoMateri = [
  {
    id: 1,
    title: "Kalimat Ajakan",
    source: require("@/assets/videos/kalimat-ajakan.mp4"),
  },
  {
    id: 2,
    title: "Kalimat Perintah",
    source: require("@/assets/videos/kalimat-perintah.mp4"),
  },
  {
    id: 3,
    title: "Kalimat Tanya",
    source: require("@/assets/videos/kalimat-tanya.mp4"),
  },
  {
    id: 4,
    title: "Kalimat Aktif dan Pasif",
    source: require("@/assets/videos/kalimat-aktif-pasif.mp4"),
  },
];

export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Pilih kalimat yang termasuk kalimat sederhana!",
    options: [
      { id: "a", text: "Ibu memasak di dapur" },
      { id: "b", text: "Dinda menonton TV dan kakaknya bermain" },
      { id: "c", text: "Burung terbang" },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "susun",
    question: "Susun kata menjadi kalimat sederhana!",
    words: [
      {
        id: "1",
        word: ["Bola", "Andi", "Menendang"],
        answer: "Andi menendang bola",
      },
      {
        id: "2",
        word: ["Kue", "Memakan", "Rian"],
        answer: "Rian memakan kue",
      },
      {
        id: "3",
        word: ["Ayah", "Mobil", "Mencuci"],
        answer: "Ayah mencuci mobil",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    question: "Manakah yang merupakan kalimat sederhana?",
    options: [
      { id: "a", text: "Ibu memasak nasi dan ayah menyapu halaman" },
      { id: "b", text: "Dina belajar dan adiknya tidur" },
      { id: "c", text: "Kucing tidur" },
      { id: "d", text: "Rani membaca buku lalu pergi ke taman" },
    ],
    answer: "c",
  },
  {
    id: 2,
    question: "Kalimat “Adik bermain bola di taman” memiliki pola kalimat:",
    options: [
      { id: "a", text: "S + P" },
      { id: "b", text: "S + P + O" },
      { id: "c", text: "S + P + K" },
      { id: "d", text: "S + P + O + K" },
    ],
    answer: "b",
  },
  {
    id: 3,
    question: "Ciri-ciri kalimat sederhana, kecuali:",
    options: [
      { id: "a", text: "Mengandung satu gagasan utama" },
      { id: "b", text: "Terdiri dari satu pola S + P" },
      { id: "c", text: "Terdiri dari dua atau lebih klausa" },
      { id: "d", text: "Menggunakan tanda baca yang benar" },
    ],
    answer: "c",
  },
  {
    id: 4,
    question: "Kalimat berikut yang termasuk kalimat kompleks adalah:",
    options: [
      { id: "a", text: " Ibu menyapu lantai" },
      { id: "b", text: "Rina makan dan adiknya minum" },
      { id: "c", text: "Ayah bekerja" },
      { id: "d", text: "Budi menulis di buku" },
    ],
    answer: "b",
  },
  {
    id: 5,
    question: "Kalimat “Ibu memasak sayur di dapur” terdiri dari:",
    options: [
      { id: "a", text: "S + P" },
      { id: "b", text: "S + P + O" },
      { id: "c", text: "S + P + K" },
      { id: "d", text: "S + P + O + K" },
    ],
    answer: "b",
  },
];

export const contohData = [
  {
    id: 1,
    text: "Aku bermain bola",
    image: require("@/assets/images/person/main-bola.svg"),
  },
  {
    id: 2,
    text: "Ayah membaca koran",
    image: require("@/assets/images/person/baca-koran.svg"),
  },
  {
    id: 3,
    text: "Ibu mencuci piring",
    image: require("@/assets/images/person/cuci-piring.svg"),
  },
];
