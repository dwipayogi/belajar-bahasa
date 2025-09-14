import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanIndex() {
  return (
    <Tujuan
      title="Tujuan: Siswa dapat menyebutkan nama anggota keluarga dalam bahasa Inggris"
      buttonTitle="Mulai Belajar"
      navigationPath="/(inggris)/family/1"
      buttonColor={Colors.Purple}
    />
  );
}
