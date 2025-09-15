import QuizScreen from "@/components/screens/QuizScreen";
import { latihanData } from "@/data/aktif-pasif";

export default function IndonesianPracticeScreen() {
  // Filter only choice questions
  const choiceData = latihanData.filter((item) => item.type === "pilihan");

  return (
    <QuizScreen
      data={choiceData}
      originalData={latihanData}
      title="Latihan"
      type="Latihan"
      material="AktifPasif"
      basePath="/(indonesia)/aktif-pasif/latihan"
      showPreviousButton={true}
    />
  );
}
