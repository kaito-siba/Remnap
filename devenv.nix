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
    platforms.version = [ "30" "32" "34" ];
    systemImageTypes = [ "google_apis_playstore" "android-tv" "google-tv" ];
    abis = [ "arm64-v8a" "x86_64" "x86" ];
  };

  # https://devenv.sh/git-hooks/
  git-hooks.hooks.biome.enable = true;
}
