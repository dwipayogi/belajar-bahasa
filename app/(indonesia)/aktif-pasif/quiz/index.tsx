import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AktifPasifQuiz() {
  return (
    <Tujuan
      title="Kerjakan kuis untuk menguji pemahamanmu tentang kalimat aktif dan pasif"
      buttonTitle="Mulai Kerjakan"
      navigationPath="/(indonesia)/aktif-pasif/quiz/1"
      buttonColor={Colors.Purple}
    />
  );
}
