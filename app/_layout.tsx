// app/_layout.tsx
import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack>
      {/* Rute Home */}
      <Stack.Screen name="index" options={{ title: "Menu Utama (TSX)" }} />

      {/* Rute pdf */}
      <Stack.Screen name="pdf" options={{ title: "PDF Viewer" }} />

      {/* Rute webview (akan disetel judulnya secara dinamis) */}
      <Stack.Screen name="webview" options={{ title: "Web View" }} />
    </Stack>
  );
}
