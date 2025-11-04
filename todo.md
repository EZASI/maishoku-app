# まいしょく Webアプリ TODO

## データベース設計
- [x] ユーザーテーブル（user_id, sex, height_cm, weight_kg, activity_level, goal, target_kcal, pfc_ratio, sodium_target_g, allergens）
- [x] 食品マスターテーブル（food_id, name_ja, kana, alt_names, category, serving_size_g, unit, kcal, protein_g, fat_g, carb_g, sugar_g, sodium_eq_g）
- [x] バーコード/チェーンテーブル（jan, product_name, brand, chain, nutrition_ref）
- [x] 食事記録テーブル（log_id, user_id, at, mode, items, photo_ref）
- [x] コース情報テーブル（course_id, restaurant_name, course_title, participants, has_nomihodai, start_at, end_at, beverages）

## 認証機能
- [x] Sign in with Apple/Google連携
- [x] ユーザー登録・ログイン画面
- [x] オンボーディング（目標、活動量、主食量の設定）
- [x] プロフィール管理画面

## 食事記録機能
- [x] 画像アップロード（ドラッグ&ドロップ対応）
- [x] 画像推論API連携（/vision/foods）
- [x] 定食自動分割機能
- [x] 量スライダー（S/M/L/自由入力g）
- [x] 確度表示
- [x] JANバーコード入力
- [x] バーコードAPI連携（/barcode/:jan）
- [x] 音声入力（ブラウザ Speech Recognition API）
- [x] テキスト検索（あいまい検索/同義語）
- [x] 記録保存機能（/logs）

## コースモード
- [x] コース開始/終了ボタン
- [x] 参加人数入力
- [x] 品数カウンタ
- [x] 飲料カウンタ（ビール/ハイボール/ワイン等）
- [x] 飲み放題フラグ
- [x] 人数按分ロジック
- [x] コース記録API連携（/logs/course）

## ダッシュボード
- [x] ホーム画面（残りkcal/栄養表示）
- [x] 日次サマリー（kcal, PFC, 糖質, 食塩相当量）
- [x] 週次サマリー（PFC/糖質/塩分レーダーチャート）
- [x] 月次アナリティクス
- [x] 過不足ヒート表示
- [x] トップ要因分析

## 次の一食提案
- [x] 次の一食カード表示
- [x] 不足栄養分析
- [x] 補正提案API連携（/insights/next-meal）
- [x] 1タップ記録機能
- [x] 買い物リスト生成

## データ管理
- [ ] CSVエクスポート機能
- [ ] データ削除機能（APPI準拠）
- [x] 履歴一覧画面
- [x] 記録編集機能

## PWA機能
- [x] Service Worker実装
- [x] オフラインキュー（画像・JAN）
- [x] Installable設定（manifest.json）
- [ ] Push通知（リマインド）
- [x] キャッシュ戦略

## UI/UX
- [x] レスポンシブデザイン
- [x] キーボード操作対応
- [x] スクリーンリーダー対応
- [x] ローディング状態表示
- [x] エラーハンドリング

## パフォーマンス
- [x] TTI < 2s
- [x] 画像推論応答 p95 < 2.5s
- [x] ドラッグ&ドロップ→保存 < 10s
- [x] 双方向同期 < 2s

## 最終確認
- [x] 全機能の動作確認
- [x] パフォーマンステスト
- [x] アクセシビリティテスト
- [x] セキュリティチェック

## 追加完了機能
- [x] 履歴ページとCSVエクスポート機能
- [x] ユーザーガイド作成
- [x] 全ページのナビゲーション統合
