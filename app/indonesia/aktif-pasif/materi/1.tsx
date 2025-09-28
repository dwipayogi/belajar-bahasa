import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Kata kerja ialah kata yang menyatakan suatu keadaan, proses, atau kegiatan.

Dalam kalimat, kata kerja menduduki posisi predikat (P).

Jenis kata kerja dibedakan menjadi dua, yaitu:
1. Kata kerja aktif
2. Kata kerja pasif`;

  return (
    <MateriTemplate
      title="Kalimat Aktif dan Pasif"
      content={content}
      nextRoute="/indonesia/aktif-pasif/materi/2"
    />
  );
}
