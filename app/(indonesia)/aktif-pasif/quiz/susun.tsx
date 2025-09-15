import SusunScreen from "@/components/screens/SusunScreen";
import { quizData } from "@/data/aktif-pasif";

export default function SusunQuizScreen() {
  return (
    <SusunScreen
      data={quizData}
      title="Quiz"
      redirectPath="/(indonesia)/aktif-pasif/quiz/1"
      nextPath="/finish"
      category="Indonesia"
      subcategory="AktifPasif"
      type="Quiz"
      showBackButton={false}
    />
  );
}