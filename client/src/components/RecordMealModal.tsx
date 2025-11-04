import { useState, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Upload, Scan, Mic, X, Loader2, Utensils, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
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

  // 定食モード用のstate
  const [riceAmount, setRiceAmount] = useState<100 | 150 | 200>(150);
  const [mainDish, setMainDish] = useState("");
  const [sideDish, setSideDish] = useState("");
  const [soup, setSoup] = useState("");

  const createLogMutation = trpc.log.create.useMutation({
    onSuccess: () => {
      toast.success("食事を記録しました");
      onClose();
      resetForm();
    },
    onError: (error) => {
      toast.error("記録に失敗しました: " + error.message);
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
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
    setMainDish("");
    setSideDish("");
    setSoup("");
  };

  const handlePhotoSubmit = async () => {
    if (!selectedFile) {
      toast.error("画像を選択してください");
      return;
    }

    setIsAnalyzing(true);

    // Mock: 実際のAI画像認識APIを呼び出す
    setTimeout(async () => {
      const mockItems = [
        { name: "鮭の塩焼き", kcal: 133, proteinG: 22.5, fatG: 4.5, carbG: 0.1, sodiumEqG: 100 },
        { name: "ご飯", kcal: 234, proteinG: 3.8, fatG: 0.5, carbG: 55.7, sodiumEqG: 0 },
      ];

      await createLogMutation.mutateAsync({
        mode: "single",
        items: JSON.stringify(mockItems),
        loggedAt: new Date(),
      });

      setIsAnalyzing(false);
    }, 1500);
  };

  const handleSetMealSubmit = async () => {
    if (!mainDish) {
      toast.error("主菜を入力してください");
      return;
    }

    // 茶碗ゲージに基づいたカロリー計算（150g≒234kcal）
    const riceKcal = (riceAmount / 150) * 234;
    const riceProtein = (riceAmount / 150) * 3.8;
    const riceCarb = (riceAmount / 150) * 55.7;

    const items = [
      { name: `ご飯 ${riceAmount}g`, kcal: Math.round(riceKcal), proteinG: riceProtein, fatG: 0.5, carbG: riceCarb, sodiumEqG: 0 },
    ];

    if (mainDish) {
      items.push({ name: mainDish, kcal: 200, proteinG: 20, fatG: 10, carbG: 5, sodiumEqG: 800 });
    }
    if (sideDish) {
      items.push({ name: sideDish, kcal: 50, proteinG: 2, fatG: 1, carbG: 8, sodiumEqG: 500 });
    }
    if (soup) {
      items.push({ name: soup, kcal: 36, proteinG: 2.2, fatG: 1.2, carbG: 4.2, sodiumEqG: 1500 });
    }

    await createLogMutation.mutateAsync({
      mode: "set",
      items: JSON.stringify(items),
      loggedAt: new Date(),
    });
  };

  const handleBarcodeSubmit = async () => {
    if (!janCode || janCode.length < 8) {
      toast.error("正しいJANコードを入力してください");
      return;
    }

    // Mock: 実際のバーコードAPIを呼び出す
    const mockItem = {
      name: "おにぎり（鮭）",
      kcal: 179,
      proteinG: 4.2,
      fatG: 0.8,
      carbG: 39.2,
      sodiumEqG: 900,
    };

    await createLogMutation.mutateAsync({
      mode: "single",
      items: JSON.stringify([mockItem]),
      loggedAt: new Date(),
    });
  };

  const handleVoiceStart = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast.error("お使いのブラウザは音声認識に対応していません");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ja-JP';
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsRecording(true);
      toast.info("音声入力を開始しました");
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      toast.error("音声認識に失敗しました");
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const handleVoiceSubmit = async () => {
    if (!transcript) {
      toast.error("音声を入力してください");
      return;
    }

    // Mock: 実際の音声→食品マスター変換APIを呼び出す
    const mockItem = {
      name: transcript,
      kcal: 300,
      proteinG: 15,
      fatG: 10,
      carbG: 35,
      sodiumEqG: 1000,
    };

    await createLogMutation.mutateAsync({
      mode: "single",
      items: JSON.stringify([mockItem]),
      loggedAt: new Date(),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>食事を記録</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="photo">
              <Camera className="w-4 h-4 mr-2" />
              写真
            </TabsTrigger>
            <TabsTrigger value="set">
              <Utensils className="w-4 h-4 mr-2" />
              定食
            </TabsTrigger>
            <TabsTrigger value="barcode">
              <Scan className="w-4 h-4 mr-2" />
              バーコード
            </TabsTrigger>
            <TabsTrigger value="voice">
              <Mic className="w-4 h-4 mr-2" />
              音声
            </TabsTrigger>
          </TabsList>

          {/* 写真タブ */}
          <TabsContent value="photo" className="space-y-4">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'
              }`}
            >
              <input {...getInputProps()} />
              {previewUrl ? (
                <div className="relative">
                  <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                      setPreviewUrl(null);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-lg font-semibold">画像をドラッグ&ドロップ</p>
                    <p className="text-sm text-muted-foreground mt-1">またはクリックして選択</p>
                  </div>
                </div>
              )}
            </div>

            <Button
              onClick={handlePhotoSubmit}
              disabled={!selectedFile || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  解析中...
                </>
              ) : (
                "この食事を記録"
              )}
            </Button>
          </TabsContent>

          {/* 定食タブ */}
          <TabsContent value="set" className="space-y-4">
            <div className="space-y-4">
              {/* 茶碗ゲージ */}
              <Card>
                <CardContent className="pt-6">
                  <Label className="text-base font-semibold mb-3 block">ご飯の量（茶碗ゲージ）</Label>
                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      variant={riceAmount === 100 ? "default" : "outline"}
                      onClick={() => setRiceAmount(100)}
                      className="flex flex-col h-auto py-4"
                    >
                      <span className="text-lg font-bold">軽め</span>
                      <span className="text-sm">100g</span>
                      <span className="text-xs text-muted-foreground">≒156kcal</span>
                    </Button>
                    <Button
                      variant={riceAmount === 150 ? "default" : "outline"}
                      onClick={() => setRiceAmount(150)}
                      className="flex flex-col h-auto py-4"
                    >
                      <span className="text-lg font-bold">中</span>
                      <span className="text-sm">150g</span>
                      <span className="text-xs text-muted-foreground">≒234kcal</span>
                    </Button>
                    <Button
                      variant={riceAmount === 200 ? "default" : "outline"}
                      onClick={() => setRiceAmount(200)}
                      className="flex flex-col h-auto py-4"
                    >
                      <span className="text-lg font-bold">大盛り</span>
                      <span className="text-sm">200g</span>
                      <span className="text-xs text-muted-foreground">≒312kcal</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* 主菜・副菜・汁物 */}
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="mainDish">主菜（必須）</Label>
                  <Input
                    id="mainDish"
                    value={mainDish}
                    onChange={(e) => setMainDish(e.target.value)}
                    placeholder="例: 鮭の塩焼き、豚の生姜焼き"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sideDish">副菜（任意）</Label>
                  <Input
                    id="sideDish"
                    value={sideDish}
                    onChange={(e) => setSideDish(e.target.value)}
                    placeholder="例: ほうれん草のおひたし、きんぴらごぼう"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="soup">汁物（任意）</Label>
                  <Input
                    id="soup"
                    value={soup}
                    onChange={(e) => setSoup(e.target.value)}
                    placeholder="例: 味噌汁、豚汁"
                  />
                </div>
              </div>
            </div>

            <Button
              onClick={handleSetMealSubmit}
              disabled={!mainDish || createLogMutation.isPending}
              className="w-full"
            >
              {createLogMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  記録中...
                </>
              ) : (
                "定食を記録"
              )}
            </Button>
          </TabsContent>

          {/* バーコードタブ */}
          <TabsContent value="barcode" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="janCode">JANコード（13桁または8桁）</Label>
              <Input
                id="janCode"
                value={janCode}
                onChange={(e) => setJanCode(e.target.value)}
                placeholder="4901234567890"
                maxLength={13}
              />
              <p className="text-xs text-muted-foreground">
                商品パッケージのバーコード下の数字を入力してください
              </p>
            </div>

            <Button
              onClick={handleBarcodeSubmit}
              disabled={!janCode || createLogMutation.isPending}
              className="w-full"
            >
              {createLogMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  検索中...
                </>
              ) : (
                "商品を検索"
              )}
            </Button>
          </TabsContent>

          {/* 音声タブ */}
          <TabsContent value="voice" className="space-y-4">
            <div className="space-y-4">
              <div className="text-center p-8 border-2 border-dashed rounded-lg">
                <Mic className={`w-12 h-12 mx-auto mb-4 ${isRecording ? 'text-red-500 animate-pulse' : 'text-muted-foreground'}`} />
                <p className="text-lg font-semibold mb-2">
                  {isRecording ? "聞いています..." : "音声で食事を記録"}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  例: 「朝食に納豆ご飯と味噌汁を食べました」
                </p>
                <Button
                  onClick={handleVoiceStart}
                  disabled={isRecording}
                  variant={isRecording ? "destructive" : "default"}
                >
                  {isRecording ? "録音中..." : "音声入力を開始"}
                </Button>
              </div>

              {transcript && (
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-semibold mb-1">認識結果:</p>
                  <p className="text-sm">{transcript}</p>
                </div>
              )}
            </div>

            <Button
              onClick={handleVoiceSubmit}
              disabled={!transcript || createLogMutation.isPending}
              className="w-full"
            >
              {createLogMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  記録中...
                </>
              ) : (
                "この食事を記録"
              )}
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
