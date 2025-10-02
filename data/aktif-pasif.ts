export const latihanData = [
  {
    id: 1,
    type: "pilihan",
    question: "Manakah yang merupakan kalimat aktif?",
    options: [
      { id: "a", text: "Ayah menulis surat" },
      { id: "b", text: "Surat ditulis ayah" },
      { id: "c", text: "Surat sudah ditulis" },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question:
      "Ubah kalimat aktif 'Ibu memasak nasi' menjadi kalimat pasif yang benar!",
    options: [
      { id: "a", text: "Nasi dimasak ibu" },
      { id: "b", text: "Ibu dimasak nasi" },
      { id: "c", text: "Nasi memasak ibu" },
    ],
    answer: "a",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata-kata berikut menjadi kalimat pasif yang benar!",
    words: [
      {
        id: "1",
        word: ["Buku", "dibaca", "adik"],
        answer: "Buku dibaca adik",
      },
      {
        id: "2",
        word: ["Kue", "dipotong", "kakak"],
        answer: "Kue dipotong kakak",
      },
      {
        id: "3",
        word: ["Surat", "ditulis", "ayah"],
        answer: "Surat ditulis ayah",
      },
    ],
  },
  {
    id: 4,
    type: "susun",
    question: "Susun kata-kata berikut menjadi kalimat aktif yang benar!",
    words: [
      {
        id: "1",
        word: ["Ibu", "memasak", "nasi"],
        answer: "Ibu memasak nasi",
      },
      {
        id: "2",
        word: ["Ayah", "membakar", "sampah"],
        answer: "Ayah membakar sampah",
      },
      {
        id: "3",
        word: ["Adik", "membaca", "buku"],
        answer: "Adik membaca buku",
      },
    ],
  },
];

export const quizData = [
  {
    id: 1,
    type: "pilihan",
    question: "Manakah kalimat pasif yang benar?",
    options: [
      { id: "a", text: "Pohon itu ditanam warga." },
      { id: "b", text: "Warga menanam itu pohon." },
      { id: "c", text: "Menanam pohon warga." },
    ],
    answer: "a",
  },
  {
    id: 2,
    type: "pilihan",
    question:
      "Pilih bentuk pasif dari kalimat aktif: 'Guru menjelaskan pelajaran.'!",
    options: [
      { id: "a", text: "Pelajaran dijelaskan guru." },
      { id: "b", text: "Guru dijelaskan pelajaran." },
      { id: "c", text: "Pelajaran guru menjelaskan." },
    ],
    answer: "a",
  },
  {
    id: 3,
    type: "susun",
    question: "Susun kata menjadi kalimat pasif yang tepat:",
    words: [
      {
        id: "1",
        word: ["Lagu", "dinyanyikan", "mereka"],
        answer: "Lagu dinyanyikan mereka",
      },
      {
        id: "2",
        word: ["Rumah", "dibangun", "kontraktor"],
        answer: "Rumah dibangun kontraktor",
      },
      {
        id: "3",
        word: ["Pohon", "ditanam", "anak-anak"],
        answer: "Pohon ditanam anak-anak",
      },
    ],
  },
  {
    id: 4,
    type: "susun",
    question: "Susun kata menjadi kalimat aktif yang tepat:",
    words: [
      {
        id: "1",
        word: ["Anak-anak", "menanam", "pohon"],
        answer: "Anak-anak menanam pohon",
      },
      {
        id: "2",
        word: ["Kontraktor", "membangun", "rumah"],
        answer: "Kontraktor membangun rumah",
      },
      {
        id: "3",
        word: ["Mereka", "menyanyikan", "lagu"],
        answer: "Mereka menyanyikan lagu",
      },
    ],
  }
];
