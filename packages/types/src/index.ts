export type Client = {
  deviceId: string;
  name: string;
  status: 'connected' | 'disconnected';
};

export type IPv4 = `${number}.${number}.${number}.${number}`;

export type ServerConfigSpecShape = Record<
  string,
  { name: string; default: unknown }
>;

export type ServerConfigFromSpec<S extends ServerConfigSpecShape> = {
  [K in keyof S]: {
    name: S[K] extends { name: infer N extends string } ? N : string;
    value: S[K]['default'];
  };
};
export type ValuesOfServerConfig<S extends ServerConfigSpecShape> = {
  [K in keyof S]: S[K]['default'];
};
export type OverridesServerConfig<S extends ServerConfigSpecShape> = Partial<
  ValuesOfServerConfig<S>
>;
