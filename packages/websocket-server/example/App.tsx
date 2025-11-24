import * as WebSocketServer from 'expo-websocket-server';
import { Button, Text, View } from 'react-native';

export default function App() {
  const theme = WebSocketServer.getTheme();
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Theme: {WebSocketServer.getTheme()}</Text>
      <Button
        title={`Set theme to ${nextTheme}`}
        onPress={() => WebSocketServer.setTheme(nextTheme)}
      />
    </View>
  );
}
