import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const { data: profile, refetch } = trpc.user.getProfile.useQuery(undefined, { enabled: !!user });
  const updateProfileMutation = trpc.user.updateProfile.useMutation({
    onSuccess: () => {
      toast.success("プロフィールを更新しました");
      refetch();
    },
    onError: (error) => {
      toast.error("更新に失敗しました: " + error.message);
    },
  });

  const [formData, setFormData] = useState({
    sex: "",
    heightCm: "",
    weightKg: "",
    activityLevel: "",
    goal: "",
    targetKcal: "",
    sodiumTargetG: "",
    allergens: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        sex: profile.sex || "",
        heightCm: profile.heightCm?.toString() || "",
        weightKg: profile.weightKg?.toString() || "",
        activityLevel: profile.activityLevel || "",
        goal: profile.goal || "",
        targetKcal: profile.targetKcal?.toString() || "",
        sodiumTargetG: profile.sodiumTargetG?.toString() || "",
        allergens: profile.allergens || "",
      });
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateProfileMutation.mutateAsync({
      sex: formData.sex || undefined,
      heightCm: formData.heightCm ? parseInt(formData.heightCm) : undefined,
      weightKg: formData.weightKg ? parseInt(formData.weightKg) : undefined,
      activityLevel: formData.activityLevel || undefined,
      goal: formData.goal || undefined,
      targetKcal: formData.targetKcal ? parseInt(formData.targetKcal) : undefined,
      sodiumTargetG: formData.sodiumTargetG ? parseInt(formData.sodiumTargetG) : undefined,
      allergens: formData.allergens || undefined,
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">プロフィール設定</h1>
          <p className="text-muted-foreground mt-2">あなたの目標と体の情報を設定しましょう</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>基本情報</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sex">性別</Label>
                  <Select value={formData.sex} onValueChange={(v) => setFormData({ ...formData, sex: v })}>
                    <SelectTrigger id="sex">
                      <SelectValue placeholder="選択してください" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">男性</SelectItem>
                      <SelectItem value="female">女性</SelectItem>
                      <SelectItem value="other">その他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="heightCm">身長 (cm)</Label>
                  <Input
                    id="heightCm"
                    type="number"
                    value={formData.heightCm}
                    onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                    placeholder="170"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weightKg">体重 (kg)</Label>
                  <Input
                    id="weightKg"
                    type="number"
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                    placeholder="65"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="activityLevel">活動レベル</Label>
                  <Select value={formData.activityLevel} onValueChange={(v) => setFormData({ ...formData, activityLevel: v })}>
                    <SelectTrigger id="activityLevel">
                      <SelectValue placeholder="選択してください" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">低い（デスクワーク中心）</SelectItem>
                      <SelectItem value="light">やや低い（軽い運動）</SelectItem>
                      <SelectItem value="moderate">普通（週3-4回運動）</SelectItem>
                      <SelectItem value="active">高い（ほぼ毎日運動）</SelectItem>
                      <SelectItem value="very_active">非常に高い（激しい運動）</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>目標設定</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goal">目標</Label>
                <Select value={formData.goal} onValueChange={(v) => setFormData({ ...formData, goal: v })}>
                  <SelectTrigger id="goal">
                    <SelectValue placeholder="選択してください" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lose_weight">減量</SelectItem>
                    <SelectItem value="maintain">体重維持</SelectItem>
                    <SelectItem value="gain_muscle">筋肉増量</SelectItem>
                    <SelectItem value="health">健康維持</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetKcal">目標カロリー (kcal/日)</Label>
                  <Input
                    id="targetKcal"
                    type="number"
                    value={formData.targetKcal}
                    onChange={(e) => setFormData({ ...formData, targetKcal: e.target.value })}
                    placeholder="2000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sodiumTargetG">目標食塩相当量 (mg/日)</Label>
                  <Input
                    id="sodiumTargetG"
                    type="number"
                    value={formData.sodiumTargetG}
                    onChange={(e) => setFormData({ ...formData, sodiumTargetG: e.target.value })}
                    placeholder="7500"
                  />
                  <p className="text-xs text-muted-foreground">推奨: 男性7500mg、女性6500mg未満</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>アレルギー情報</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="allergens">アレルゲン（カンマ区切り）</Label>
                <Input
                  id="allergens"
                  value={formData.allergens}
                  onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
                  placeholder="例: 卵, 乳, 小麦"
                />
                <p className="text-xs text-muted-foreground">
                  該当する食品を記録する際に警告を表示します
                </p>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" disabled={updateProfileMutation.isPending} className="w-full">
            {updateProfileMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                保存中...
              </>
            ) : (
              "保存"
            )}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
