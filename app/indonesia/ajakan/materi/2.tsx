import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Contoh kalimat ajakan:
1. Ayo kita bermain bola!
2. Mari kita belajar bersama.
3. Yuk kita makan siang!
4. Ayo kita menjaga kebersihan lingkungan.
5. Mari kita menanam pohon di halaman sekolah.

Struktur kalimat ajakan:
1. Kata ajakan (Ayo, Mari, Yuk)
2. Subjek (kita, kalian, teman-teman)
3. Predikat (kata kerja yang mengajak)
4. Objek (benda atau kegiatan yang diajak)
5. Keterangan (tempat, waktu, cara, dsb) - opsional`;

  return (
    <MateriTemplate
      title="Kalimat Ajakan"
      content={content}
      nextRoute="/indonesia/ajakan/video"
    />
  );
}
