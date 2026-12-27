import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { PantallaInicio } from "@/components";
import { JornadaProvider } from "@/state/JornadaContext";
import { colores } from "@/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <JornadaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colores.fondo },
          }}
        />
        <PantallaInicio />
      </JornadaProvider>
    </SafeAreaProvider>
  );
}
