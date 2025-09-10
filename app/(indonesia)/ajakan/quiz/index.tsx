import Tujuan from "@/components/tujuanComponent";
import { Colors } from "@/constants/Colors";

export default function AjakanQuiz() {
  return (
    <Tujuan
      title="Kerjakan kuis untuk menguji pemahamanmu tentang kalimat ajakan"
      buttonTitle="Mulai Kerjakan"
      navigationPath="/(indonesia)/ajakan/quiz/1"
      buttonColor={Colors.Purple}
    />
  );
}
