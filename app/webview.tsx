// app/webview.tsx
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
// useLocalSearchParams dan useNavigation dari Expo Router
import { useLocalSearchParams, useNavigation } from "expo-router";

// Mendefinisikan tipe untuk parameter yang diharapkan (sama seperti di index.tsx)
interface WebviewParams {
  title: string;
  uri: string;
}

const WebViewerScreen: React.FC = () => {
  // useLocalSearchParams secara default mengembalikan string | string[]
  // Kita perlu memastikannya sebagai tipe WebviewParams
  const params = useLocalSearchParams() as unknown as WebviewParams;
  const { uri, title } = params;
  const navigation = useNavigation();

  // Menggunakan useEffect untuk mengatur judul layar secara dinamis
  useEffect(() => {
    if (title) {
      // navigation.setOptions() dari React Navigation
      navigation.setOptions({ title });
    }
  }, [title, navigation]);

  // Handle case jika URI tidak ditemukan
  if (!uri) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Error: URI atau Title navigasi tidak ditemukan.
        </Text>
      </View>
    );
  }

  return (
    <WebView
      style={styles.container}
      // Kita cast uri ke String jika ia berasal dari useLocalSearchParams
      source={{ uri: String(uri) }}
      renderLoading={() => (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      startInLoadingState={true}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  errorText: {
    padding: 20,
    textAlign: "center",
    color: "red",
  },
});

export default WebViewerScreen;
