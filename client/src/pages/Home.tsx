import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Camera, 
  Scan, 
  Mic, 
  TrendingUp, 
  Users, 
  Utensils,
  CheckCircle2,
  Smartphone,
  BarChart3,
  Heart,
  Clock,
  Target
} from "lucide-react";
import { APP_TITLE, getLoginUrl } from "@/const";
import { Link } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Utensils className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">まいしょく</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('features')} className="text-foreground/80 hover:text-foreground transition-colors">機能</button>
            <button onClick={() => scrollToSection('benefits')} className="text-foreground/80 hover:text-foreground transition-colors">特徴</button>
            <button onClick={() => scrollToSection('pricing')} className="text-foreground/80 hover:text-foreground transition-colors">料金</button>
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button>ダッシュボード</Button>
              </Link>
            ) : (
              <Button onClick={() => scrollToSection('download')}>今すぐ始める</Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-accent via-background to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm">
                日本の食文化に最適化
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                毎日の食事を、<br />
                <span className="text-primary">かんたん・正しく</span><br />
                <span className="text-secondary">続けられる</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                定食・惣菜・コンビニ・外食を、画像・音声・バーコードで10秒で記録。
                PFC・糖質・食塩相当量を正確に管理し、続けられる仕組みまで面倒を引き受けます。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Link href="/dashboard">
                    <Button size="lg" className="text-lg px-8 py-6">
                      ダッシュボードへ
                    </Button>
                  </Link>
                ) : (
                  <a href={getLoginUrl()}>
                    <Button size="lg" className="text-lg px-8 py-6">
                      無料で始める
                    </Button>
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                7日間無料トライアル / クレジットカード不要
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Utensils className="w-32 h-32 mx-auto text-primary" />
                  <p className="text-muted-foreground">アプリのスクリーンショットがここに入ります</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl font-bold">こんなお悩みありませんか？</h2>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <Clock className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-lg">入力が面倒で続かない</h3>
                  <p className="text-sm text-muted-foreground">
                    毎回の食事記録に時間がかかり、三日坊主になってしまう
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <Target className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-lg">日本食の記録が難しい</h3>
                  <p className="text-sm text-muted-foreground">
                    定食や惣菜、コース料理の栄養計算が複雑で正確に記録できない
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <Heart className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-lg">続ける仕組みがない</h3>
                  <p className="text-sm text-muted-foreground">
                    記録するだけで、次に何を食べればいいか分からない
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section id="benefits" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">まいしょくが選ばれる理由</h2>
            <p className="text-xl text-muted-foreground">
              日本の食文化に特化した、かんたん・正確・続けられる食事管理
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="pt-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">写真一発で記録</h3>
                <p className="text-muted-foreground">
                  定食を撮るだけで、主食・主菜・副菜・汁物を自動で分割。AIが日本の食文化を理解し、10秒で正確に記録します。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">定食の自動分割機能</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">複数皿も一度に認識</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">量の調整もスライダーで簡単</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
              <CardContent className="pt-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <Scan className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold">バーコードで即入力</h3>
                <p className="text-muted-foreground">
                  コンビニ商品をスキャンするだけで、栄養情報が自動入力。JANコード対応で、主要チェーンのメニューも網羅しています。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">JANコード認識率99%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">主要コンビニ・外食チェーン対応</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">オフラインでも記録可能</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="pt-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">コース料理も対応</h3>
                <p className="text-muted-foreground">
                  飲み会や懐石料理も、人数を入力するだけで自動按分。取り分け文化にも対応した、日本ならではの機能です。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">人数按分で正確に記録</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">飲み放題モード搭載</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">逐次撮影で手間なし</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
              <CardContent className="pt-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold">続けられる設計</h3>
                <p className="text-muted-foreground">
                  今日の過不足を次の一食で埋める具体的な提案。完璧を求めず、1食だけでも続けられる仕組みを提供します。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">次の一食の補正提案</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">買い物リスト自動生成</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">リマインド通知機能</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">主要機能</h2>
            <p className="text-xl text-muted-foreground">
              日本の食事記録に必要な機能を、すべて揃えました
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Camera className="w-10 h-10 text-primary" />
                <h3 className="font-bold text-lg">画像記録</h3>
                <p className="text-sm text-muted-foreground">
                  単皿・複数皿・定食を自動分割。AIが日本の食文化を理解します。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Mic className="w-10 h-10 text-primary" />
                <h3 className="font-bold text-lg">音声入力</h3>
                <p className="text-sm text-muted-foreground">
                  「鮭おにぎり2個」と話すだけ。日本語の自然な表現に対応。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Scan className="w-10 h-10 text-primary" />
                <h3 className="font-bold text-lg">バーコードスキャン</h3>
                <p className="text-sm text-muted-foreground">
                  JANコード対応。コンビニ商品を即座に記録できます。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Utensils className="w-10 h-10 text-secondary" />
                <h3 className="font-bold text-lg">外食チェーン対応</h3>
                <p className="text-sm text-muted-foreground">
                  主要チェーンのメニューデータベースを搭載。正確に記録。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <BarChart3 className="w-10 h-10 text-secondary" />
                <h3 className="font-bold text-lg">栄養分析</h3>
                <p className="text-sm text-muted-foreground">
                  PFC・糖質・食塩相当量を10秒で記録。日/週サマリーも充実。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <TrendingUp className="w-10 h-10 text-secondary" />
                <h3 className="font-bold text-lg">次の一食提案</h3>
                <p className="text-sm text-muted-foreground">
                  不足栄養を埋める具体的な提案。続けられる仕組み。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">こんな方におすすめ</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-8 space-y-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Clock className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">忙しい会社員</h3>
                <p className="text-muted-foreground">
                  外食・コンビニ中心の生活でも、糖質・塩分を手早く把握。時間をかけずに健康管理。
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-8 space-y-4">
                <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto">
                  <TrendingUp className="w-10 h-10 text-secondary" />
                </div>
                <h3 className="text-xl font-bold">ボディメイク層</h3>
                <p className="text-muted-foreground">
                  PFC最適化と食事重量の精度にこだわる方に。トレーニング効果を最大化。
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-8 space-y-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">生活改善層</h3>
                <p className="text-muted-foreground">
                  むくみ・肌・睡眠も含めた"ほどよい健康"を目指す方に。無理なく続けられる。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">料金プラン</h2>
            <p className="text-xl text-muted-foreground">
              まずは無料で始めて、必要に応じてプレミアムへ
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">無料プラン</h3>
                  <div className="text-4xl font-bold">¥0</div>
                  <p className="text-muted-foreground mt-2">基本機能を永久無料で</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">基本記録機能</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">日/週サマリー</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">定食分割（簡易）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">コース人数按分（基本）</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">無料で始める</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                おすすめ
              </div>
              <CardContent className="pt-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">プレミアム</h3>
                  <div className="text-4xl font-bold">¥580〜980</div>
                  <p className="text-muted-foreground mt-2">月額 / 7日間無料トライアル</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">無料プランの全機能</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">詳細栄養分析</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">AI献立提案</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">履歴無制限</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">買い物リスト</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">外食詳細分析</span>
                  </li>
                </ul>
                <Button className="w-full">7日間無料で試す</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* UX Copy Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">ユーザーの声</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-accent">
                <CardContent className="pt-6 space-y-3">
                  <p className="text-sm italic">
                    「塩分が少し多め。次の一食は"豆腐×野菜スープ"でバランスOK。」
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - 会社員・32歳
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-accent">
                <CardContent className="pt-6 space-y-3">
                  <p className="text-sm italic">
                    「人数を入れるだけ。取り分けは自動で計算します。」
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - トレーナー・28歳
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-accent">
                <CardContent className="pt-6 space-y-3">
                  <p className="text-sm italic">
                    「完璧は要りません。1食だけで、今日は十分です。」
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - 主婦・35歳
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">今すぐ始めよう</h2>
          <p className="text-xl mb-8 opacity-90">
            日本の食文化に最適化したAI食事記録アプリで、<br />
            毎日の食事を、かんたん・正しく・続けられるものに。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              <Smartphone className="mr-2 w-5 h-5" />
              App Storeからダウンロード
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Smartphone className="mr-2 w-5 h-5" />
              Google Playからダウンロード
            </Button>
          </div>
          <p className="mt-6 text-sm opacity-80">
            7日間無料トライアル / クレジットカード不要
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/50 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold">まいしょく</span>
              </div>
              <p className="text-sm text-muted-foreground">
                日本の食文化に最適化したAI食事記録アプリ
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">プロダクト</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">機能</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">料金</a></li>
                <li><a href="#download" className="hover:text-foreground transition-colors">ダウンロード</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">サポート</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">ヘルプセンター</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">よくある質問</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">法的情報</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">利用規約</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">特定商取引法</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 まいしょく (MaiShoku). All rights reserved.</p>
            <p className="mt-2 text-xs">
              本アプリは医療助言を提供するものではありません。健康上の懸念がある場合は、医療専門家にご相談ください。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
