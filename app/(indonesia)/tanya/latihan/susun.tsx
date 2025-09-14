import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { latihanData } from "@/data/tanya";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      showInstruction={true}
      backgroundColors={[Colors.LightBlue, Colors.Yellow]}
      redirectPath="/(indonesia)/tanya/latihan/1"
      nextPath="/(indonesia)/tanya/quiz"
      category="Indonesia"
      subcategory="Tanya"
      type="Latihan"
      showBackButton={true}
    />
  );
}