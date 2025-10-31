import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import "./global.css"

export default function App() {
  return (
    <View>
      <Text className="text-xl font-bold text-blue-500">
        Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}
