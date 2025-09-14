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
  lastActivity: string; // ISO timestamp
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
  // In-memory cache
  private static sessionCache: UserSession | null = null;
  private static quizResultsCache: QuizResult[] = [];
  private static pendingSaves: {
    [key: string]: ReturnType<typeof setTimeout>;
  } = {};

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

    // Update cache first
    this.sessionCache = session;

    // Then persist to storage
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
      // Coba login dulu
      let response = await this.fetchWithTimeout(
        `${API_BASE_URL}/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password: password || "" }),
        }
      );

      // Jika login gagal, coba register
      if (!response.ok) {
        response = await this.fetchWithTimeout(`${API_BASE_URL}/users`, {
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

          // Update cache and storage
          this.sessionCache = session;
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
   * Persists the session to AsyncStorage with debouncing
   */
  private static async persistSession(session: UserSession): Promise<void> {
    // Clear any pending save for session
    if (this.pendingSaves[USER_SESSION_KEY]) {
      clearTimeout(this.pendingSaves[USER_SESSION_KEY]);
    }

    // Update cache immediately
    this.sessionCache = { ...session };

    // Debounce the storage operation
    this.pendingSaves[USER_SESSION_KEY] = setTimeout(async () => {
      try {
        await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
      } catch (error) {
        console.error("Failed to persist session:", error);
      }
    }, 300); // 300ms debounce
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
      await this.persistSession(session);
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
      await this.persistSession(session);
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
      await this.persistSession(session);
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
      await this.persistSession(session);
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
      await this.persistSession(session);
    }
  }

  /**
   * Ambil data session pengguna
   */
  static async getUserSession(): Promise<UserSession | null> {
    try {
      // Return cached session if available
      if (this.sessionCache) {
        return this.sessionCache;
      }

      // Otherwise fetch from storage
      const sessionData = await AsyncStorage.getItem(USER_SESSION_KEY);
      if (sessionData) {
        this.sessionCache = JSON.parse(sessionData);
        return this.sessionCache;
      }
      return null;
    } catch (error) {
      console.error("Error getting user session:", error);
      return null;
    }
  }

  /**
   * Simpan hasil quiz individual dan kirim ke server
   */
  static async saveQuizResult(result: QuizResult): Promise<void> {
    try {
      // Get current results, preferring cache if available
      let results: QuizResult[] = [];
      if (this.quizResultsCache.length > 0) {
        results = [...this.quizResultsCache];
      } else {
        const existingResults = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
        results = existingResults ? JSON.parse(existingResults) : [];
        this.quizResultsCache = results;
      }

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

      // Update cache and storage
      this.quizResultsCache = filteredResults;

      // Clear any pending save for quiz results
      if (this.pendingSaves[QUIZ_RESULTS_KEY]) {
        clearTimeout(this.pendingSaves[QUIZ_RESULTS_KEY]);
      }

      // Debounce the storage operation
      this.pendingSaves[QUIZ_RESULTS_KEY] = setTimeout(async () => {
        try {
          await AsyncStorage.setItem(
            QUIZ_RESULTS_KEY,
            JSON.stringify(filteredResults)
          );
        } catch (error) {
          console.error("Failed to save quiz results:", error);
        }
      }, 300); // 300ms debounce

      // Update skor di session
      await this.updateScore(result.answer);

      // Kirim ke server jika user sudah login
      await this.sendQuizResultToServer(result);
    } catch (error) {
      console.error("Error saving quiz result:", error);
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

      const response = await this.fetchWithTimeout(`${API_BASE_URL}/answer`, {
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

      return response.ok;
    } catch (error) {
      console.error("Error sending quiz result to server:", error);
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

      // Use Promise.allSettled to handle multiple requests more efficiently
      await Promise.allSettled(
        results.map((result) => this.sendQuizResultToServer(result))
      );
    } catch (error) {
      console.error("Error syncing pending results:", error);
    }
  }

  /**
   * Ambil semua hasil quiz
   */
  static async getQuizResults(): Promise<QuizResult[]> {
    try {
      // Return cached results if available
      if (this.quizResultsCache.length > 0) {
        return this.quizResultsCache;
      }

      // Otherwise fetch from storage
      const resultsData = await AsyncStorage.getItem(QUIZ_RESULTS_KEY);
      if (resultsData) {
        this.quizResultsCache = JSON.parse(resultsData);
        return this.quizResultsCache;
      }
      return [];
    } catch (error) {
      console.error("Error getting quiz results:", error);
      return [];
    }
  }

  /**
   * Clear caches (useful when logging out)
   */
  static clearCaches(): void {
    this.sessionCache = null;
    this.quizResultsCache = [];

    // Clear any pending saves
    Object.keys(this.pendingSaves).forEach((key) => {
      clearTimeout(this.pendingSaves[key]);
      delete this.pendingSaves[key];
    });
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
