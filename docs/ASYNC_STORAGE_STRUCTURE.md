# Dokumentasi Struktur Penyimpanan Data AsyncStorage

## Overview

Aplikasi belajar bahasa menggunakan struktur data terpusat di AsyncStorage untuk menyimpan informasi pengguna dan hasil quiz dengan format yang konsisten.

## Struktur Data Utama

### 1. User Session (`userSession`)

```typescript
interface UserSession {
  name: string; // Nama pengguna
  role: "siswa" | "guru"; // Role pengguna
  language: "Indonesia" | "English"; // Bahasa yang dipilih
  questionType: QuestionType; // Jenis pertanyaan saat ini
  trueCount: number; // Jumlah jawaban benar
  falseCount: number; // Jumlah jawaban salah
  lastActivity: string; // Timestamp aktivitas terakhir (ISO string)
}
```

### 2. Question Types

```typescript
type QuestionType =
  | "number" // English: quiz angka
  | "color" // English: quiz warna
  | "family" // English: quiz keluarga
  | "latihan" // Indonesia: latihan
  | "kuis"; // Indonesia: kuis
```

### 3. Quiz Results (`quizResults`)

```typescript
interface QuizResult {
  questionId: number; // ID pertanyaan
  questionType: QuestionType; // Jenis quiz
  language: "Indonesia" | "English"; // Bahasa
  isCorrect: boolean; // Benar/salah
  timestamp: string; // Waktu jawaban
  userAnswer: string; // Jawaban user
  correctAnswer: string; // Jawaban yang benar
}
```

## Penggunaan UserSessionManager

### Inisialisasi Session

```typescript
// Saat login siswa
await UserSessionManager.initializeSession("Budi", "siswa");

// Saat login guru
await UserSessionManager.initializeSession("Pak Ahmad", "guru");
```

### Update Bahasa

```typescript
// Saat user memilih bahasa
await UserSessionManager.updateLanguage("English");
// atau
await UserSessionManager.updateLanguage("Indonesia");
```

### Update Question Type

```typescript
// Saat user memulai quiz tertentu
await UserSessionManager.updateQuestionType("color");
await UserSessionManager.updateQuestionType("latihan");
```

### Update Skor

```typescript
// Cara 1: Increment skor berdasarkan jawaban
await UserSessionManager.updateScore(true); // jawaban benar
await UserSessionManager.updateScore(false); // jawaban salah

// Cara 2: Set skor langsung
await UserSessionManager.setScore(5, 2); // 5 benar, 2 salah

// Cara 3: Reset skor untuk quiz baru
await UserSessionManager.resetScore();
```

### Simpan Hasil Quiz

```typescript
const quizResult: QuizResult = {
  questionId: 1,
  questionType: "color",
  language: "English",
  isCorrect: true,
  timestamp: new Date().toISOString(),
  userAnswer: "red",
  correctAnswer: "red",
};

await UserSessionManager.saveQuizResult(quizResult);
```

### Ambil Data Session

```typescript
// Ambil session pengguna
const session = await UserSessionManager.getUserSession();
console.log(`User: ${session?.name}, Role: ${session?.role}`);

// Ambil semua hasil quiz
const allResults = await UserSessionManager.getQuizResults();

// Ambil hasil quiz dengan filter
const colorQuizResults = await UserSessionManager.getQuizResultsByFilter(
  "color",
  "English"
);
```

## Migrasi dari Struktur Lama

### Fungsi Migrasi

```typescript
// Jalankan saat aplikasi dimulai untuk migrasi data lama
await UserSessionManager.migrateOldData();
```

### Kompatibilitas dengan Kode Lama

Untuk memudahkan transisi, tersedia `LegacyAsyncStorageHelper`:

```typescript
// Daripada menggunakan:
await AsyncStorage.setItem("name", "Budi");
const name = await AsyncStorage.getItem("name");

// Gunakan:
await LegacyAsyncStorageHelper.setName("Budi");
const name = await LegacyAsyncStorageHelper.getName();
```

## Implementasi di File Existing

### 1. Login Siswa (`app/(auth)/siswa.tsx`)

```typescript
// Ganti implementasi lama:
await AsyncStorage.setItem("name", name);

// Dengan:
await UserSessionManager.initializeSession(name, "siswa");
```

### 2. Pemilihan Bahasa (`app/language.tsx`)

```typescript
// Ganti implementasi lama:
await AsyncStorage.setItem("language", language);

// Dengan:
await UserSessionManager.updateLanguage(
  language === "english" ? "English" : "Indonesia"
);
```

### 3. Quiz Indonesia (`app/(indonesia)/quiz/[id].tsx`)

```typescript
// Ganti implementasi lama:
await AsyncStorage.setItem("benar", correctCount.toString());
await AsyncStorage.setItem("salah", incorrectCount.toString());

// Dengan:
await UserSessionManager.setScore(correctCount, incorrectCount);

// Dan untuk setiap jawaban:
await UserSessionManager.saveQuizResult({
  questionId: currentId,
  questionType: "kuis",
  language: "Indonesia",
  isCorrect: selectedAnswer === currentQuiz.answer,
  timestamp: new Date().toISOString(),
  userAnswer: selectedAnswer,
  correctAnswer: currentQuiz.answer,
});
```

### 4. Quiz English (`app/(inggris)/number/quiz/[id].tsx`)

```typescript
// Update question type saat memulai quiz
await UserSessionManager.updateQuestionType("number");

// Simpan hasil
await UserSessionManager.saveQuizResult({
  questionId: currentId,
  questionType: "number",
  language: "English",
  isCorrect: selectedAnswer === currentQuiz.answer,
  timestamp: new Date().toISOString(),
  userAnswer: selectedAnswer.toString(),
  correctAnswer: currentQuiz.answer.toString(),
});
```

### 5. Finish Screen (`app/finish.tsx`)

```typescript
// Ganti implementasi lama:
const benarScore = await AsyncStorage.getItem("benar");
const salahScore = await AsyncStorage.getItem("salah");

// Dengan:
const session = await UserSessionManager.getUserSession();
if (session) {
  const benarScore = session.trueCount;
  const salahScore = session.falseCount;
  const language = session.language;
}
```

## Keuntungan Struktur Baru

1. **Konsistensi**: Semua data user dalam satu struktur
2. **Type Safety**: TypeScript interfaces yang jelas
3. **Mudah di-maintain**: Satu manager class untuk semua operasi
4. **Tracking yang lebih baik**: Riwayat lengkap quiz results
5. **Role-based**: Mendukung siswa dan guru
6. **Backward Compatible**: Helper untuk kode lama

## Testing dan Debugging

```typescript
// Untuk debugging, tampilkan semua data:
const session = await UserSessionManager.getUserSession();
console.log("Current session:", session);

const results = await UserSessionManager.getQuizResults();
console.log("Quiz history:", results);

// Clear semua data saat testing:
await UserSessionManager.clearAllData();
```
