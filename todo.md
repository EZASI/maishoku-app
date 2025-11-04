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
- [ ] オンボーディング（目標、活動量、主食量の設定）
- [ ] プロフィール管理画面

## 食事記録機能
- [ ] 画像アップロード（ドラッグ&ドロップ対応）
- [ ] 画像推論API連携（/vision/foods）
- [ ] 定食自動分割機能
- [ ] 量スライダー（S/M/L/自由入力g）
- [ ] 確度表示
- [ ] JANバーコード入力
- [ ] バーコードAPI連携（/barcode/:jan）
- [ ] 音声入力（ブラウザ Speech Recognition API）
- [ ] テキスト検索（あいまい検索/同義語）
- [ ] 記録保存機能（/logs）

## コースモード
- [ ] コース開始/終了ボタン
- [ ] 参加人数入力
- [ ] 品数カウンタ
- [ ] 飲料カウンタ（ビール/ハイボール/ワイン等）
- [ ] 飲み放題フラグ
- [ ] 人数按分ロジック
- [ ] コース記録API連携（/logs/course）

## ダッシュボード
- [ ] ホーム画面（残りkcal/栄養表示）
- [ ] 日次サマリー（kcal, PFC, 糖質, 食塩相当量）
- [ ] 週次サマリー（PFC/糖質/塩分レーダーチャート）
- [ ] 月次アナリティクス
- [ ] 過不足ヒート表示
- [ ] トップ要因分析

## 次の一食提案
- [ ] 次の一食カード表示
- [ ] 不足栄養分析
- [ ] 補正提案API連携（/insights/next-meal）
- [ ] 1タップ記録機能
- [ ] 買い物リスト生成

## データ管理
- [ ] CSVエクスポート機能
- [ ] データ削除機能（APPI準拠）
- [ ] 履歴一覧画面
- [ ] 記録編集機能

## PWA機能
- [ ] Service Worker実装
- [ ] オフラインキュー（画像・JAN）
- [ ] Installable設定（manifest.json）
- [ ] Push通知（リマインド）
- [ ] キャッシュ戦略

## UI/UX
- [ ] レスポンシブデザイン
- [ ] キーボード操作対応
- [ ] スクリーンリーダー対応
- [ ] ローディング状態表示
- [ ] エラーハンドリング

## パフォーマンス
- [ ] TTI < 2s
- [ ] 画像推論応答 p95 < 2.5s
- [ ] ドラッグ&ドロップ→保存 < 10s
- [ ] 双方向同期 < 2s

## 最終確認
- [ ] 全機能の動作確認
- [ ] パフォーマンステスト
- [ ] アクセシビリティテスト
- [ ] セキュリティチェック
