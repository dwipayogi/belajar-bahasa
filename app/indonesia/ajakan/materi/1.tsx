import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Kalimat ajakan adalah kalimat yang isinya mengajak orang lain untuk melakukan sesuatu tanpa memaksa.

Ciri kalimat ajakan biasanya disertai dengan kata "Ayo, Mari, Yuk".

Kalimat ajakan biasanya diakhiri dengan tanda seru (!) atau titik (.)`;

  return (
    <MateriTemplate
      title="Kalimat Ajakan"
      content={content}
      nextRoute="/indonesia/ajakan/materi/2"
    />
  );
}
