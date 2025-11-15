# Expo Module WebSocket Server Plan

## ゴール
- Android TV 上の `apps/server` で WebSocket サーバーを常駐させ、通常 Android 端末の `apps/client` と直接通信します。  
- Expo Module を使ってネイティブ実装をカプセル化し、JS からは `packages/websocket` が単一 API を提供します。

## Expo Module 構成
### ネイティブ側（Android/Kotlin）
1. `modules/websocket-server` を新規作成し、`expo.modules.kotlin.modules.Module` を継承します。  
2. OkHttp などで `WebSocketServer` を実装し、`startServer(port: Int)` `stopServer()` `send(to: SessionId, payload: ByteArray)` を公開します。  
3. 端末常駐のため Foreground Service と通知を用意し、画面オフでもサーバーが維持されるようにします。  
4. Expo Module でイベント (`onClientConnected`, `onCaptureRequest`) を JS 側へ emit し、スクリーンショット撮影処理へフックします。

### JavaScript/TypeScript 側
1. `packages/websocket` を追加し、共有 API（`createServerBridge`, `connectClient`, `emitCaptureRequest`, `onScreenshot`）を定義します。  
2. Android TV アプリでは `createServerBridge` が Expo Module を呼び出し、通常 Android アプリでは標準 `WebSocket` を使うクライアント実装のみをロードします。  
3. 型定義とイベント定数は `packages/types` に集約し、server/client/テストで共通利用します。  
4. モック層を持たせ、Node.js で走る自動テスト時には `WSMockServer` / `WSMockClient` を差し込めるようにします。

## データフロー
1. client が `emitCaptureRequest(targetId)` を呼び出すと、`packages/websocket` が WebSocket 経由で TV 端末 ID を指定したリクエストを送ります。  
2. Expo Module は接続済みクライアントをルーティングし、対象 TV デバイスへ通知します。TV 側の JS は `onCaptureRequest` ハンドラでスクリーンショット取得を起動します。  
3. 撮影完了後、TV 側 JS が Expo Module の `send` を叩いて Base64 かファイルパスを返し、client 側は `onScreenshot` コールバックで描画します。  
4. 切断時は Expo Module が `onClientDisconnected` を emit し、JS 層が再接続やユーザー通知を担当します。

## テスト戦略
- `packages/websocket` に Vitest 環境を用意し、モックサーバー同士でイベントフローを再現します。`pnpm test:websocket`（予定）で CI でも回します。  
- Expo Module の e2e は Android TV 用の自動テストが難しいため、まず Kotlin の単体テストでサーバーロジックを検証し、JS 層とは Detox か手動テストで確認します。  
- 端末間遅延やメモリ使用量をログ化し、`docs/` 以下にリリースノートを残します。

## 移行ステップ
1. `packages/websocket` と `packages/types` に API/型を追加し、現行コードをその API 経由で動かします。  
2. Expo Module を実装して `apps/server` にリンクし、`android/` 設定と `eas.json` を調整します。  
3. client/server 双方で新 API を使うように書き換え、テスト用のモックを作って CI に組み込みます。  
4. 端末直結が安定したら、リリースノートで運用条件を共有します。  
## リスクとフォールバック
- Expo Go では動作しないため、必ず開発用カスタムクライアントを EAS Build で配布します。  
- Android 以外（iOS）のサポート予定があるなら、ネイティブ実装が必要かを事前に判断し、共通 API の契約だけは崩さないようにします。
