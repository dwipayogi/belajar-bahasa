import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function PerintahIndex() {
  return (
    <Tujuan
      title="Tujuan: Mengenal dan membuat kalimat perintah"
      buttonTitle="Mulai Belajar"
      navigationPath="/(indonesia)/perintah/materi"
      buttonColor={Colors.Purple}
    />
  );
}
