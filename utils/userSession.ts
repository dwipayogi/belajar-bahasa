import AsyncStorage from "@react-native-async-storage/async-storage";

// Tipe data untuk session pengguna
export interface UserSession {
  name: string;
  role: "siswa" | "guru";
  language: "Indonesia" | "English";
  session: {
    indo: number;
    english: number;
  };
  questionType: QuestionType;
  trueCount: number;
  falseCount: number;
  lastActivity: string; // ISO timestamp
}

// Tipe untuk questionType berdasarkan bahasa
export type QuestionType =
  | "number" // English
  | "color" // English
  | "family" // English
  | "latihan" // Indonesia
  | "kuis"; // Indonesia

// Tipe untuk hasil quiz individual
export interface QuizResult {
  questionId: number;
  questionType: QuestionType;
  indoSession: number;
  englishSession: number;
  language: "Indonesia" | "English";
  isCorrect: boolean;
  timestamp: string;
  userAnswer: string;
  correctAnswer: string;
}

// Key utama untuk AsyncStorage
const USER_SESSION_KEY = "userSession";
const QUIZ_RESULTS_KEY = "quizResults";

export class UserSessionManager {
  /**
   * Inisialisasi session pengguna baru
   */
  static async initializeSession(
    name: string,
    role: "siswa" | "guru"
  ): Promise<void> {
    const session: UserSession = {
      name,
      role,
      language: "Indonesia", // default
      questionType: "latihan", // default
      session: {
        indo: 1,
        english: 1,
      },
      trueCount: 0,
      falseCount: 0,
      lastActivity: new Date().toISOString(),
    };

    await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
  }

  /**
   * Update bahasa yang dipilih
   */
  static async updateLanguage(
    language: "Indonesia" | "English"
  ): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.language = language;
      // Reset questionType berdasarkan bahasa
      session.questionType = language === "English" ? "number" : "latihan";
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Update jenis pertanyaan yang sedang dikerjakan
   */
  static async updateQuestionType(questionType: QuestionType): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.questionType = questionType;
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Update skor (increment)
   */
  static async updateScore(isCorrect: boolean): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      if (isCorrect) {
        session.trueCount += 1;
      } else {
        session.falseCount += 1;
      }
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Reset skor untuk memulai quiz baru
   */
  static async resetScore(): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.trueCount = 0;
      session.falseCount = 0;
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Set skor langsung (untuk kompatibilitas dengan kode lama)
   */
  static async setScore(trueCount: number, falseCount: number): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.trueCount = trueCount;
      session.falseCount = falseCount;
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Ambil data session pengguna
   */
  static async getUserSession(): Promise<UserSession | null> {
    try {
      const sessionData = await AsyncStorage.getItem(USER_SESSION_KEY);
      return sessionData ? JSON.parse(sessionData) : null;
    } catch (error) {
      console.error("Error getting user session:", error);
      return null;
    }
  }

  /**
   * Simpan hasil quiz individual
   */
  static async saveQuizResult(result: QuizResult): Promise<void> {
    try {
      const existingResults = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
      const results: QuizResult[] = existingResults
        ? JSON.parse(existingResults)
        : [];

      // Hapus hasil sebelumnya untuk pertanyaan yang sama jika ada
      const filteredResults = results.filter(
        (r) =>
          !(
            r.questionId === result.questionId &&
            r.questionType === result.questionType &&
            r.language === result.language
          )
      );

      filteredResults.push(result);

      await AsyncStorage.setItem(
        QUIZ_RESULTS_KEY,
        JSON.stringify(filteredResults)
      );

      // Update skor di session
      await this.updateScore(result.isCorrect);
    } catch (error) {
      console.error("Error saving quiz result:", error);
    }
  }

  /**
   * Ambil semua hasil quiz
   */
  static async getQuizResults(): Promise<QuizResult[]> {
    try {
      const resultsData = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
      return resultsData ? JSON.parse(resultsData) : [];
    } catch (error) {
      console.error("Error getting quiz results:", error);
      return [];
    }
  }

  /**
   * Ambil hasil quiz berdasarkan filter
   */
  static async getQuizResultsByFilter(
    questionType?: QuestionType,
    language?: "Indonesia" | "English"
  ): Promise<QuizResult[]> {
    const allResults = await this.getQuizResults();

    return allResults.filter((result) => {
      if (questionType && result.questionType !== questionType) return false;
      if (language && result.language !== language) return false;
      return true;
    });
  }

  /**
   * Hapus semua data (logout)
   */
  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([USER_SESSION_KEY, QUIZ_RESULTS_KEY]);

      // Hapus juga key lama untuk kompatibilitas
      await AsyncStorage.multiRemove([
        "name",
        "language",
        "benar",
        "salah",
        "indonesiaQuizAnswers",
        "colorQuizAnswers",
        "colorAnswerQuizResults",
      ]);
    } catch (error) {
      console.error("Error clearing data:", error);
    }
  }

  /**
   * Migrasi data lama ke struktur baru
   */
  static async migrateOldData(): Promise<void> {
    try {
      // Cek apakah sudah ada session baru
      const existingSession = await this.getUserSession();
      if (existingSession) return; // Sudah migrasi

      // Ambil data lama
      const oldName = await AsyncStorage.getItem("name");
      const oldLanguage = await AsyncStorage.getItem("language");
      const oldBenar = await AsyncStorage.getItem("benar");
      const oldSalah = await AsyncStorage.getItem("salah");

      if (oldName) {
        // Buat session baru dengan data lama
        const session: UserSession = {
          name: oldName,
          role: "siswa", // default, karena tidak ada data role lama
          language: oldLanguage === "english" ? "English" : "Indonesia",
          questionType: oldLanguage === "english" ? "number" : "latihan",
          trueCount: oldBenar ? parseInt(oldBenar) : 0,
          falseCount: oldSalah ? parseInt(oldSalah) : 0,
          session: {
            indo: 1, // default value
            english: 1, // default value
          },
          lastActivity: new Date().toISOString(),
        };

        await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));

        console.log("Data migration completed");
      }
    } catch (error) {
      console.error("Error during data migration:", error);
    }
  }
}

// Fungsi helper untuk kompatibilitas dengan kode lama
export const LegacyAsyncStorageHelper = {
  /**
   * Set nama (kompatibilitas)
   */
  async setName(name: string): Promise<void> {
    const session = await UserSessionManager.getUserSession();
    if (session) {
      session.name = name;
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  },

  /**
   * Get nama (kompatibilitas)
   */
  async getName(): Promise<string | null> {
    const session = await UserSessionManager.getUserSession();
    return session?.name || null;
  },

  /**
   * Set skor benar (kompatibilitas)
   */
  async setBenar(count: string): Promise<void> {
    const session = await UserSessionManager.getUserSession();
    if (session) {
      session.trueCount = parseInt(count);
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  },

  /**
   * Get skor benar (kompatibilitas)
   */
  async getBenar(): Promise<string | null> {
    const session = await UserSessionManager.getUserSession();
    return session ? session.trueCount.toString() : null;
  },

  /**
   * Set skor salah (kompatibilitas)
   */
  async setSalah(count: string): Promise<void> {
    const session = await UserSessionManager.getUserSession();
    if (session) {
      session.falseCount = parseInt(count);
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  },

  /**
   * Get skor salah (kompatibilitas)
   */
  async getSalah(): Promise<string | null> {
    const session = await UserSessionManager.getUserSession();
    return session ? session.falseCount.toString() : null;
  },

  /**
   * Set bahasa (kompatibilitas)
   */
  async setLanguage(language: string): Promise<void> {
    await UserSessionManager.updateLanguage(
      language === "english" ? "English" : "Indonesia"
    );
  },

  /**
   * Get bahasa (kompatibilitas)
   */
  async getLanguage(): Promise<string | null> {
    const session = await UserSessionManager.getUserSession();
    return session
      ? session.language === "English"
        ? "english"
        : "indonesia"
      : null;
  },
};
