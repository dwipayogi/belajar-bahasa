import Tujuan from "@/components/tujuanComponent";
import { Colors } from "@/constants/Colors";

export default function PerintahQuiz() {
  return (
    <Tujuan
      title="Kerjakan kuis untuk menguji pemahamanmu tentang kalimat perintah"
      buttonTitle="Mulai Kerjakan"
      navigationPath="/(indonesia)/perintah/quiz/1"
      buttonColor={Colors.Purple}
    />
  );
}
