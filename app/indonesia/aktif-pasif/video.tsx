import VideoScreen from "@/components/screens/VideoScreen";

export default function AktifPasifVideoScreen() {
  return (
    <VideoScreen
      videoTitle="Kalimat Aktif dan Pasif"
      videoSource={require("@/assets/videos/kalimat-aktif-pasif.mp4")}
      nextRoute="/indonesia/aktif-pasif/latihan/1"
    />
  );
}
