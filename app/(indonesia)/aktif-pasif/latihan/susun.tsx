import SusunScreen from "@/components/screens/SusunScreen";
import { latihanData } from "@/data/aktif-pasif";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      redirectPath="/(indonesia)/aktif-pasif/latihan/1"
      nextPath="/(indonesia)/aktif-pasif/quiz"
      category="Indonesia"
      subcategory="AktifPasif"
      type="Latihan"
      showBackButton={true}
    />
  );
}
