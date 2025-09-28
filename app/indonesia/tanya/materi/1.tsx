import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Kalimat tanya adalah kalimat yang ingin mengetahui jawaban terhadap suatu masalah atau keadaan.

Ciri kalimat tanya adalah kata tanya seperti "apa", "siapa", "di mana", "kapan", dan "mengapa".

Kalimat tanya diakhiri dengan tanda tanya (?) `;

  return (
    <MateriTemplate
      title="Kalimat Tanya"
      content={content}
      nextRoute="/indonesia/tanya/materi/2"
    />
  );
}
