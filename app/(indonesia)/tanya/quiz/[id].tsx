import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { quizData } from "@/data/tanya";

export default function QuizRouter() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const currentId = parseInt(id as string);
    const currentQuiz = quizData.find(
      (quiz) => quiz.id === currentId
    );

    if (!currentQuiz) {
      router.replace("/(indonesia)/tanya/quiz/1" as any);
      return;
    }

    if (currentQuiz.type === "pilihan") {
      router.replace(`/(indonesia)/tanya/quiz/pilihan?id=${currentId}` as any);
    } else if (currentQuiz.type === "susun") {
      router.replace(`/(indonesia)/tanya/quiz/susun?id=${currentId}` as any);
    }
  }, [id, router]);

  return null;
}
