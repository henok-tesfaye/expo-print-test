import { StatusBar } from 'expo-status-bar';
import * as Print from 'expo-print';
import { Button, StyleSheet, Text, View } from 'react-native';

const printPdf = async () => {
  const pdfUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
  const result = await Print.printAsync({ uri: pdfUrl });
  console.log(result);
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <Button title="Print PDF" onPress={printPdf} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
