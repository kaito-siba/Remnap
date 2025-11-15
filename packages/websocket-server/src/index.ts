// Reexport the native module. On web, it will be resolved to ExpoWebSocketServerModule.web.ts
// and on native platforms to ExpoWebSocketServerModule.ts

// export * from './ExpoWebSocketServer.types';
// export { default } from './ExpoWebSocketServerModule';

import ExpoWebSocketServerModule from './ExpoWebSocketServerModule';

export function getTheme(): string {
  return ExpoWebSocketServerModule.getTheme();
}
