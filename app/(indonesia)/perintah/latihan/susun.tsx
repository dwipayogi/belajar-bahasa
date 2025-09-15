import SusunScreen from "@/components/screens/SusunScreen";
import { latihanData } from "@/data/perintah";

export default function SusunLatihanScreen() {
  return (
    <SusunScreen
      data={latihanData}
      title="Latihan"
      redirectPath="/(indonesia)/perintah/latihan/1"
      nextPath="/(indonesia)/perintah/quiz"
      category="Indonesia"
      subcategory="Perintah"
      type="Latihan"
      showBackButton={true}
    />
  );
}