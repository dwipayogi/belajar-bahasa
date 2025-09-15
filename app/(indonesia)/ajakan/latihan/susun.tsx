import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { latihanData } from "@/data/ajakan";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      redirectPath="/(indonesia)/ajakan/latihan/1"
      nextPath="/(indonesia)/ajakan/quiz"
      category="Indonesia"
      subcategory="Ajakan"
      type="Latihan"
      showBackButton={true}
    />
  );
}