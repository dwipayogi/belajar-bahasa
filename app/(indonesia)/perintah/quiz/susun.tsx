import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { quizData } from "@/data/perintah";

export default function SusunQuizScreen() {
  return (
    <SusunScreen
      data={quizData}
      title="Quiz"
      showInstruction={true}
      backgroundColors={[Colors.LightBlue, Colors.Yellow]}
      redirectPath="/(indonesia)/perintah/quiz/1"
      nextPath="/finish"
      category="Indonesia"
      subcategory="Perintah"
      type="Quiz"
      showBackButton={false}
    />
  );
}