import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles, Zap, TrendingUp, Database, FileText, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Paywall() {
  const createCheckoutMutation = trpc.stripe.createCheckoutSession.useMutation();

  const handleUpgrade = async (priceId: string, productId: string) => {
    try {
      const { url } = await createCheckoutMutation.mutateAsync({ priceId, productId });
      toast.info("決済ページに移動します...");
      window.open(url, '_blank');
    } catch (error) {
      toast.error("エラーが発生しました");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-green-500 rounded-lg flex items-center justify-center text-white font-bold">
                ま
              </div>
              <span className="font-bold text-xl">まいしょく</span>
            </div>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost">ダッシュボードに戻る</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-green-100 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span className="text-sm font-semibold text-orange-700">プレミアムで、もっと便利に</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
          日本の食文化に、<br />真に最適化された体験を
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          外食チェーンDB、お品書きOCR、詳細栄養素、履歴無制限。<br />
          プレミアムで、食事記録がさらに簡単・正確・継続しやすくなります。
        </p>
      </section>

      {/* Premium Features */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">プレミアムで解放される機能</h2>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <Database className="w-12 h-12 text-primary mb-4" />
              <CardTitle>外食チェーンDB詳細</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                セブン、ファミマ、ローソン、吉野家、すき家など、主要チェーンの商品を網羅。バーコードスキャンで即座に栄養情報を取得。
              </p>
              <div className="text-sm text-primary font-semibold">
                10,000+ 商品データベース
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <FileText className="w-12 h-12 text-secondary mb-4" />
              <CardTitle>お品書きOCR</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                居酒屋・定食屋のメニューを撮影するだけで、品目を自動抽出。コースモードと組み合わせて、取り分けも簡単に記録。
              </p>
              <div className="text-sm text-secondary font-semibold">
                手入力ゼロで完結
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <TrendingUp className="w-12 h-12 text-orange-600 mb-4" />
              <CardTitle>詳細栄養素</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                ビタミン、ミネラル、食物繊維など、基本5項目以外の詳細栄養素も表示。健康管理がさらに充実。
              </p>
              <div className="text-sm text-orange-600 font-semibold">
                30+ 栄養素を追跡
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <Zap className="w-12 h-12 text-green-600 mb-4" />
              <CardTitle>履歴無制限</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                無料プランは30日間のみですが、プレミアムなら過去の記録を無制限に保存。長期的な傾向分析が可能に。
              </p>
              <div className="text-sm text-green-600 font-semibold">
                永久保存
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <ShoppingCart className="w-12 h-12 text-primary mb-4" />
              <CardTitle>買い物リスト</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                「次の一食」提案から、ワンタップで買い物リストに追加。コンビニでの買い物がスムーズに。
              </p>
              <div className="text-sm text-primary font-semibold">
                スマート買い物
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <FileText className="w-12 h-12 text-secondary mb-4" />
              <CardTitle>PDFエクスポート</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                週次・月次レポートをPDF形式でエクスポート。医師や栄養士との共有も簡単。
              </p>
              <div className="text-sm text-secondary font-semibold">
                プロフェッショナル対応
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">料金プラン</h2>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Free Plan */}
          <Card>
            <CardHeader>
              <CardTitle>無料プラン</CardTitle>
              <div className="text-3xl font-bold mt-4">¥0</div>
              <p className="text-muted-foreground">永久無料</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">ワンショット記録</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">日次・週次サマリー</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">基本的な栄養分析</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">履歴30日間</span>
                </div>
              </div>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full">
                  無料で始める
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Premium Monthly */}
          <Card className="border-2 border-primary relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
              人気
            </div>
            <CardHeader>
              <CardTitle>プレミアム（月額）</CardTitle>
              <div className="text-3xl font-bold mt-4">¥580<span className="text-lg font-normal text-muted-foreground">/月</span></div>
              <p className="text-muted-foreground">いつでもキャンセル可能</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm font-semibold">無料プランの全機能</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">外食チェーンDB詳細</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">お品書きOCR</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">詳細栄養素</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">履歴無制限</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">買い物リスト</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">PDFエクスポート</span>
                </div>
              </div>
              <Button 
                className="w-full" 
                onClick={() => handleUpgrade(import.meta.env.VITE_STRIPE_PRICE_PREMIUM_MONTHLY || '', 'premium_monthly')}
                disabled={createCheckoutMutation.isPending}
              >
                {createCheckoutMutation.isPending ? '処理中...' : '今すぐアップグレード'}
              </Button>
            </CardContent>
          </Card>

          {/* Premium Yearly */}
          <Card className="border-2 border-green-500">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 text-white text-sm font-semibold rounded-full">
              約17%オフ
            </div>
            <CardHeader>
              <CardTitle>プレミアム（年額）</CardTitle>
              <div className="text-3xl font-bold mt-4">¥5,800<span className="text-lg font-normal text-muted-foreground">/年</span></div>
              <p className="text-muted-foreground">
                <span className="line-through">¥6,960</span> → 約1,160円お得
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm font-semibold">月額プランの全機能</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm font-semibold">年額で約1,160円お得</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">外食チェーンDB詳細</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">お品書きOCR</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">詳細栄養素</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">履歴無制限</span>
                </div>
              </div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700" 
                onClick={() => handleUpgrade(import.meta.env.VITE_STRIPE_PRICE_PREMIUM_YEARLY || '', 'premium_yearly')}
                disabled={createCheckoutMutation.isPending}
              >
                {createCheckoutMutation.isPending ? '処理中...' : '年額プランで始める'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-16 bg-muted/30 rounded-3xl">
        <h2 className="text-3xl font-bold text-center mb-12">よくある質問</h2>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">いつでもキャンセルできますか？</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                はい、いつでもキャンセル可能です。キャンセル後も、現在の請求期間が終了するまでプレミアム機能をご利用いただけます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">無料トライアルはありますか？</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                現在、7日間の無料トライアルを提供しています。トライアル期間中はいつでもキャンセルでき、料金は発生しません。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">プラン変更はできますか？</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                はい、月額プランと年額プランの間でいつでも変更可能です。変更は次回の請求サイクルから適用されます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">支払い方法は？</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                クレジットカード（Visa、Mastercard、American Express、JCB）に対応しています。決済はStripeを通じて安全に処理されます。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">今すぐプレミアムを体験</h2>
        <p className="text-xl text-muted-foreground mb-8">
          7日間の無料トライアルで、すべてのプレミアム機能をお試しください
        </p>
        <Button 
          size="lg" 
          className="text-lg px-8"
          onClick={() => handleUpgrade(import.meta.env.VITE_STRIPE_PRICE_PREMIUM_MONTHLY || '', 'premium_monthly')}
          disabled={createCheckoutMutation.isPending}
        >
          無料トライアルを開始
        </Button>
      </section>
    </div>
  );
}
