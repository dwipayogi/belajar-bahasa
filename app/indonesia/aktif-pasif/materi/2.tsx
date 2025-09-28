import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `1. Kalimat Aktif

Kalimat aktif adalah kalimat yang subjeknya melakukan perbuatan atau tindakan.

Ciri kalimat aktif adalah subjek melakukan tindakan, kata kerja tidak berimbuhan me-.

Contoh kata kerja aktif: melihat, menulis, membaca, membeli, mencuci, memotong dan lain-lain.

Contoh kalimat aktif:
1. Ibu membeli buah
2. Adik mencuci baju
3. Ayah menulis surat
4. Kakak memotong kue

Struktur kalimat aktif:
1. Subjek (pelaku tindakan), contoh: Ibu
2. Predikat (kata kerja), contoh: membeli
3. Objek (benda atau kegiatan yang dikenai tindakan), contoh: buah`;

  return (
    <MateriTemplate
      title="Kalimat Aktif dan Pasif"
      content={content}
      nextRoute="/indonesia/aktif-pasif/materi/3"
    />
  );
}
