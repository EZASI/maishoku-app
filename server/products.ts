// まいしょく - Stripe製品定義

export const PRODUCTS = {
  FREE: {
    id: 'free',
    name: '無料プラン',
    price: 0,
    currency: 'jpy',
    interval: null,
    features: [
      'ワンショット記録（写真・バーコード・音声）',
      '日次・週次サマリー',
      'Undo機能',
      'CSV出力（上限あり）',
      '基本的な栄養分析',
      '履歴30日間',
    ],
    limitations: [
      '外食チェーンDB詳細なし',
      'お品書きOCRなし',
      '詳細栄養素なし',
      '履歴30日間のみ',
      '買い物リストなし',
    ],
  },
  PREMIUM_MONTHLY: {
    id: 'premium_monthly',
    name: 'プレミアム（月額）',
    price: 580,
    currency: 'jpy',
    interval: 'month',
    stripePriceId: process.env.STRIPE_PRICE_PREMIUM_MONTHLY || '',
    features: [
      '無料プランの全機能',
      '外食チェーンDB詳細（セブン、ファミマ、ローソン、吉野家等）',
      'お品書きOCR（居酒屋・定食屋のメニュー読み取り）',
      '詳細栄養素（ビタミン、ミネラル等）',
      '履歴無制限',
      '買い物リスト機能',
      '週次・月次レポートのPDFエクスポート',
      '「次の一食」高度化（場所/時間最適）',
      'コース/メニューの自動テンプレ',
    ],
  },
  PREMIUM_YEARLY: {
    id: 'premium_yearly',
    name: 'プレミアム（年額）',
    price: 5800,
    originalPrice: 6960, // 580 * 12
    discount: '約17%オフ',
    currency: 'jpy',
    interval: 'year',
    stripePriceId: process.env.STRIPE_PRICE_PREMIUM_YEARLY || '',
    features: [
      '無料プランの全機能',
      '外食チェーンDB詳細（セブン、ファミマ、ローソン、吉野家等）',
      'お品書きOCR（居酒屋・定食屋のメニュー読み取り）',
      '詳細栄養素（ビタミン、ミネラル等）',
      '履歴無制限',
      '買い物リスト機能',
      '週次・月次レポートのPDFエクスポート',
      '「次の一食」高度化（場所/時間最適）',
      'コース/メニューの自動テンプレ',
      '年額で約1,160円お得',
    ],
  },
} as const;

export type ProductId = keyof typeof PRODUCTS;

export function getProductById(id: ProductId) {
  return PRODUCTS[id];
}

export function isPremium(productId?: string | null): boolean {
  return productId === 'premium_monthly' || productId === 'premium_yearly';
}
