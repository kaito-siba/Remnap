import type {
  IPv4,
  OverridesServerConfig,
  ServerConfigFromSpec,
  ServerConfigSpecShape,
} from '@internal/types';

const makeSpec = <S extends ServerConfigSpecShape>(spec: S) => spec;

export const CONFIG_SPEC = makeSpec({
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

export type ServerConfig = ServerConfigFromSpec<typeof CONFIG_SPEC>;

export function initConfig<S extends ServerConfigSpecShape>(
  spec: S,
  overrides?: OverridesServerConfig<S>,
) {
  const cfg = {} as ServerConfigFromSpec<S>;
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
