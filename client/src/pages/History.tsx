import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Download, Edit, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function History() {
  const { user } = useAuth();
  const { data: logs, refetch } = trpc.log.list.useQuery({}, { enabled: !!user });
  const deleteLogMutation = trpc.log.delete.useMutation({
    onSuccess: () => {
      toast.success("記録を削除しました");
      refetch();
    },
  });

  const handleExportCSV = () => {
    if (!logs || logs.length === 0) {
      toast.error("エクスポートする記録がありません");
      return;
    }

    // Create CSV content
    const headers = ["日時", "モード", "カロリー", "タンパク質", "脂質", "炭水化物", "食塩相当量"];
    const rows = logs.map((log: any) => {
      let totalKcal = 0;
      let totalProtein = 0;
      let totalFat = 0;
      let totalCarb = 0;
      let totalSodium = 0;

      try {
        const items = JSON.parse(log.items);
        items.forEach((item: any) => {
          totalKcal += item.kcal || 0;
          totalProtein += item.proteinG || 0;
          totalFat += item.fatG || 0;
          totalCarb += item.carbG || 0;
          totalSodium += item.sodiumEqG || 0;
        });
      } catch (e) {
        console.error("Failed to parse log items:", e);
      }

      return [
        new Date(log.loggedAt).toLocaleString("ja-JP"),
        log.mode,
        totalKcal,
        totalProtein,
        totalFat,
        totalCarb,
        (totalSodium / 1000).toFixed(1),
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(",")),
    ].join("\n");

    // Create download link
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `maishoku_export_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    toast.success("CSVファイルをダウンロードしました");
  };

  const handleDelete = async (id: string) => {
    if (confirm("この記録を削除しますか？")) {
      await deleteLogMutation.mutateAsync({ id });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">記録履歴</h1>
            <p className="text-muted-foreground mt-2">過去の食事記録を確認・管理できます</p>
          </div>
          <Button onClick={handleExportCSV} disabled={!logs || logs.length === 0}>
            <Download className="w-4 h-4 mr-2" />
            CSVエクスポート
          </Button>
        </div>

        {logs && logs.length > 0 ? (
          <div className="space-y-4">
            {logs.map((log: any) => {
              let totalKcal = 0;
              let totalProtein = 0;
              let totalFat = 0;
              let totalCarb = 0;
              let itemCount = 0;

              try {
                const items = JSON.parse(log.items);
                itemCount = items.length;
                items.forEach((item: any) => {
                  totalKcal += item.kcal || 0;
                  totalProtein += item.proteinG || 0;
                  totalFat += item.fatG || 0;
                  totalCarb += item.carbG || 0;
                });
              } catch (e) {
                console.error("Failed to parse log items:", e);
              }

              return (
                <Card key={log.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">
                            {new Date(log.loggedAt).toLocaleString("ja-JP")}
                          </span>
                          <span className="text-xs bg-muted px-2 py-1 rounded">
                            {log.mode === "single" ? "単品" : log.mode === "set" ? "定食" : "コース"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-muted-foreground">品数</p>
                            <p className="text-lg font-semibold">{itemCount}品</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">カロリー</p>
                            <p className="text-lg font-semibold">{totalKcal} kcal</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">タンパク質</p>
                            <p className="text-lg font-semibold">{totalProtein}g</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">脂質</p>
                            <p className="text-lg font-semibold">{totalFat}g</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">炭水化物</p>
                            <p className="text-lg font-semibold">{totalCarb}g</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(log.id)}
                          disabled={deleteLogMutation.isPending}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-semibold mb-2">記録がありません</p>
              <p className="text-sm text-muted-foreground">
                食事を記録すると、ここに履歴が表示されます
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
