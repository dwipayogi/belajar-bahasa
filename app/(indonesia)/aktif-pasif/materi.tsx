import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Kata kerja ialah kata yang menyatakan suatu keadaan, proses, atau kegiatan.

Dalam kalimat, kata kerja menduduki posisi predikat (P).

Jenis kata kerja dibedakan menjadi dua, yaitu:
1. Kata kerja aktif
2. Kata kerja pasif

1. Kalimat Aktif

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
3. Objek (benda atau kegiatan yang dikenai tindakan), contoh: buah

2. Kalimat Pasif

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
      nextRoute="/(indonesia)/aktif-pasif/video"
    />
  );
}
