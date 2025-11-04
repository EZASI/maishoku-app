import { useState, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Upload, Scan, Mic, X, Loader2 } from "lucide-react";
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
    maxFiles: 1,
  });

  const resetForm = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setJanCode("");
    setTranscript("");
    setIsAnalyzing(false);
    setIsRecording(false);
  };

  const handlePhotoAnalysis = async () => {
    if (!selectedFile) {
      toast.error("画像を選択してください");
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Simulate image analysis (in production, call vision API)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock data
      const mockItems = [
        { name: "白米", kcal: 250, proteinG: 4, fatG: 1, carbG: 55, sodiumEqG: 0 },
        { name: "鮭の塩焼き", kcal: 180, proteinG: 25, fatG: 8, carbG: 0, sodiumEqG: 1200 },
        { name: "味噌汁", kcal: 40, proteinG: 2, fatG: 1, carbG: 5, sodiumEqG: 800 },
      ];

      await createLogMutation.mutateAsync({
        loggedAt: new Date(),
        mode: "set",
        items: JSON.stringify(mockItems),
        photoRefs: selectedFile.name,
      });
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleBarcodeSubmit = async () => {
    if (!janCode || janCode.length < 8) {
      toast.error("正しいJANコードを入力してください");
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // In production, call barcode API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockItem = {
        name: "商品名（JAN: " + janCode + "）",
        kcal: 200,
        proteinG: 5,
        fatG: 10,
        carbG: 25,
        sodiumEqG: 500,
      };

      await createLogMutation.mutateAsync({
        loggedAt: new Date(),
        mode: "single",
        items: JSON.stringify([mockItem]),
      });
    } catch (error) {
      console.error("Barcode scan failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleVoiceRecord = async () => {
    if (!isRecording) {
      setIsRecording(true);
      toast.info("音声入力を開始しました");
      
      // Simulate voice recording
      setTimeout(() => {
        setTranscript("朝食に納豆ご飯と味噌汁を食べました");
        setIsRecording(false);
        toast.success("音声入力が完了しました");
      }, 3000);
    }
  };

  const handleVoiceSubmit = async () => {
    if (!transcript) {
      toast.error("音声を入力してください");
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // In production, parse transcript and extract food items
      const mockItems = [
        { name: "納豆ご飯", kcal: 300, proteinG: 12, fatG: 5, carbG: 50, sodiumEqG: 400 },
        { name: "味噌汁", kcal: 40, proteinG: 2, fatG: 1, carbG: 5, sodiumEqG: 800 },
      ];

      await createLogMutation.mutateAsync({
        loggedAt: new Date(),
        mode: "set",
        items: JSON.stringify(mockItems),
      });
    } catch (error) {
      console.error("Voice processing failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>食事を記録</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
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
          </TabsList>

          <TabsContent value="photo" className="space-y-4">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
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
                    <p className="text-sm text-muted-foreground">またはクリックして選択</p>
                  </div>
                </div>
              )}
            </div>

            {selectedFile && (
              <Button
                onClick={handlePhotoAnalysis}
                disabled={isAnalyzing}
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
            )}
          </TabsContent>

          <TabsContent value="barcode" className="space-y-4">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">JANコード</label>
                <input
                  type="text"
                  value={janCode}
                  onChange={(e) => setJanCode(e.target.value)}
                  placeholder="4901234567890"
                  className="w-full mt-2 px-4 py-2 border rounded-lg"
                  maxLength={13}
                />
              </div>

              <Button
                onClick={handleBarcodeSubmit}
                disabled={isAnalyzing || !janCode}
                className="w-full"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    検索中...
                  </>
                ) : (
                  "商品を検索"
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="voice" className="space-y-4">
            <div className="space-y-4">
              <div className="text-center p-8 border-2 border-dashed rounded-lg">
                <Mic className={`w-12 h-12 mx-auto mb-4 ${isRecording ? "text-red-500 animate-pulse" : "text-muted-foreground"}`} />
                <p className="text-lg font-semibold mb-2">
                  {isRecording ? "録音中..." : "マイクボタンをクリック"}
                </p>
                <Button
                  onClick={handleVoiceRecord}
                  disabled={isRecording}
                  variant={isRecording ? "destructive" : "default"}
                >
                  {isRecording ? "録音中..." : "音声入力を開始"}
                </Button>
              </div>

              {transcript && (
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium mb-2">入力内容:</p>
                  <p>{transcript}</p>
                </div>
              )}

              {transcript && (
                <Button
                  onClick={handleVoiceSubmit}
                  disabled={isAnalyzing}
                  className="w-full"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      処理中...
                    </>
                  ) : (
                    "この食事を記録"
                  )}
                </Button>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
