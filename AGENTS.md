# Repository Guidelines

## プロジェクト構成
- ルートは `pnpm-workspace.yaml` で `apps/*`（`server`, `client`）と `packages/*`（`ui`, `util`, `types`）を束ねるモノレポです。  
- Android TV 向けの `apps/server` がスクリーンショットを撮影し、通常 Android 向けの `apps/client` が受信します。両者は WebSocket で常時接続し、イベントに応じて画像を送ります。  
- 共通 UI や型は packages 配下で管理します。追加モジュールはフォルダを増やし、`package.json` に `name`, `main`, `types` を定義してから publish ではなく `pnpm` のワークスペースリンクで参照してください。

## WebSocket 実装方針
- Android TV 側では Expo Module を使ったネイティブ WebSocket サーバーを実験的に導入します。`packages/websocket` で JS/TS の薄いラッパーとモックを提供し、Expo Module とは JSI ブリッジ経由で通信させます。  
- client 側は React Native 標準の `WebSocket` を用い、`packages/websocket` の API（`connectClient`, `emitCaptureRequest` など）越しにイベントを投げます。詳細は `docs/expo-websocket-server.md` を参照して意思決定やテスト戦略を共有してください。

## ビルド・実行コマンド
|用途|コマンド|説明|
|---|---|---|
|Android TV アプリ実機/エミュレータ|`pnpm start:server`|`apps/server` で Expo を起動し、イベント受信→スクショ→送信を確認します。|
|Android 端末用ビューワ|`pnpm start:client`|`apps/client` を Expo で起動し、WebSocket 受信と画像描画を検証します。|
|静的解析|`pnpm lint`|ルートで Biome による整形・lint を実行します。コミット前に必須です。|

## コーディング規約
- Biome 設定 (`biome.json`) に従い **2 スペース**インデント・シングルクォートを守ってください。  
- React Component 名や共有型は PascalCase、関数/フックは camelCase にします。スクリーンショット関連のイベント名は `Capture/*` のように用途を示してください。  
- Tailwind/NativeWind を使うスタイルはクラス順をアルファベット順に整理します（`useSortedClasses` がエラーを投げます）。CSS の独自 at-rule は避けてください。

## テスト指針
- まだ自動テストは用意していません。WebSocket 処理を追加する際は `packages/util` にモッククライアントを置き、手動で `start:*` コマンドを併用して確認してください。  
- スクリーンショット処理は端末差異が大きいため、少なくとも Android TV 実機と 1 台の電話でペアテストを行い、遅延や画像圧縮をログに記録しておいてください。

## コミット & PR ガイド
- 履歴は `type(scope): summary` 形式（例: `refactor(server): apply tailwind styling`）にしてください。`type` は `build`, `refactor`, `feat`, `fix` など Conventional Commits に準拠します。  
- PR では:  
  1. 目的と影響範囲（client/server/packages のいずれか）を箇条書きで記載してください。  
  2. 関連 issue を `Closes #ID` でリンクしてください。  
  3. 動作確認結果（使用デバイスやスクリーンショット受信ログ）を添付し、WebSocket 接続可否を明記してください。  
- 大規模変更はドラフト PR を早期に作成し、API 追加やイベント名変更があれば `packages/types` の diff を中心にレビュー依頼してください。 
