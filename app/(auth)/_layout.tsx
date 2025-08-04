import { Stack } from "expo-router/stack";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="siswa" options={{ headerShown: false }} />
      <Stack.Screen name="guru" options={{ headerShown: false }} />
    </Stack>
  );
}
