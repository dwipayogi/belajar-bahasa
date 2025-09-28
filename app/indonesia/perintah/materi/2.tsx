import MateriTemplate from "@/components/screens/MateriScreen";

export default function MateriScreen() {
  const content = `Contoh kalimat perintah:
1. Bacalah buku itu!
2. Tolong ambilkan air minum!
3. Kerjakan tugasmu sekarang juga!
4. Dengarkan penjelasan gurumu!
5. Datangi rumah nenek setiap minggu!

Struktur kalimat perintah:
1. Kata perintah (perintah yang diakhiri -lah, -kan, dan -i)
2. Objek (benda atau kegiatan yang diperintahkan)
3. Keterangan (tempat, waktu, cara, dsb) - opsional`;

  return (
    <MateriTemplate
      title="Kalimat Perintah"
      content={content}
      nextRoute="/indonesia/perintah/video"
    />
  );
}
