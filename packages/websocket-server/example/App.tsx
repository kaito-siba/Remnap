import * as WebSocketServer from 'expo-websocket-server';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Theme: {WebSocketServer.getTheme()}</Text>
    </View>
  );
}
