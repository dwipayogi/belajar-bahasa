import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { latihanData } from "@/data/aktif-pasif";

export default function LatihanRouter() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const currentId = parseInt(id as string);
    const currentLatihan = latihanData.find(
      (latihan) => latihan.id === currentId
    );

    if (!currentLatihan) {
      router.replace("/(indonesia)/aktif-pasif/latihan/1" as any);
      return;
    }

    if (currentLatihan.type === "pilihan") {
      router.replace(`/(indonesia)/aktif-pasif/latihan/pilihan?id=${currentId}` as any);
    } else if (currentLatihan.type === "susun") {
      router.replace(`/(indonesia)/aktif-pasif/latihan/susun?id=${currentId}` as any);
    }
  }, [id, router]);

  return null;
}
