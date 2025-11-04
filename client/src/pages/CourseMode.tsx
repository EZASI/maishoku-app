import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Minus, Users, Wine, Clock, Check } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function CourseMode() {
  const { user } = useAuth();
  const [showNewCourseDialog, setShowNewCourseDialog] = useState(false);
  const [activeCourse, setActiveCourse] = useState<any>(null);
  
  const { data: courses, refetch } = trpc.course.list.useQuery(undefined, { enabled: !!user });
  
  const createCourseMutation = trpc.course.create.useMutation({
    onSuccess: (data) => {
      toast.success("コースを開始しました");
      setShowNewCourseDialog(false);
      refetch();
      // Set as active course
      setActiveCourse({
        id: data.courseId,
        ...newCourseForm,
        beverageCount: 0,
        dishCount: 0,
      });
    },
    onError: (error) => {
      toast.error("開始に失敗しました: " + error.message);
    },
  });

  const endCourseMutation = trpc.course.end.useMutation({
    onSuccess: () => {
      toast.success("コースを終了しました");
      setActiveCourse(null);
      refetch();
    },
  });

  const [newCourseForm, setNewCourseForm] = useState({
    restaurantName: "",
    courseTitle: "",
    participants: 2,
    hasNomihodai: false,
  });

  const handleStartCourse = async () => {
    if (newCourseForm.participants < 1) {
      toast.error("参加人数は1人以上にしてください");
      return;
    }

    await createCourseMutation.mutateAsync({
      ...newCourseForm,
      startAt: new Date(),
    });
  };

  const handleEndCourse = async () => {
    if (!activeCourse) return;

    await endCourseMutation.mutateAsync({
      id: activeCourse.id,
      endAt: new Date(),
      beverages: JSON.stringify({ count: activeCourse.beverageCount }),
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">コースモード</h1>
            <p className="text-muted-foreground mt-2">コース料理や会食の記録に最適</p>
          </div>
          {!activeCourse && (
            <Button onClick={() => setShowNewCourseDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              新しいコースを開始
            </Button>
          )}
        </div>

        {activeCourse ? (
          <div className="space-y-6">
            {/* Active Course Header */}
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary animate-pulse" />
                    <span>進行中のコース</span>
                  </div>
                  <Button variant="destructive" onClick={handleEndCourse}>
                    <Check className="w-4 h-4 mr-2" />
                    終了
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">店名</p>
                    <p className="font-semibold">{activeCourse.restaurantName || "未設定"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">コース名</p>
                    <p className="font-semibold">{activeCourse.courseTitle || "未設定"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">参加人数</p>
                    <p className="font-semibold flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {activeCourse.participants}名
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Counters */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>品数カウンター</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-8">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => setActiveCourse({ ...activeCourse, dishCount: Math.max(0, activeCourse.dishCount - 1) })}
                    >
                      <Minus className="w-6 h-6" />
                    </Button>
                    <div className="text-center">
                      <div className="text-5xl font-bold">{activeCourse.dishCount}</div>
                      <p className="text-sm text-muted-foreground mt-2">品</p>
                    </div>
                    <Button
                      size="lg"
                      onClick={() => setActiveCourse({ ...activeCourse, dishCount: activeCourse.dishCount + 1 })}
                    >
                      <Plus className="w-6 h-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wine className="w-5 h-5" />
                    飲料カウンター
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-8">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => setActiveCourse({ ...activeCourse, beverageCount: Math.max(0, activeCourse.beverageCount - 1) })}
                    >
                      <Minus className="w-6 h-6" />
                    </Button>
                    <div className="text-center">
                      <div className="text-5xl font-bold">{activeCourse.beverageCount}</div>
                      <p className="text-sm text-muted-foreground mt-2">杯</p>
                    </div>
                    <Button
                      size="lg"
                      onClick={() => setActiveCourse({ ...activeCourse, beverageCount: activeCourse.beverageCount + 1 })}
                    >
                      <Plus className="w-6 h-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Per Person Calculation */}
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle>一人あたりの取り分け</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">料理</p>
                    <p className="text-3xl font-bold">
                      {(activeCourse.dishCount / activeCourse.participants).toFixed(1)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">品/人</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">飲料</p>
                    <p className="text-3xl font-bold">
                      {(activeCourse.beverageCount / activeCourse.participants).toFixed(1)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">杯/人</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-semibold mb-2">進行中のコースはありません</p>
              <p className="text-sm text-muted-foreground mb-6">
                コースモードを開始して、複数人での食事を記録しましょう
              </p>
              <Button onClick={() => setShowNewCourseDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                新しいコースを開始
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Recent Courses */}
        {courses && courses.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>過去のコース</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courses.slice(0, 5).map((course: any) => (
                  <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold">{course.restaurantName || "店名なし"}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.courseTitle || "コース名なし"} · {course.participants}名
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(course.startAt).toLocaleDateString("ja-JP")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* New Course Dialog */}
      <Dialog open={showNewCourseDialog} onOpenChange={setShowNewCourseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新しいコースを開始</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="restaurantName">店名（任意）</Label>
              <Input
                id="restaurantName"
                value={newCourseForm.restaurantName}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, restaurantName: e.target.value })}
                placeholder="例: 和食レストラン"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="courseTitle">コース名（任意）</Label>
              <Input
                id="courseTitle"
                value={newCourseForm.courseTitle}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, courseTitle: e.target.value })}
                placeholder="例: おまかせコース"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="participants">参加人数</Label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setNewCourseForm({ ...newCourseForm, participants: Math.max(1, newCourseForm.participants - 1) })}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Input
                  id="participants"
                  type="number"
                  value={newCourseForm.participants}
                  onChange={(e) => setNewCourseForm({ ...newCourseForm, participants: parseInt(e.target.value) || 1 })}
                  className="text-center"
                  min={1}
                />
                <Button
                  type="button"
                  onClick={() => setNewCourseForm({ ...newCourseForm, participants: newCourseForm.participants + 1 })}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <Button onClick={handleStartCourse} className="w-full" disabled={createCourseMutation.isPending}>
              開始
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
