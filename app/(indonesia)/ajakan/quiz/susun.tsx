import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { quizData } from "@/data/ajakan";

export default function SusunQuizScreen() {
  return (
    <SusunScreen
      data={quizData}
      title="Quiz"
      showInstruction={false}
      backgroundColors={[Colors.LightBlue, Colors.Yellow]}
      redirectPath="/(indonesia)/ajakan/quiz/1"
      nextPath="/finish"
      category="Indonesia"
      subcategory="Ajakan"
      type="Quiz"
      showBackButton={false}
    />
  );
}