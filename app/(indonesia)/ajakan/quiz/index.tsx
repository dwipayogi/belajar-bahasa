import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanQuiz() {
  return (
    <Tujuan
      title="Kerjakan kuis untuk menguji pemahamanmu tentang kalimat ajakan"
      buttonTitle="Kerjakan"
      navigationPath="/(indonesia)/ajakan/quiz/1"
      buttonColor={Colors.Purple}
    />
  );
}
