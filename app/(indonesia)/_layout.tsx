import { Stack } from "expo-router/stack";

export default function IndonesiaLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="indonesia" options={{ headerShown: false }} />
      <Stack.Screen name="ajakan" options={{ headerShown: false }} />
      <Stack.Screen name="aktif-pasif" options={{ headerShown: false }} />
      <Stack.Screen name="perintah" options={{ headerShown: false }} />
      <Stack.Screen name="tanya" options={{ headerShown: false }} />
    </Stack>
  );
}
