import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `2. Kalimat Pasif

Kalimat pasif adalah kalimat yang subjeknya dikenai perbuatan atau tindakan.

Ciri kalimat pasif adalah subjek dikenai tindakan, kata kerja berimbuhan di-.

Contoh kata kerja pasif: dilihat, ditulis, dibaca, dibeli, dicuci dan lain-lain.

Contoh kalimat pasif:
1. Buah dibeli ibu
2. Baju dicuci adik
3. Surat ditulis ayah
4. Kue dipotong kakak

Struktur kalimat pasif:
1. Subjek (pelaku tindakan), contoh: Buah
2. Predikat (kata kerja), contoh: dibeli
3. Objek (benda atau kegiatan yang dikenai tindakan), contoh: ibu`;

  return (
    <MateriTemplate
      title="Kalimat Aktif dan Pasif"
      content={content}
      nextRoute="/indonesia/aktif-pasif/video"
    />
  );
}
