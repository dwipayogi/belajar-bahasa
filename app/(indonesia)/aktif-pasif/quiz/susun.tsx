import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { quizData } from "@/data/aktif-pasif";

export default function SusunQuizScreen() {
  return (
    <SusunScreen
      data={quizData}
      title="Latihan"
      showInstruction={true}
      backgroundColors={[
        Colors.LightBlue,
        Colors.Purple,
        Colors.Green,
        Colors.Pink,
        Colors.Orange,
        Colors.Yellow,
      ]}
      redirectPath="/(indonesia)/aktif-pasif/quiz/1"
      nextPath="/finish"
      category="Indonesia"
      subcategory="AktifPasif"
      type="Quiz"
      showBackButton={false}
    />
  );
}