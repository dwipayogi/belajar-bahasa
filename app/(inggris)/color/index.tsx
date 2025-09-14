import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanIndex() {
  return (
    <Tujuan
      title="Tujuan: Siswa dapat memahami warna dalam bahasa Inggris"
      buttonTitle="Mulai Belajar"
      navigationPath="/(inggris)/color/1"
      buttonColor={Colors.Purple}
    />
  );
}
