import { NativeModule, requireNativeModule } from 'expo';

import type { ExpoWebSocketServerModuleEvents } from './ExpoWebSocketServer.types';

declare class ExpoWebSocketServerModule extends NativeModule<ExpoWebSocketServerModuleEvents> {
  setTheme: (theme: string) => void;
  getTheme: () => string;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoWebSocketServerModule>(
  'ExpoWebSocketServer',
);
