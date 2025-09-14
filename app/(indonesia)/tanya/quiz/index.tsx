import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function TanyaQuiz() {
  return (
    <Tujuan
      title="Kerjakan kuis untuk menguji pemahamanmu tentang kalimat tanya"
      buttonTitle="Mulai Kerjakan"
      navigationPath="/(indonesia)/tanya/quiz/1"
      buttonColor={Colors.Purple}
    />
  );
}
