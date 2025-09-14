import SusunScreen from "@/components/screens/SusunScreen";
import { Colors } from "@/constants/Colors";
import { latihanData } from "@/data/perintah";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      showInstruction={true}
      backgroundColors={[Colors.LightBlue, Colors.Yellow]}
      redirectPath="/(indonesia)/perintah/latihan/1"
      nextPath="/(indonesia)/perintah/quiz"
      category="Indonesia"
      subcategory="Perintah"
      type="Latihan"
      showBackButton={true}
    />
  );
}