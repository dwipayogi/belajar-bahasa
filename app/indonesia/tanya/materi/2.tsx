import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Contoh kalimat tanya:
1. Apa yang kamu baca?
2. Siapa yang datang kemarin?
3. Di mana kamu meletakkan kunci?
4. Kapan kita akan bertemu lagi?
5. Mengapa kamu tidak mengerjakan tugas?

Struktur kalimat tanya:
1. Kata tanya (apa, siapa, di mana, kapan, mengapa, dsb)
2. Subjek (pelaku yang ditanya)
3. Predikat (kata kerja atau keadaan)`;

  return (
    <MateriTemplate
      title="Kalimat Tanya"
      content={content}
      nextRoute="/indonesia/tanya/video"
    />
  );
}
