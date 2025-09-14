import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function NumbersScreen() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/(inggris)/color" as any);
  }, []);

  return null;
}
