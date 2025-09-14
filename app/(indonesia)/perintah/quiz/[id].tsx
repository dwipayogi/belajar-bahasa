import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { quizData } from "@/data/perintah";

export default function QuizRouter() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const currentId = parseInt(id as string);
    const currentQuiz = quizData.find(
      (quiz) => quiz.id === currentId
    );

    if (!currentQuiz) {
      router.replace("/(indonesia)/perintah/quiz/1" as any);
      return;
    }

    if (currentQuiz.type === "pilihan") {
      router.replace(`/(indonesia)/perintah/quiz/pilihan?id=${currentId}` as any);
    } else if (currentQuiz.type === "susun") {
      router.replace(`/(indonesia)/perintah/quiz/susun?id=${currentId}` as any);
    }
  }, [id, router]);

  return null;
}
