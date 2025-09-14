import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { latihanData } from "@/data/aktif-pasif";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      showInstruction={true}
      backgroundColors={[
        Colors.LightBlue,
        Colors.Purple,
        Colors.Pink,
        Colors.Orange,
        Colors.Yellow,
      ]}
      redirectPath="/(indonesia)/aktif-pasif/latihan/1"
      nextPath="/(indonesia)/aktif-pasif/quiz"
      category="Indonesia"
      subcategory="AktifPasif"
      type="Latihan"
      showBackButton={true}
    />
  );
}
