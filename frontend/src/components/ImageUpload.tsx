import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Camera, X } from "lucide-react";
import { cn, fileToBase64 } from "@/lib/utils";
import { useLang } from "@/context/LangContext";

interface ImageUploadProps {
  onImageSelected: (base64Image: string) => void;
  isAnalyzing: boolean;
}

export function ImageUpload({ onImageSelected, isAnalyzing }: ImageUploadProps) {
  const { t } = useLang();
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(t("الرجاء اختيار صورة صالحة", "Please select a valid image"));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert(t("حجم الصورة كبير جداً. الحد الأقصى 10 ميجابايت.", "Image too large. Max 10MB."));
      return;
    }
    try {
      const base64 = await fileToBase64(file);
      setPreview(base64);
      onImageSelected(base64);
    } catch {
      alert(t("حدث خطأ أثناء قراءة الصورة", "Error reading image"));
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  const clearImage = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="upload-zone"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer",
              dragOver ? "border-primary bg-primary/5 scale-[1.02]" : "border-primary/30 bg-card hover:border-primary/60 hover:bg-card/80"
            )}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            <div className="px-8 py-16 flex flex-col items-center justify-center text-center space-y-6 relative z-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center shadow-[0_0_30px_hsla(var(--primary)/0.15)]">
                <UploadCloud className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-black mb-2">
                  {t("امسح محتويات ثلاجتك", "Scan Your Fridge")}
                </h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  {t(
                    "اسحب وأفلت صورة لمحتويات ثلاجتك هنا، أو اضغط لاختيار صورة من جهازك.",
                    "Drag & drop a photo of your fridge here, or click to choose from your device."
                  )}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-[0_4px_20px_hsla(var(--primary)/0.4)] hover:-translate-y-0.5 transition-all flex items-center gap-2"
                  onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                >
                  <UploadCloud className="w-4 h-4" />
                  {t("اختر صورة", "Choose Image")}
                </button>
                <button
                  className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 font-bold text-sm transition-all flex items-center gap-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (fileInputRef.current) {
                      fileInputRef.current.capture = "environment";
                      fileInputRef.current.click();
                    }
                  }}
                >
                  <Camera className="w-4 h-4 text-accent" />
                  {t("التقط صورة", "Take Photo")}
                </button>
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </motion.div>
        ) : (
          <motion.div
            key="preview-zone"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden glass-panel border-primary/20 shadow-[0_10px_40px_hsla(var(--primary)/0.1)]"
          >
            <img
              src={preview}
              alt="Uploaded fridge content"
              className={cn(
                "w-full h-[400px] object-cover transition-all duration-700",
                isAnalyzing && "brightness-50 blur-[2px] grayscale-[50%]"
              )}
            />
            {isAnalyzing ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative w-20 h-20 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-white/10" />
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-secondary/80 border-b-transparent animate-[spin_1.5s_linear_infinite_reverse]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 text-glow-primary">
                  {t("جاري تحليل المكونات...", "Analyzing ingredients...")}
                </h3>
                <p className="text-white/70 text-sm">
                  {t("الذكاء الاصطناعي يتعرف على الأطعمة", "AI is recognizing the food items")}
                </p>
              </div>
            ) : (
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">📸</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t("تم رفع الصورة", "Image uploaded")}</p>
                    <p className="text-xs text-muted-foreground">{t("جاهز لاقتراح الوصفات", "Ready to suggest recipes")}</p>
                  </div>
                </div>
                <button
                  onClick={clearImage}
                  className="p-2.5 bg-destructive/20 text-destructive rounded-xl hover:bg-destructive/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            {isAnalyzing && (
              <motion.div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_rgba(0,232,135,1)]"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
