package expo.modules.websocketserver

import android.content.Context
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoWebSocketServerModule : Module() {
  private val moduleContext: Context
    get() = requireNotNull(appContext.reactContext)

  private fun getPreferences() =
    moduleContext.getSharedPreferences("${moduleContext.packageName}.websocketserver", Context.MODE_PRIVATE)

  // Each module class must implement the definition function. The definition consists of components
  // that describes the module's functionality and behavior.
  // See https://docs.expo.dev/modules/module-api for more details about available components.
  override fun definition() = ModuleDefinition {
    // Sets the name of the module that JavaScript code will use to refer to the module. Takes a
    // string as an argument.
    // Can be inferred from module's class name, but it's recommended to set it explicitly for
    // clarity.
    // The module will be accessible from `requireNativeModule('ExpoWebsocketServer')` in
    // JavaScript.
    Name("ExpoWebSocketServer")

    Events("onChangeTheme")

    // Defines constant property on the module.
    // Constant("PI") {
    //   Math.PI
    // }

    // Defines event names that the module can send to JavaScript.
    // Events("onChange")
    // 
    Function("setTheme") { theme: String ->
      getPreferences().edit().putString("theme", theme).commit()
      this@ExpoWebsocketServer.sendEvent("onChangeTheme", bundleOf("theme" to theme))
    }

    Function("getTheme") {
      return@Function getPreferences().getString("theme", "system")
      // Defines a JavaScript synchronous function that runs the native code on the JavaScript
      // thread.
    }

    // Defines a JavaScript function that always returns a Promise and whose native code
    // is by default dispatched on the different thread than the JavaScript runtime runs on.
    // AsyncFunction("setValueAsync") { value: String ->
    //   // Send an event to JavaScript.
    //   sendEvent("onChange", mapOf(
    //     "value" to value
    //   ))
    // }
  }
}
