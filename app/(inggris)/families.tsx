import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function FamiliesScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the first family member
    router.replace("/(inggris)/family/1" as any);
  }, []);

  return null;
}
