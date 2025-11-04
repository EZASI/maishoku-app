import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Scan, Mic, TrendingUp, Utensils, Plus } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import RecordMealModal from "@/components/RecordMealModal";

export default function Dashboard() {
  const { user } = useAuth();
  const [selectedDate] = useState(() => new Date());
  
  const { data: dailySummary } = trpc.insights.dailySummary.useQuery(
    { date: selectedDate },
    { enabled: !!user }
  );
  
  const { data: nextMealSuggestion } = trpc.insights.nextMeal.useQuery(
    undefined,
    { enabled: !!user }
  );
  
  const { data: recentLogs } = trpc.log.list.useQuery(
    {},
    { enabled: !!user }
  );
  
  const [recordModalOpen, setRecordModalOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold">おかえりなさい、{user?.name || "ゲスト"}さん</h1>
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
                  <Mic className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">音声入力</h3>
                  <p className="text-sm text-muted-foreground">話して記録</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Summary */}
        <Card>
          <CardHeader>
            <CardTitle>今日のサマリー</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-primary">{dailySummary?.totalKcal || 0}</div>
                <div className="text-sm text-muted-foreground mt-1">kcal</div>
                <div className="text-xs text-muted-foreground">目標: {dailySummary?.targetKcal || 2000}kcal</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-secondary">{dailySummary?.totalProtein || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">タンパク質</div>
                <div className="text-xs text-muted-foreground">目標: 100g</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-primary">{dailySummary?.totalFat || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">脂質</div>
                <div className="text-xs text-muted-foreground">目標: 60g</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl font-bold text-secondary">{dailySummary?.totalCarb || 0}g</div>
                <div className="text-sm text-muted-foreground mt-1">炭水化物</div>
                <div className="text-xs text-muted-foreground">目標: 250g</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Meal Suggestion */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              次の一食の提案
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              {nextMealSuggestion?.suggestion || "まだ今日の記録がありません。"}
            </p>
            {nextMealSuggestion?.recommendations && nextMealSuggestion.recommendations.length > 0 && (
              <div className="space-y-2 mb-4">
                {nextMealSuggestion.recommendations.map((rec: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <span className="font-semibold">{rec.name}</span>
                    <span className="text-muted-foreground">- {rec.reason}</span>
                  </div>
                ))}
              </div>
            )}
            <Button onClick={() => setRecordModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              食事を記録する
            </Button>
          </CardContent>
        </Card>

        {/* Recent Logs */}
        <Card>
          <CardHeader>
            <CardTitle>最近の記録</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Utensils className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>まだ記録がありません</p>
              <p className="text-sm mt-2">食事を記録して栄養管理を始めましょう</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <RecordMealModal open={recordModalOpen} onClose={() => setRecordModalOpen(false)} />
    </DashboardLayout>
  );
}
