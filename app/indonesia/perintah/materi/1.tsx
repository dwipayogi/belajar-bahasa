import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Kalimat perintah adalah adalah kalimat yang digunakan untuk menyuruh seseorang untuk melakukan sesuatu.

Ciri kalimat perintah adalah kata perintah biasanya berakhiran -lah, -kan, dan -i.

Kalimat perintah diakhiri dengan tanda seru (!)`;

  return (
    <MateriTemplate
      title="Kalimat Perintah"
      content={content}
      nextRoute="/indonesia/perintah/materi/2"
    />
  );
}
