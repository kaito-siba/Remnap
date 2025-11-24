// Reexport the native module. On web, it will be resolved to ExpoWebSocketServerModule.web.ts
// and on native platforms to ExpoWebSocketServerModule.ts

// export * from './ExpoWebSocketServer.types';
// export { default } from './ExpoWebSocketServerModule';

import type { EventSubscription } from 'react-native';
import type { ThemeChangeEvent } from './ExpoWebSocketServer.types';
import ExpoWebSocketServerModule from './ExpoWebSocketServerModule';

export function addThemeListEventListener(
  listener: (event: ThemeChangeEvent) => void,
): EventSubscription {
  return ExpoWebSocketServerModule.addListener('onChangeTheme', listener);
}

export function getTheme(): string {
  return ExpoWebSocketServerModule.getTheme();
}

export function setTheme(theme: string): void {
  ExpoWebSocketServerModule.setTheme(theme);
}
