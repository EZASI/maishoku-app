import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export default function Analytics() {
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month">("week");

  // Mock data for demonstration
  const weeklyData = {
    avgKcal: 1850,
    avgProtein: 75,
    avgFat: 55,
    avgCarb: 220,
    avgSodium: 8500,
    targetKcal: 2000,
    complianceDays: 5,
    totalDays: 7,
  };

  const monthlyData = {
    avgKcal: 1920,
    avgProtein: 78,
    avgFat: 58,
    avgCarb: 230,
    avgSodium: 9000,
    targetKcal: 2000,
    complianceDays: 22,
    totalDays: 30,
  };

  const data = selectedPeriod === "week" ? weeklyData : monthlyData;
  const complianceRate = Math.round((data.complianceDays / data.totalDays) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">栄養分析</h1>
          <p className="text-muted-foreground mt-2">週次・月次の栄養バランスを確認しましょう</p>
        </div>

        <Tabs value={selectedPeriod} onValueChange={(v) => setSelectedPeriod(v as "week" | "month")}>
          <TabsList>
            <TabsTrigger value="week">週次</TabsTrigger>
            <TabsTrigger value="month">月次</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedPeriod} className="space-y-6 mt-6">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">平均カロリー</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{data.avgKcal} kcal</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    目標: {data.targetKcal} kcal
                  </p>
                  <div className="flex items-center mt-2 text-sm">
                    {data.avgKcal < data.targetKcal ? (
                      <>
                        <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-green-500">目標内</span>
                      </>
                    ) : (
                      <>
                        <TrendingUp className="w-4 h-4 text-orange-500 mr-1" />
                        <span className="text-orange-500">目標超過</span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">平均タンパク質</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{data.avgProtein}g</div>
                  <p className="text-xs text-muted-foreground mt-1">目標: 100g</p>
                  <div className="flex items-center mt-2 text-sm">
                    <Activity className="w-4 h-4 text-blue-500 mr-1" />
                    <span className="text-blue-500">{Math.round((data.avgProtein / 100) * 100)}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">平均脂質</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{data.avgFat}g</div>
                  <p className="text-xs text-muted-foreground mt-1">目標: 60g</p>
                  <div className="flex items-center mt-2 text-sm">
                    <Activity className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-yellow-500">{Math.round((data.avgFat / 60) * 100)}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">平均炭水化物</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{data.avgCarb}g</div>
                  <p className="text-xs text-muted-foreground mt-1">目標: 250g</p>
                  <div className="flex items-center mt-2 text-sm">
                    <Activity className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-green-500">{Math.round((data.avgCarb / 250) * 100)}%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* PFC Balance */}
            <Card>
              <CardHeader>
                <CardTitle>PFCバランス</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>タンパク質 (P)</span>
                      <span className="font-semibold">{data.avgProtein}g</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${(data.avgProtein / (data.avgProtein + data.avgFat + data.avgCarb)) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>脂質 (F)</span>
                      <span className="font-semibold">{data.avgFat}g</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-500"
                        style={{ width: `${(data.avgFat / (data.avgProtein + data.avgFat + data.avgCarb)) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>炭水化物 (C)</span>
                      <span className="font-semibold">{data.avgCarb}g</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${(data.avgCarb / (data.avgProtein + data.avgFat + data.avgCarb)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sodium Alert */}
            <Card className="border-orange-200 bg-orange-50/50">
              <CardHeader>
                <CardTitle className="text-orange-700">食塩相当量の注意</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-orange-600 mb-4">
                  平均食塩相当量: <span className="font-bold">{(data.avgSodium / 1000).toFixed(1)}g</span> / 目標: 7.5g未満
                </p>
                <p className="text-sm text-muted-foreground">
                  日本人の食事摂取基準では、成人男性で7.5g未満、成人女性で6.5g未満が推奨されています。
                  減塩を心がけましょう。
                </p>
              </CardContent>
            </Card>

            {/* Compliance Rate */}
            <Card>
              <CardHeader>
                <CardTitle>記録達成率</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-4xl font-bold text-primary">{complianceRate}%</div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {data.complianceDays}日 / {data.totalDays}日
                    </p>
                  </div>
                  <div className="w-24 h-24 rounded-full border-8 border-primary flex items-center justify-center">
                    <span className="text-2xl font-bold">{complianceRate}%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  素晴らしい継続率です！この調子で記録を続けましょう。
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
