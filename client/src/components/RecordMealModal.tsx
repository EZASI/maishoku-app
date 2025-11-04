import { useState, useCallback, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Upload, Scan, Mic, Undo2, Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useDropzone } from "react-dropzone";

interface RecordMealModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RecordMealModal({ open, onClose }: RecordMealModalProps) {
  const [activeTab, setActiveTab] = useState("photo");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [janCode, setJanCode] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  
  // 定食モード
  const [isTeishokuMode, setIsTeishokuMode] = useState(false);
  const [riceAmount, setRiceAmount] = useState<100 | 150 | 200>(150);
  const [mainDishAmount, setMainDishAmount] = useState(100);
  const [sideDishAmount, setSideDishAmount] = useState(70);
  const [soupAmount, setSoupAmount] = useState(150);
  
  // 保存後のUndo用
  const [savedLogId, setSavedLogId] = useState<string | null>(null);
  const [showUndoToast, setShowUndoToast] = useState(false);

  const createLogMutation = trpc.log.create.useMutation({
    onSuccess: (data) => {
      setSavedLogId(data.logId);
      setShowUndoToast(true);
      toast.success("保存しました", {
        action: {
          label: "取り消し",
          onClick: () => handleUndo(data.logId),
        },
        duration: 5000,
      });
      
      // 3秒後に自動的にモーダルを閉じる
      setTimeout(() => {
        onClose();
        resetForm();
      }, 3000);
    },
    onError: (error) => {
      toast.error("記録に失敗しました: " + error.message);
      setIsAnalyzing(false);
    },
  });

  const deleteLogMutation = trpc.log.delete.useMutation({
    onSuccess: () => {
      toast.success("取り消しました");
      setSavedLogId(null);
      setShowUndoToast(false);
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
        // 画像が選択されたら即座に分析・保存開始
        handleAutoSave(file);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    multiple: false,
  });

  const resetForm = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setJanCode("");
    setTranscript("");
    setRiceAmount(150);
    setMainDishAmount(100);
    setSideDishAmount(70);
    setSoupAmount(150);
    setSavedLogId(null);
    setShowUndoToast(false);
  };

  // 確認なし自動保存
  const handleAutoSave = async (file: File) => {
    setIsAnalyzing(true);

    // Mock: 実際のAI画像認識APIを呼び出す
    setTimeout(async () => {
      if (isTeishokuMode) {
        // 定食モード: 主食・主菜・副菜・汁物を自動分割
        const mockItems = [
          { 
            name: `ご飯（${riceAmount}g）`, 
            kcal: Math.round(riceAmount * 1.56), // 100g≒156kcal
            proteinG: Math.round(riceAmount * 0.025 * 10) / 10,
            fatG: Math.round(riceAmount * 0.003 * 10) / 10,
            carbG: Math.round(riceAmount * 0.371 * 10) / 10,
            sodiumEqG: 0,
            category: "主食"
          },
          { 
            name: "鮭の塩焼き", 
            kcal: Math.round(mainDishAmount * 1.33),
            proteinG: Math.round(mainDishAmount * 0.225 * 10) / 10,
            fatG: Math.round(mainDishAmount * 0.045 * 10) / 10,
            carbG: 0.1,
            sodiumEqG: Math.round(mainDishAmount * 0.01 * 10) / 10,
            category: "主菜"
          },
          { 
            name: "ほうれん草のお浸し", 
            kcal: Math.round(sideDishAmount * 0.25),
            proteinG: Math.round(sideDishAmount * 0.028 * 10) / 10,
            fatG: 0.1,
            carbG: Math.round(sideDishAmount * 0.032 * 10) / 10,
            sodiumEqG: Math.round(sideDishAmount * 0.008 * 10) / 10,
            category: "副菜"
          },
          { 
            name: "味噌汁", 
            kcal: Math.round(soupAmount * 0.33),
            proteinG: Math.round(soupAmount * 0.02 * 10) / 10,
            fatG: Math.round(soupAmount * 0.01 * 10) / 10,
            carbG: Math.round(soupAmount * 0.05 * 10) / 10,
            sodiumEqG: Math.round(soupAmount * 0.012 * 10) / 10,
            category: "汁物"
          },
        ];

        await createLogMutation.mutateAsync({
          mode: "set",
          items: JSON.stringify(mockItems),
          loggedAt: new Date(),
        });
      } else {
        // 通常モード: 単品として保存
        const mockItems = [
          { 
            name: "鮭の塩焼き定食", 
            kcal: 567, 
            proteinG: 28.3, 
            fatG: 8.1, 
            carbG: 88.9, 
            sodiumEqG: 2.8 
          },
        ];

        await createLogMutation.mutateAsync({
          mode: "single",
          items: JSON.stringify(mockItems),
          loggedAt: new Date(),
        });
      }

      setIsAnalyzing(false);
    }, 1500);
  };

  const handleUndo = async (logId: string) => {
    await deleteLogMutation.mutateAsync({ id: logId });
  };

  const handleJanSubmit = async () => {
    if (!janCode) {
      toast.error("JANコードを入力してください");
      return;
    }

    setIsAnalyzing(true);

    // Mock: 実際のJANコードAPI呼び出し
    setTimeout(async () => {
      const mockItem = {
        name: "セブンイレブン おにぎり 鮭",
        kcal: 172,
        proteinG: 3.5,
        fatG: 1.2,
        carbG: 36.8,
        sodiumEqG: 0.9,
      };

      await createLogMutation.mutateAsync({
        mode: "single",
        items: JSON.stringify([mockItem]),
        loggedAt: new Date(),
      });

      setIsAnalyzing(false);
    }, 1000);
  };

  const handleVoiceRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Mock: 実際の音声認識API呼び出し
      setTimeout(() => {
        setTranscript("鮭の塩焼き定食");
        setIsRecording(false);
      }, 2000);
    }
  };

  const handleVoiceSubmit = async () => {
    if (!transcript) {
      toast.error("音声を録音してください");
      return;
    }

    setIsAnalyzing(true);

    // Mock: 音声テキストから食品を推定
    setTimeout(async () => {
      const mockItem = {
        name: transcript,
        kcal: 567,
        proteinG: 28.3,
        fatG: 8.1,
        carbG: 88.9,
        sodiumEqG: 2.8,
      };

      await createLogMutation.mutateAsync({
        mode: "single",
        items: JSON.stringify([mockItem]),
        loggedAt: new Date(),
      });

      setIsAnalyzing(false);
    }, 1000);
  };

  const getRiceKcal = (amount: number) => {
    return Math.round(amount * 1.56); // 100g≒156kcal
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">食事を記録</DialogTitle>
          <p className="text-sm text-muted-foreground">
            撮るだけで3秒保存。確認なしで即保存、あとからUndo。
          </p>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="photo">
              <Camera className="w-4 h-4 mr-2" />
              写真
            </TabsTrigger>
            <TabsTrigger value="barcode">
              <Scan className="w-4 h-4 mr-2" />
              バーコード
            </TabsTrigger>
            <TabsTrigger value="voice">
              <Mic className="w-4 h-4 mr-2" />
              音声
            </TabsTrigger>
            <TabsTrigger value="teishoku">
              <Upload className="w-4 h-4 mr-2" />
              定食
            </TabsTrigger>
          </TabsList>

          {/* 写真タブ */}
          <TabsContent value="photo" className="space-y-4">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <input {...getInputProps()} />
              {previewUrl ? (
                <div className="space-y-4">
                  <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                  {isAnalyzing && (
                    <div className="flex items-center justify-center gap-2 text-primary">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>AI分析中...</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    画像をドラッグ&ドロップ、またはクリックして選択
                  </p>
                  <p className="text-xs text-muted-foreground">
                    選択した瞬間に自動保存されます
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* バーコードタブ */}
          <TabsContent value="barcode" className="space-y-4">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="jan">JANコード</Label>
                  <Input
                    id="jan"
                    placeholder="4901234567890"
                    value={janCode}
                    onChange={(e) => setJanCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleJanSubmit();
                      }
                    }}
                  />
                  <p className="text-xs text-muted-foreground">
                    Enterキーで即保存
                  </p>
                </div>
                <Button 
                  className="w-full" 
                  onClick={handleJanSubmit}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      保存中...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      保存
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 音声タブ */}
          <TabsContent value="voice" className="space-y-4">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="text-center space-y-4">
                  <Button
                    size="lg"
                    variant={isRecording ? "destructive" : "default"}
                    onClick={handleVoiceRecord}
                    className="w-32 h-32 rounded-full"
                  >
                    <Mic className={`w-12 h-12 ${isRecording ? 'animate-pulse' : ''}`} />
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    {isRecording ? "録音中..." : "タップして録音"}
                  </p>
                  {transcript && (
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="font-medium">{transcript}</p>
                    </div>
                  )}
                </div>
                {transcript && (
                  <Button 
                    className="w-full" 
                    onClick={handleVoiceSubmit}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        保存中...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        保存
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 定食タブ */}
          <TabsContent value="teishoku" className="space-y-4">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>主食（ご飯）</Label>
                    <span className="text-sm font-medium">{riceAmount}g ≒ {getRiceKcal(riceAmount)}kcal</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={riceAmount === 100 ? "default" : "outline"}
                      onClick={() => setRiceAmount(100)}
                      className="flex-1"
                    >
                      小（100g）
                    </Button>
                    <Button
                      variant={riceAmount === 150 ? "default" : "outline"}
                      onClick={() => setRiceAmount(150)}
                      className="flex-1"
                    >
                      中（150g）
                    </Button>
                    <Button
                      variant={riceAmount === 200 ? "default" : "outline"}
                      onClick={() => setRiceAmount(200)}
                      className="flex-1"
                    >
                      大（200g）
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    茶碗1杯の目安: 150g ≒ 234kcal
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>主菜</Label>
                    <span className="text-sm font-medium">{mainDishAmount}g</span>
                  </div>
                  <Slider
                    value={[mainDishAmount]}
                    onValueChange={(value) => setMainDishAmount(value[0])}
                    min={50}
                    max={200}
                    step={10}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>副菜</Label>
                    <span className="text-sm font-medium">{sideDishAmount}g</span>
                  </div>
                  <Slider
                    value={[sideDishAmount]}
                    onValueChange={(value) => setSideDishAmount(value[0])}
                    min={30}
                    max={150}
                    step={10}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>汁物</Label>
                    <span className="text-sm font-medium">{soupAmount}ml</span>
                  </div>
                  <Slider
                    value={[soupAmount]}
                    onValueChange={(value) => setSoupAmount(value[0])}
                    min={100}
                    max={250}
                    step={10}
                    className="w-full"
                  />
                </div>

                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                    isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => {
                    setIsTeishokuMode(true);
                  }}
                >
                  <input {...getInputProps()} />
                  {previewUrl ? (
                    <div className="space-y-2">
                      <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                      {isAnalyzing && (
                        <div className="flex items-center justify-center gap-2 text-primary">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>定食を自動分割中...</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-10 h-10 mx-auto text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        定食の写真をアップロード
                      </p>
                      <p className="text-xs text-muted-foreground">
                        主食・主菜・副菜・汁物を自動分割します
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
