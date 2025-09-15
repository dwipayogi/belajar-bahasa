import QuizScreen from "@/components/screens/QuizScreen";
import { latihanData } from "@/data/perintah";

export default function IndonesianPracticeScreen() {
  // Filter only choice questions
  const choiceData = latihanData.filter((item) => item.type === "pilihan");

  return (
    <QuizScreen
      data={choiceData}
      originalData={latihanData}
      title="Latihan"
      type="Latihan"
      material="Perintah"
      basePath="/(indonesia)/perintah/latihan"
      showPreviousButton={true}
    />
  );
}
