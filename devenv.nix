{ pkgs, lib, config, inputs, ... }:

{
  # https://devenv.sh/languages/
  languages.javascript = {
    enable = true;
    pnpm.enable = true;
    pnpm.install.enable = true;
  };

  languages.typescript.enable = true;

  android = {
    enable = true;
    reactNative.enable = true;
    platforms.version = [ "30" "32" "34" "36" ];
    buildTools.version = [ "35.0.0" "36.0.0" ];
    ndk = {
      enable = true;
      version = [ "27.1.12297006" ];
    };
    systemImageTypes = [ "google_apis_playstore" "android-tv" "google-tv" ];
    abis = [ "arm64-v8a" "x86_64" "x86" ];
  };

  # https://devenv.sh/git-hooks/
  git-hooks.hooks.biome = {
    enable = true;
    settings.binPath = "./node_modules/.bin/biome";
  };

  packages = with pkgs; [
    vulkan-tools
  ];

  scripts.setup-emulators = {
    exec = ''
      avdmanager create avd \
        --name "emu-34" \
        --package "system-images;android-34;google_apis_playstore;x86_64" \
        --device pixel_7 \
        --abi x86_64

      avdmanager create avd \
        --name "emu-34-tv" \
        --package "system-images;android-34;google_apis_playstore;x86_64" \
        --device "10.1in WXGA (Tablet)" \
        --abi x86_64
    '';
    description = "Setup Android Emulators";
  };

  scripts.start-client-emulator = {
    exec = ''
      export QT_QPA_PLATFORM=xcb
      export __GLX_VENDOR_LIBRARY_NAME=nvidia
      export LIBGL_DRI3_DISABLE=1

      emulator -avd emu-34 \
        -no-snapshot -wipe-data \
        -gpu host
    '';
    description = "Start Client Android Emulator";
  };

  scripts.start-server-emulator = {
    exec = ''
      export QT_QPA_PLATFORM=xcb
      export __GLX_VENDOR_LIBRARY_NAME=nvidia
      export LIBGL_DRI3_DISABLE=1

      emulator -avd emu-34-tv \
        -no-snapshot -wipe-data \
        -gpu host
    '';
    description = "Start Server Android Emulator";
  };
}
