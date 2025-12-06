// app/pdf.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

const PdfScreen: React.FC = () => {
  const pdfUrl: string =
    "https://docs.google.com/viewer?url=https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return (
    <View style={styles.container}>
      <WebView source={{ uri: pdfUrl }} style={styles.webview} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default PdfScreen;
