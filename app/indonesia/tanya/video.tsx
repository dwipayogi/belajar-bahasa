import VideoScreen from "@/components/screens/VideoScreen";

export default function TanyaVideoScreen() {
  return (
    <VideoScreen
      videoTitle="Kalimat Tanya"
      videoSource={require("@/assets/videos/kalimat-tanya.mp4")}
      nextRoute="/indonesia/tanya/latihan/1"
    />
  );
}
