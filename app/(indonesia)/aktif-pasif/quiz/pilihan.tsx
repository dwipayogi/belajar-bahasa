import QuizScreen from "@/components/screens/QuizScreen";
import { quizData } from "@/data/aktif-pasif";

export default function IndonesianQuizScreen() {
  // Filter only choice questions
  const choiceData = quizData.filter((item) => item.type === "pilihan");

  return (
    <QuizScreen
      data={choiceData}
      originalData={quizData}
      title="Quiz"
      type="Quiz"
      material="AktifPasif"
      basePath="/(indonesia)/aktif-pasif/quiz"
    />
  );
}
