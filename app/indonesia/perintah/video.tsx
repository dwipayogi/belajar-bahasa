import VideoScreen from "@/components/screens/VideoScreen";

export default function PerintahVideoScreen() {
  return (
    <VideoScreen
      videoTitle="Kalimat Perintah"
      videoSource={require("@/assets/videos/kalimat-perintah.mp4")}
      nextRoute="/indonesia/perintah/latihan/1"
    />
  );
}
