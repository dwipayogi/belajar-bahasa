import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanIndex() {
  return (
    <Tujuan
      title="Tujuan: Siswa dapat memahami angka dalam bahasa Inggris"
      buttonTitle="Mulai Belajar"
      navigationPath="/english/number/0"
      buttonColor={Colors.Purple}
    />
  );
}
