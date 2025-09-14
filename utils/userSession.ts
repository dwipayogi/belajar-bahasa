import AsyncStorage from "@react-native-async-storage/async-storage";

// Tipe data untuk session pengguna (disesuaikan dengan API)
export interface UserSession {
  id: string; // UUID dari server
  username: string; // sebelumnya 'name'
  role: "siswa" | "guru";
  currentLanguage: "indonesia" | "english"; // bahasa yang sedang dipilih
  session: {
    indo: number;
    english: number;
  };
  totalTrue: number; // sebelumnya 'trueCount'
  totalFalse: number; // sebelumnya 'falseCount'
  lastActivity: string; // ISO timestamp
  isLoggedIn: boolean; // status login ke server
}

// Tipe untuk questionType berdasarkan bahasa (disesuaikan dengan API)
export type QuestionType =
  | "Choice" // English, Indonesia
  | "Drag_n_Drop" // English, Indonesia (disesuaikan dengan API)
  | "Fill" // English
  | "Guess" // English
  | "Listening"; // English

// Tipe untuk questionTitle (disesuaikan dengan API)
export type QuestionTitle = "Latihan" | "Quiz";

export type QuestionMaterial =
  | "Number" // English
  | "Color" // English
  | "Family" // English
  | "Ajakan" // Indonesia
  | "Perintah" // Indonesia
  | "Tanya" // Indonesia
  | "AktifPasif"; // Indonesia

// Tipe untuk language (disesuaikan dengan API)
export type Language = "Indonesia" | "English";

// Tipe untuk hasil quiz individual (disesuaikan dengan API)
export interface QuizResult {
  userId: string; // ID pengguna
  session: number;
  language: Language;
  title: QuestionTitle; // disesuaikan dengan API field name
  type: QuestionType; // disesuaikan dengan API field name
  material: QuestionMaterial; // disesuaikan dengan API field name
  number: number; // Nomor pertanyaan
  answer: boolean; // true jika jawaban user benar
}

// Konfigurasi API
const API_BASE_URL = "https://isolab-ft-uny.space/api";

// Key utama untuk AsyncStorage
const USER_SESSION_KEY = "userSession";
const QUIZ_RESULTS_KEY = "quizResults";

export class UserSessionManager {
  /**
   * Inisialisasi session pengguna baru (offline)
   */
  static async initializeSession(
    username: string,
    role: "siswa" | "guru"
  ): Promise<void> {
    const session: UserSession = {
      id: `temp_${Date.now()}`, // temporary ID sampai login ke server
      username,
      role,
      currentLanguage: "indonesia", // default language
      session: {
        indo: 1,
        english: 1,
      },
      totalTrue: 0,
      totalFalse: 0,
      lastActivity: new Date().toISOString(),
      isLoggedIn: false,
    };

    await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
  }

  /**
   * Login atau register ke server
   */
  static async loginToServer(
    username: string,
    password?: string
  ): Promise<boolean> {
    try {
      // Coba login dulu
      let response = await fetch(`${API_BASE_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password: password || "" }),
      });

      // Jika login gagal, coba register
      if (!response.ok) {
        response = await fetch(`${API_BASE_URL}/users`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        });
      }

      if (response.ok) {
        const result = await response.json();
        const userData = result.data;

        // Update session dengan data dari server
        const session = await this.getUserSession();
        if (session) {
          session.id = userData.id;
          session.username = userData.username;
          session.isLoggedIn = true;
          session.lastActivity = new Date().toISOString();

          await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
        }

        return true;
      }

      return false;
    } catch (error) {
      return false;
    }
  }

  /**
   * Update bahasa yang dipilih user
   */
  static async updateCurrentLanguage(
    language: "indonesia" | "english"
  ): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.currentLanguage = language;
      session.lastActivity = new Date().toISOString();
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Update session count berdasarkan bahasa quiz yang diselesaikan
   */
  static async updateSessionCount(
    language: "indonesia" | "english"
  ): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      if (language === "indonesia") {
        session.session.indo += 1;
      } else {
        session.session.english += 1;
      }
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
        session.totalTrue += 1;
      } else {
        session.totalFalse += 1;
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
      session.totalTrue = 0;
      session.totalFalse = 0;
      session.lastActivity = new Date().toISOString();

      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Set skor langsung (untuk kompatibilitas dengan kode lama)
   */
  static async setScore(totalTrue: number, totalFalse: number): Promise<void> {
    const session = await this.getUserSession();
    if (session) {
      session.totalTrue = totalTrue;
      session.totalFalse = totalFalse;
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
      return null;
    }
  }

  /**
   * Simpan hasil quiz individual dan kirim ke server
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
            r.userId === result.userId &&
            r.type === result.type &&
            r.language === result.language &&
            r.number === result.number &&
            r.session === result.session
          )
      );

      filteredResults.push(result);

      await AsyncStorage.setItem(
        QUIZ_RESULTS_KEY,
        JSON.stringify(filteredResults)
      );

      // Update skor di session
      await this.updateScore(result.answer);

      // Kirim ke server jika user sudah login
      await this.sendQuizResultToServer(result);
    } catch (error) {
      // Error handling - silently continue
    }
  }

  /**
   * Kirim hasil quiz ke server
   */
  static async sendQuizResultToServer(result: QuizResult): Promise<boolean> {
    try {
      const session = await this.getUserSession();
      if (!session || !session.isLoggedIn) {
        return false;
      }

      const response = await fetch(`${API_BASE_URL}/answer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: session.id,
          session: result.session,
          language: result.language,
          title: result.title,
          type: result.type,
          material: result.material,
          number: result.number,
          answer: result.answer,
        }),
      });

      if (response.ok) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  }

  /**
   * Sinkronisasi semua hasil quiz yang belum terkirim ke server
   */
  static async syncPendingResults(): Promise<void> {
    try {
      const session = await this.getUserSession();
      if (!session || !session.isLoggedIn) {
        return;
      }

      const results = await this.getQuizResults();
      for (const result of results) {
        await this.sendQuizResultToServer(result);
      }
    } catch (error) {
      // Error handling - silently continue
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
      return [];
    }
  }

  /**
   * Ambil hasil quiz berdasarkan filter
   */
  static async getQuizResultsByFilter(
    questionType?: QuestionType,
    language?: Language
  ): Promise<QuizResult[]> {
    const allResults = await this.getQuizResults();

    return allResults.filter((result) => {
      if (questionType && result.type !== questionType) return false;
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
    } catch (error) {
      // Error handling - silently continue
    }
  }
}

// Utility functions untuk membuat QuizResult
export const QuizResultHelper = {
  /**
   * Buat QuizResult object untuk disimpan
   */
  async createQuizResult(
    language: Language,
    title: QuestionTitle,
    type: QuestionType,
    material: QuestionMaterial,
    number: number,
    answer: boolean,
    sessionNumber?: number
  ): Promise<QuizResult> {
    const session = await UserSessionManager.getUserSession();
    const currentSession =
      sessionNumber ||
      (language === "Indonesia"
        ? session?.session.indo || 1
        : session?.session.english || 1);

    return {
      userId: session?.id || `temp_${Date.now()}`,
      session: currentSession,
      language,
      title,
      type,
      material,
      number,
      answer,
    };
  },

  /**
   * Simpan dan kirim hasil quiz ke server
   */
  async saveAndSyncQuizResult(
    language: Language,
    title: QuestionTitle,
    type: QuestionType,
    material: QuestionMaterial,
    number: number,
    answer: boolean,
    sessionNumber?: number
  ): Promise<void> {
    const quizResult = await this.createQuizResult(
      language,
      title,
      type,
      material,
      number,
      answer,
      sessionNumber
    );

    await UserSessionManager.saveQuizResult(quizResult);
  },
};
