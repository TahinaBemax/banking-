import { Stack } from "expo-router";
import 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen name="(setting)" options={{ headerShown: false }} />
      {/* <Stack.Screen name="(home)" options={{ headerShown: false }} /> */}
    </Stack>
  );
}
