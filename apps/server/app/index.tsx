import { Stack } from 'expo-router';
import { Settings } from 'lucide-react-native';
import { View } from 'react-native';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Icon,
  Text,
} from 'ui';

const SCREEN_OPTIONS = {
  title: 'Remnap Server',
  headerTransparent: false,
  headerRight: () => <SettingsButton />,
};

type Client = {
  deviceId: string;
  name: string;
  status: 'connected' | 'disconnected';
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

type IPv4 = `${number}.${number}.${number}.${number}`;

type SpecShape = Record<string, { name: string; default: unknown }>;

type ConfigFromSpec<S extends SpecShape> = {
  [K in keyof S]: {
    name: S[K] extends { name: infer N extends string } ? N : string;
    value: S[K]['default'];
  };
};
type ValuesOf<S extends SpecShape> = { [K in keyof S]: S[K]['default'] };
type Overrides<S extends SpecShape> = Partial<ValuesOf<S>>;

const makeSpec = <S extends SpecShape>(spec: S) => spec;

const CONFIG_SPEC = makeSpec({
  resolution: {
    name: 'Video Resolution' as string,
    default: '1080p' as '1080p' | '720p' | '4K',
  },
  ipAddress: {
    name: 'Server IP Address' as string,
    default: '192.168.0.4' as IPv4,
  },
  port: {
    name: 'Server Port' as string,
    default: 8080 as number,
  },
} as const);

type Config = ConfigFromSpec<typeof CONFIG_SPEC>;

function initConfig<S extends SpecShape>(spec: S, overrides?: Overrides<S>) {
  const cfg = {} as ConfigFromSpec<S>;
  for (const key of Object.keys(spec) as Array<keyof S>) {
    const item = spec[key];
    const value =
      (overrides && (overrides[key] as S[typeof key]['default'] | undefined)) ??
      item.default;
    (cfg as Record<string, unknown>)[key as string] = {
      name: item.name ?? String(key),
      value,
    };
  }
  return cfg;
}

const config: Config = initConfig(CONFIG_SPEC, {
  resolution: '720p',
  ipAddress: '192.168.0.1',
});

function mapObject<T extends object, K extends keyof T, R>(
  obj: T,
  fn: (key: K, value: T[K]) => R,
): R[] {
  return (Object.keys(obj) as K[]).map((key) => fn(key, obj[key]));
}

function ConfigItem({ config }: { config: Config[keyof Config] }) {
  return (
    <View className="flex-row items-center justify-between p-4">
      <Text className="font-medium">{config.name}</Text>
      <Text>{config.value}</Text>
    </View>
  );
}

function ConfigCard({ config }: { config: Config }) {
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

function SettingsButton() {
  return (
    <Button
      onPressIn={() => console.log('Settings pressed')}
      size="icon"
      variant="ghost"
      className="web:mx-4 ios:size-9 rounded-full"
    >
      <Icon as={Settings} className="size-5 text-gray-600 dark:text-gray-300" />
    </Button>
  );
}
