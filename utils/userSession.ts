import AsyncStorage from "@react-native-async-storage/async-storage";

// Tipe data untuk session pengguna
export interface UserSession {
  id: string; // UUID dari server
  username: string;
  role: "siswa" | "guru";
  currentLanguage: "indonesia" | "english";
  session: {
    indo: number;
    english: number;
  };
  totalTrue: number;
  totalFalse: number;
  isLoggedIn: boolean; // status login ke server
}

// Tipe untuk questionType berdasarkan bahasa
export type QuestionType =
  | "Choice"
  | "Drag_n_Drop"
  | "Fill"
  | "Guess"
  | "Listening";

// Tipe untuk questionTitle
export type QuestionTitle = "Latihan" | "Quiz";

export type QuestionMaterial =
  | "Number"
  | "Color"
  | "Family"
  | "Ajakan"
  | "Perintah"
  | "Tanya"
  | "AktifPasif";

// Tipe untuk language
export type Language = "Indonesia" | "English";

// Tipe untuk hasil quiz individual
export interface QuizResult {
  userId: string; // ID pengguna
  session: number;
  language: Language;
  title: QuestionTitle;
  type: QuestionType;
  material: QuestionMaterial;
  number: number; // Nomor pertanyaan
  answer: boolean; // true jika jawaban user benar
}

// Konfigurasi API
const API_BASE_URL = "https://isolab-ft-uny.space/api";
const API_TIMEOUT = 10000; // 10 seconds timeout for API requests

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
      isLoggedIn: false,
    };

    // Persist to storage
    await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
  }

  /**
   * Fetch with timeout
   */
  private static async fetchWithTimeout(
    url: string,
    options: RequestInit = {},
    timeout = API_TIMEOUT
  ): Promise<Response> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(id);
    return response;
  }

  /**
   * Login atau register ke server
   */
  static async loginToServer(
    username: string,
    password?: string
  ): Promise<boolean> {
    try {
      const response = await this.fetchWithTimeout(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const result = await response.json();
        const userData = result.data;

        // Update session dengan data dari server
        const session = await this.getUserSession();
        if (session) {
          session.id = userData.id;
          session.username = userData.username;
          session.isLoggedIn = true;

          // Update storage
          await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
        }

        return true;
      }

      return false;
    } catch (error) {
      console.error("Login error:", error);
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
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
    }
  }

  /**
   * Ambil data session pengguna
   */
  static async getUserSession(): Promise<UserSession | null> {
    try {
      const sessionData = await AsyncStorage.getItem(USER_SESSION_KEY);
      if (sessionData) {
        return JSON.parse(sessionData);
      }
      return null;
    } catch (error) {
      console.error("Error getting user session:", error);
      return null;
    }
  }
}

// Utility functions untuk membuat QuizResult
export const QuizResultHelper = {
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
    try {
      // Dapatkan session pengguna
      const session = await UserSessionManager.getUserSession();

      // Tentukan nomor sesi berdasarkan bahasa
      const currentSession =
        sessionNumber ||
        (language === "Indonesia"
          ? session?.session.indo || 1
          : session?.session.english || 1);

      // Buat objek hasil quiz
      const quizResult: QuizResult = {
        userId: session?.id || "unknown",
        session: currentSession,
        language,
        title,
        type,
        material,
        number,
        answer,
      };

      // Ambil hasil yang sudah ada dari storage
      const existingResults = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
      const results: QuizResult[] = existingResults
        ? JSON.parse(existingResults)
        : [];

      // Cari apakah sudah ada entry yang sama (unique by userId, session, language, title, type, material, number)
      const matchIndex = results.findIndex(
        (r) =>
          r.userId === quizResult.userId &&
          r.session === quizResult.session &&
          r.language === quizResult.language &&
          r.title === quizResult.title &&
          r.type === quizResult.type &&
          r.material === quizResult.material &&
          r.number === quizResult.number
      );

      if (matchIndex !== -1) {
        // Jika sudah ada, update jika berbeda
        const existing = results[matchIndex];
        if (existing.answer !== quizResult.answer) {
          // Sesuaikan skor di session jika ada perbedaan jawaban
          if (session) {
            // Kurangi dari total sebelumnya, lalu tambahkan ke yang baru
            if (existing.answer) {
              session.totalTrue = Math.max(0, session.totalTrue - 1);
            } else {
              session.totalFalse = Math.max(0, session.totalFalse - 1);
            }

            if (quizResult.answer) {
              session.totalTrue += 1;
            } else {
              session.totalFalse += 1;
            }

            // Simpan session yang telah diperbarui
            await AsyncStorage.setItem(
              USER_SESSION_KEY,
              JSON.stringify(session)
            );
          }

          // Update jawaban pada hasil yang ada
          results[matchIndex] = { ...existing, answer: quizResult.answer };
          await AsyncStorage.setItem(QUIZ_RESULTS_KEY, JSON.stringify(results));
        } else {
          // Jika jawaban sama, tidak perlu menyimpan ulang
        }
      } else {
        // Jika belum ada, tambahkan baru dan update skor session
        if (session) {
          if (answer) {
            session.totalTrue += 1;
          } else {
            session.totalFalse += 1;
          }
          await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
        }

        results.push(quizResult);
        await AsyncStorage.setItem(QUIZ_RESULTS_KEY, JSON.stringify(results));
      }
    } catch (error) {
      console.error("Error saving quiz result:", error);
    }
  },

  /**
   * Mengirim hasil quiz ke server
   */
  async sendQuizResultToServer() {
    try {
      await UserSessionManager.getUserSession();

      const existingResults = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
      const results: QuizResult[] = existingResults
        ? JSON.parse(existingResults)
        : [];

      if (results.length === 0) {
        console.log("No quiz results to sync");
        return;
      }

      const payload = {
        answers: results,
      };

      const response = await fetch(`${API_BASE_URL}/answer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Hapus hasil yang sudah terkirim
        await AsyncStorage.removeItem(QUIZ_RESULTS_KEY);
      } else {
      }
    } catch (error) {
      console.error("Error sending quiz results to server:", error);
    }
  },
};
