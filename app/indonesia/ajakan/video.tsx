import VideoScreen from "@/components/screens/VideoScreen";

export default function AjakanVideoScreen() {
  return (
    <VideoScreen
      videoTitle="Kalimat Ajakan"
      videoSource={require("@/assets/videos/kalimat-ajakan.mp4")}
      nextRoute="/indonesia/ajakan/latihan/1"
    />
  );
}
