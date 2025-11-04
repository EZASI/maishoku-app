import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Camera, Zap, TrendingUp, Utensils, BarChart3, Star } from "lucide-react";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50/30 to-orange-50/30">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                ま
              </div>
              <span className="font-bold text-xl">まいしょく</span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm hover:text-primary transition-colors">機能</a>
            <a href="#how-it-works" className="text-sm hover:text-primary transition-colors">使い方</a>
            <a href="#pricing" className="text-sm hover:text-primary transition-colors">料金</a>
            <a href="#faq" className="text-sm hover:text-primary transition-colors">FAQ</a>
          </nav>
          <a href={getLoginUrl()}>
            <Button>ログイン</Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">One Picture & Go</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              撮るだけ、<br />
              食事記録。
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              パッケージも定食もコースも、OCRとAIが自動入力。<br />
              <span className="font-semibold text-foreground">確認なしで即保存</span>、あとからUndo。
            </p>

            {/* 主要ベネフィット */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold">ゼロ入力</div>
                  <div className="text-sm text-muted-foreground">写真1枚→3秒で保存</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold">日本仕様</div>
                  <div className="text-sm text-muted-foreground">食塩相当量・JAN・定食の主食/主菜/副菜/汁物</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold">続けやすい</div>
                  <div className="text-sm text-muted-foreground">不足は「次の一食」で整える</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={getLoginUrl()}>
                <Button size="lg" className="text-lg px-8 w-full sm:w-auto">
                  <Camera className="w-5 h-5 mr-2" />
                  撮るだけではじめる
                </Button>
              </a>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-lg px-8 w-full sm:w-auto">
                  Webで試す
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                4.8/5（βユーザー1,240件）
              </div>
            </div>
            <div className="mt-2 text-sm text-muted-foreground italic">
              「確認なし保存が神。帰り道に撮るだけで終わる。」— 管理栄養士監修
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-green-100 to-orange-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
              <Camera className="w-32 h-32 text-green-600/30" />
            </div>
          </div>
        </div>
      </section>

      {/* 3つの約束 */}
      <section className="container mx-auto px-4 py-20 bg-white/50 rounded-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">3つの約束</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">① One Picture & Go</h3>
              <p className="text-muted-foreground">
                撮るだけ。確認ダイアログなしで自動保存、誤操作はUndoでOK。
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">② 日本の食にフィット</h3>
              <p className="text-muted-foreground">
                JAN・コンビニ定番・定食分割・食塩相当量。漢字/かな揺れも吸収。
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">③ 行動までつなげる</h3>
              <p className="text-muted-foreground">
                今日の過不足を「次の一食」カードで提案。タップで記録or買い物リスト。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">どう動く？</h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">撮る／ドロップ</h3>
              <p className="text-muted-foreground">
                OCR×Visionがパッケージ/定食/レシート/メニューを判別。
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">自動推定</h3>
              <p className="text-muted-foreground">
                品目・量・栄養・食塩相当量・日時・場所・（コースなら人数）を自動推定。
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">3秒で保存</h3>
              <p className="text-muted-foreground">
                編集は任意。迷ったらUndo。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 日本ならではの神対応 */}
      <section id="features" className="container mx-auto px-4 py-20 bg-gradient-to-br from-green-50 to-orange-50 rounded-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">日本ならではの神対応</h2>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">定食ワンショット</h3>
              <p className="text-muted-foreground">
                1枚で主食/主菜/副菜/汁物に自動分割。ご飯は100/150/200gの茶碗ゲージ。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">JAN×コンビニ</h3>
              <p className="text-muted-foreground">
                バーコード自動検出→主要チェーンに即ヒット。未ヒットは栄養表OCR。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">コース/取り分け/飲み放題</h3>
              <p className="text-muted-foreground">
                メニュー1枚でテンプレ化、人数は自動推定。皿ごと撮るだけで追記。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">レシートOCR</h3>
              <p className="text-muted-foreground">
                惣菜・外食の行明細から食品マスターへ正規化。
              </p>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">「次の一食」</h3>
              <p className="text-muted-foreground">
                塩分↑/糖質↑/たんぱく↓などを1行で提案（コンビニ縛りOK）。
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center space-y-2">
          <div className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">ゼロ入力率80%</span>を目標 ／ 
            <span className="font-semibold text-foreground ml-2">撮影から3秒以内</span>（p95） ／ 
            <span className="font-semibold text-foreground ml-2">APPI準拠</span>
          </div>
        </div>
      </section>

      {/* ユーザーの声 */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">ユーザーの声</h2>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-green-50 to-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                「確認なし保存が神。帰り道に撮るだけで終わる。」
              </p>
              <div className="text-sm font-semibold">会社員（32）</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                「定食分割で"ご飯だけ少なめ"がワンタップ。」
              </p>
              <div className="text-sm font-semibold">管理栄養士（監修）</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                「飲み会はコース開始して撮るだけ。翌日のリカバリが助かる。」
              </p>
              <div className="text-sm font-semibold">広告代理店（28）</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 料金 */}
      <section id="pricing" className="container mx-auto px-4 py-20 bg-white/50 rounded-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">料金</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-2">無料</h3>
              <div className="text-3xl font-bold mb-6">¥0</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">ワンショット自動保存</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">日・週の基本サマリー</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">Undo機能</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">CSV出力（上限あり）</span>
                </li>
              </ul>
              <a href={getLoginUrl()}>
                <Button variant="outline" className="w-full">無料で始める</Button>
              </a>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
              おすすめ
            </div>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-2">プレミアム</h3>
              <div className="text-3xl font-bold mb-1">¥680<span className="text-lg font-normal text-muted-foreground">/月</span></div>
              <div className="text-sm text-muted-foreground mb-6">7日間無料トライアル</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm font-semibold">無料プランの全機能</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">コース/メニューテンプレ自動化</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">詳細栄養素</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">履歴無制限</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">次の一食（高度版）</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-sm">Web一括編集</span>
                </li>
              </ul>
              <Link href="/paywall">
                <Button className="w-full">プレミアムを試す</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">よくある質問</h2>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">Q. 本当に撮るだけ？</h3>
              <p className="text-muted-foreground">
                A. はい。確認なしで自動保存します。間違えたらUndoを押すだけ。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">Q. 塩分（食塩相当量）は見られる？</h3>
              <p className="text-muted-foreground">
                A. はい。日本の栄養表示に合わせ、食塩相当量を標準表示します。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">Q. パッケージがOCRできない時は？</h3>
              <p className="text-muted-foreground">
                A. 栄養表を優先OCR。足りない項目はカテゴリ平均で安全側補完し、後から学習で上書きします。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-3">Q. 個人情報は？</h3>
              <p className="text-muted-foreground">
                A. APPI準拠。画像は短期保管のうえ匿名化。医療助言ではありません。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 2nd CTA */}
      <section className="container mx-auto px-4 py-20 text-center bg-gradient-to-br from-green-500 to-orange-500 rounded-3xl text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          もう、入力に時間を使わない。
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={getLoginUrl()}>
            <Button size="lg" variant="secondary" className="text-lg px-8">
              <Camera className="w-5 h-5 mr-2" />
              撮るだけではじめる
            </Button>
          </a>
          <Link href="/dashboard">
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white">
              Webで試す
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t mt-20">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                ま
              </div>
              <span className="font-bold text-xl">まいしょく</span>
            </div>
            <p className="text-sm text-muted-foreground">
              撮るだけで食事記録。<br />
              日本の食文化に最適化。
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">プロダクト</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">機能</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">料金</a></li>
              <li><Link href="/paywall" className="hover:text-foreground transition-colors">プレミアム</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">サポート</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="https://help.manus.im" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">お問い合わせ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">法務</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">利用規約</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">プライバシーポリシー</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">特定商取引法</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="mb-2">
            ※ まいしょくは医療助言ではありません。健康管理の参考としてご利用ください。
          </p>
          <p>© 2025 まいしょく. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
