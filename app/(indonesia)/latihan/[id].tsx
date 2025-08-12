import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { latihanData } from "@/data/indo";

export default function LatihanRouter() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const currentId = parseInt(id as string);
    const currentLatihan = latihanData.find(
      (latihan) => latihan.id === currentId
    );

    if (!currentLatihan) {
      router.replace("/(indonesia)/latihan/1" as any);
      return;
    }

    // Redirect to appropriate screen based on type
    if (currentLatihan.type === "pilihan") {
      router.replace(`/(indonesia)/latihan/pilihan?id=${currentId}` as any);
    } else if (currentLatihan.type === "susun") {
      router.replace(`/(indonesia)/latihan/susun?id=${currentId}` as any);
    }
  }, [id, router]);

  // Return null while redirecting
  return null;
}
