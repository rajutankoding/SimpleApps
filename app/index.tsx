// app/index.tsx
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

// Interface untuk parameter yang akan dikirimkan ke layar WebView
interface WebviewParams {
  title: string;
  uri: string;
}

export default function HomeScreen() {
  const router = useRouter();

  // Mendefinisikan tipe untuk fungsi navigasi
  const navigateToWebView = ({ title, uri }: WebviewParams) => {
    // Navigasi menggunakan path dan passing params
    router.push({
      pathname: "/webview",
      params: { title, uri },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>4 Menu Aplikasi Sederhana</Text>

      {/* 1. PDF Viewer - Rute ke /pdf */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push("/pdf")}
      >
        <Text style={styles.buttonText}>1. Tampilkan File PDF</Text>
      </TouchableOpacity>

      {/* 2. Google Drive - Rute ke /webview dengan params */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() =>
          navigateToWebView({
            title: "Google Drive",
            uri: "https://drive.google.com/drive/folders/1Io4ezIUMNE78CTHjnuURQlTzNIQ3RLvQ",
          })
        }
      >
        <Text style={styles.buttonText}>2. WebView Google Drive</Text>
      </TouchableOpacity>

      {/* 3. Google Spreadsheet - Rute ke /webview dengan params */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() =>
          navigateToWebView({
            title: "Google Spreadsheet",
            uri: "https://docs.google.com/spreadsheets/d/1Vu-ftk-ul18TumchkFlx9xVMSrGqQIqBp9QMt0lW8vo/edit?gid=1920227966#gid=1920227966",
          })
        }
      >
        <Text style={styles.buttonText}>3. WebView Google Spreadsheet</Text>
      </TouchableOpacity>

      {/* 4. Google Form - Rute ke /webview dengan params */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() =>
          navigateToWebView({
            title: "Google Form",
            uri: "https://docs.google.com/forms/d/e/1FAIpQLSda7ijiG-_l03Q0zt7ScSPOhK-sZN5-mnMMEE94_1WM3VU_UQ/viewform?usp=dialog",
          })
        }
      >
        <Text style={styles.buttonText}>4. WebView Google Form</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- Styling ---
interface Style {
  container: ViewStyle;
  title: TextStyle;
  menuButton: ViewStyle;
  buttonText: TextStyle;
}

const styles = StyleSheet.create<Style>({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: Constants.statusBarHeight + 10,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#333",
  },
  menuButton: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
