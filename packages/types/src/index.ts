export type Client = {
  deviceId: string;
  name: string;
  status: 'connected' | 'disconnected';
};

type IPv4 = `${number}.${number}.${number}.${number}`;

type SpecShape = Record<string, { name: string; default: unknown }>;

type ServerConfigFromSpec<S extends SpecShape> = {
  [K in keyof S]: {
    name: S[K] extends { name: infer N extends string } ? N : string;
    value: S[K]['default'];
  };
};
type ValuesOfServerConfig<S extends SpecShape> = {
  [K in keyof S]: S[K]['default'];
};
type OverridesServerConfig<S extends SpecShape> = Partial<
  ValuesOfServerConfig<S>
>;
