import QuizScreen from "@/components/screens/QuizScreen";
import { quizData } from "@/data/ajakan";

export default function IndonesianQuizScreen() {
  const choiceData = quizData.filter((item) => item.type === "pilihan");

  return (
    <QuizScreen
      data={choiceData}
      originalData={quizData}
      title="Quiz"
      type="Quiz"
      material="Ajakan"
      basePath="/(indonesia)/ajakan/quiz"
    />
  );
}
