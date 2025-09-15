import SusunScreen from "@/components/screens/SusunScreen";
import { latihanData } from "@/data/tanya";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      redirectPath="/(indonesia)/tanya/latihan/1"
      nextPath="/(indonesia)/tanya/quiz"
      category="Indonesia"
      subcategory="Tanya"
      type="Latihan"
      showBackButton={true}
    />
  );
}