import type { Client } from '@internal/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Text,
} from '@internal/ui';
import { SettingsButton } from '@internal/ui/src/primitive/button';
import {
  CONFIG_SPEC,
  initConfig,
  mapObject,
  type ServerConfig,
} from '@internal/util';
import { Stack } from 'expo-router';
import { View } from 'react-native';

const SCREEN_OPTIONS = {
  title: 'Remnap Server',
  headerTransparent: false,
  headerRight: () => <SettingsButton />,
};

const clients: Client[] = [
  {
    deviceId: 'device-1',
    name: 'John’s iPhone',
    status: 'connected',
  },
  {
    deviceId: 'device-2',
    name: 'Jane’s iPad',
    status: 'disconnected',
  },
];

function ClientItem({ client }: { client: Client }) {
  return (
    <View
      id={client.deviceId}
      className="flex-row items-center justify-between p-4"
    >
      <Text className="font-medium">{client.name}</Text>
      <Text
        className={
          client.status === 'connected' ? 'text-green-500' : 'text-red-500'
        }
      >
        {client.status}
      </Text>
    </View>
  );
}

function ClientsCard({ clients }: { clients: Client[] }) {
  return (
    <View className="flex-1">
      <Card>
        <CardHeader>
          <CardTitle>Clients</CardTitle>
          <CardDescription>Websocket clients and their status.</CardDescription>
        </CardHeader>
        <CardContent>
          {clients.map((client) => (
            <ClientItem key={client.deviceId} client={client} />
          ))}
        </CardContent>
      </Card>
    </View>
  );
}

const config: ServerConfig = initConfig(CONFIG_SPEC, {
  resolution: '720p',
  ipAddress: '192.168.0.1',
});

function ConfigItem({ config }: { config: ServerConfig[keyof ServerConfig] }) {
  return (
    <View className="flex-row items-center justify-between p-4">
      <Text className="font-medium">{config.name}</Text>
      <Text>{config.value}</Text>
    </View>
  );
}

function ConfigCard({ config }: { config: ServerConfig }) {
  return (
    <View className="flex-1">
      <Card>
        <CardHeader>
          <CardTitle>Config</CardTitle>
          <CardDescription>Websocket server configuration.</CardDescription>
        </CardHeader>
        <CardContent>
          {mapObject(config, (_, cfg) => (
            <ConfigItem key={cfg.name} config={cfg} />
          ))}
        </CardContent>
        )
      </Card>
    </View>
  );
}

export default function Screen() {
  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 items-start justify-center gap-8 p-4">
        <View className="w-100% flex-row gap-2 p-4">
          <ClientsCard clients={clients} />
          <ConfigCard config={config} />
        </View>
      </View>
    </>
  );
}
