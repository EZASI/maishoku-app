
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Scan, Mic, TrendingUp, Utensils, Plus, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import RecordMealModal from "@/components/RecordMealModal";

export default function Dashboard() {

  const [selectedDate] = useState(() => new Date());
  
  const { data: dailySummary } = trpc.insights.dailySummary.useQuery(
    { date: selectedDate },

  );
  
  const { data: nextMealSuggestion } = trpc.insights.nextMeal.useQuery(
    undefined,

  );
  
  const { data: recentLogs } = trpc.log.list.useQuery(
    {},

  );
  
  const [recordModalOpen, setRecordModalOpen] = useState(false);

  // 食塩相当量の計算（mg → g）
  const sodiumEqG = useMemo(() => {
    return ((dailySummary?.totalSodium || 0) / 1000).toFixed(1);
  }, [dailySummary]);

  const isSodiumHigh = useMemo(() => {
    return (dailySummary?.totalSodium || 0) / 1000 > 7.5;
  }, [dailySummary]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold">おかえりなさい</h1>
          <p className="text-muted-foreground mt-2">今日の食事を記録しましょう</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer" onClick={() => setRecordModalOpen(true)}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">写真で記録</h3>
                  <p className="text-sm text-muted-foreground">食事を撮影</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-secondary/40 transition-colors cursor-pointer" onClick={() => setRecordModalOpen(true)}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Scan className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold">バーコード</h3>
                  <p className="text-sm text-muted-foreground">商品をスキャン</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/40 transition-colors cursor-pointer" onClick={() => setRecordModalOpen(true)}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mic className="w-6 h-4 mr-2" />
                  <h3 className="font-semibold">音声入力</h3>
                  <p className="text-sm text-muted-foreground">話して記録</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Summary - 食塩相当量ファースト */}
        <Card>
          <CardHeader>
            <CardTitle>今日のサマリー（食塩相当量ファースト）</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* 食塩相当量を最優先表示 */}
            <div className="grid md:grid-cols-5 gap-4">
              <div className="col-span-2 md:col-span-1 text-center p-4 bg-orange-50 border-2 border-orange-200 rounded-lg">
                <div className="text-4xl font-bold text-orange-600">{sodiumEqG}g</div>
                <div className="text-sm font-semibold text-orange-700 mt-1">食塩相当量</div>
                <div className="text-xs text-muted-foreground mt-1">目標: 7.5g未満</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-primary">{dailySummary?.totalKcal || 0}</div>
                <div className="text-sm text-muted-foreground mt-1">kcal</div>
                <div className="text-xs text-muted-foreground">目標: {dailySummary?.targetKcal || 2000}</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-secondary">{dailySummary?.totalProtein || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">タンパク質</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-accent">{dailySummary?.totalFat || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">脂質</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold">{dailySummary?.totalCarb || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">炭水化物</div>
              </div>
            </div>

            {/* 食塩相当量の警告 */}
            {isSodiumHigh && (
              <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-orange-700">
                    食塩相当量が目標を超えています
                  </p>
                  <p className="text-xs text-orange-600 mt-1">
                    次の一食で減塩を心がけましょう。下の「次の一食」カードを参考にしてください。
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 次の一食カード */}
        {nextMealSuggestion && (
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-primary" />
                次の一食（補正カード）
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {nextMealSuggestion.suggestion || "バランスの取れた食事を心がけましょう"}
              </p>
              
              <div className="grid md:grid-cols-3 gap-3">
                {nextMealSuggestion.recommendations?.map((suggestion: any, index: number) => (
                  <Card key={index} className="hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold mb-2">{suggestion.name}</h4>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>{suggestion.kcal}kcal</p>
                        <p className="text-orange-600 font-semibold">
                          食塩相当量: {(suggestion.sodiumEqG / 1000).toFixed(1)}g
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="w-full mt-3">
                        1タップで記録
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Logs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>最近の記録</CardTitle>
            <Link href="/history">
              <Button variant="ghost" size="sm">
                すべて見る
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentLogs && recentLogs.length > 0 ? (
              <div className="space-y-3">
                {recentLogs.slice(0, 5).map((log: any) => (
                  <div key={log.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-semibold">{new Date(log.loggedAt).toLocaleString('ja-JP')}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.mode === 'set' ? '定食' : '単品'} - {JSON.parse(log.items || '[]').length}品目
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{log.totalKcal || 0} kcal</p>
                      <p className="text-xs text-orange-600">
                        塩分: {((log.totalSodium || 0) / 1000).toFixed(1)}g
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Utensils className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>まだ記録がありません</p>
                <p className="text-sm mt-1">最初の食事を記録してみましょう</p>
              </div>
            )}
          </CardContent>
        </Card>

        <RecordMealModal open={recordModalOpen} onClose={() => setRecordModalOpen(false)} />
      </div>
    </DashboardLayout>
  );
}
