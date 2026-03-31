import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';


export default function App() {{
  return (
<View style={styles.container}>
<Text style={styles.title}>Hello from Expo! 👋</Text>
<Text style={styles.subtitle}>Running offline mode, no Android Studio/Xcode.</Text>
<Button title="Ping" onPress={() => Alert.alert('It works!')} />
<StatusBar style="auto" />

</View>
  );
}}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 16 }
});
