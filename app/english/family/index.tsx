import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function FamilyIndex() {
  return (
    <Tujuan
      title="Siswa dapat menyebutkan nama anggota keluarga dalam bahasa Inggris"
      imageSource={require("@/assets/images/icon/family.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/english/family/1"
      buttonColor={Colors.Purple}
    />
  );
}
