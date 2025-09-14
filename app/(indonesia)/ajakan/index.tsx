import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanIndex() {
  return (
    <Tujuan
      title="Tujuan: Mengenal dan membuat kalimat ajakan"
      buttonTitle="Mulai Belajar"
      navigationPath="/(indonesia)/ajakan/materi"
      buttonColor={Colors.Purple}
    />
  );
}
