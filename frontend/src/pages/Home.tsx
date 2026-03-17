import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, UtensilsCrossed, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ImageUpload } from "@/components/ImageUpload";
import { IngredientTags } from "@/components/IngredientTags";
import { RecipeCard } from "@/components/RecipeCard";
import { useAnalyzeImage } from "@/hooks/useAnalyzeImage";
import { getMatchedRecipes } from "@/data/recipes";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/context/LangContext";

export default function Home() {
  const { toast } = useToast();
  const { lang, t } = useLang();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [isGeneratingRecipes, setIsGeneratingRecipes] = useState(false);
  const [suggestedRecipes, setSuggestedRecipes] = useState<ReturnType<typeof getMatchedRecipes>>([]);

  const analyzeMutation = useAnalyzeImage({
    mutation: {
      onSuccess: (data) => {
        if (data.ingredients && data.ingredients.length > 0) {
          setIngredients(data.ingredients);
          toast({
            title: t("نجاح!", "Success!"),
            description: t(
              `تم اكتشاف ${data.ingredients.length} مكونات بنجاح.`,
              `Detected ${data.ingredients.length} ingredients successfully.`
            ),
            className: "bg-primary text-primary-foreground border-primary",
          });
        } else {
          toast({
            variant: "destructive",
            title: t("تنبيه", "Notice"),
            description: t(
              "لم يتم اكتشاف مكونات واضحة. تأكد من جودة الصورة.",
              "No clear ingredients detected. Please check image quality."
            ),
          });
        }
      },
      onError: (err) => {
        toast({
          variant: "destructive",
          title: t("حدث خطأ", "Error"),
          description: err.message || t("فشل في تحليل الصورة. حاول مرة أخرى.", "Failed to analyze image. Please try again."),
        });
      },
    },
  });

  const handleImageSelected = (base64Image: string) => {
    setSuggestedRecipes([]);
    analyzeMutation.mutate({ data: { image: base64Image } });
  };

  const handleGenerateRecipes = () => {
    if (ingredients.length === 0) {
      toast({
        variant: "destructive",
        description: t(
          "الرجاء إضافة مكون واحد على الأقل للبحث عن وصفات.",
          "Please add at least one ingredient to search for recipes."
        ),
      });
      return;
    }

    setIsGeneratingRecipes(true);

    setTimeout(() => {
      const matched = getMatchedRecipes(ingredients, lang);
      setSuggestedRecipes(matched);
      setIsGeneratingRecipes(false);

      if (matched.length === 0) {
        toast({
          title: t("لم نجد وصفات مناسبة", "No matching recipes found"),
          description: t("حاول إضافة المزيد من المكونات المتنوعة.", "Try adding more varied ingredients."),
        });
      } else {
        document.getElementById("recipes-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 1200);
  };

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm mb-6 shadow-[0_0_20px_hsla(var(--primary)/0.2)]"
          >
            <Sparkles className="w-4 h-4" />
            {t("ذكاء اصطناعي للطبخ", "AI-Powered Cooking")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6 leading-tight"
          >
            {t("ماذا يوجد في", "What's in your")}{" "}
            <br className="hidden sm:block" />
            <span className="text-glow-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-[#00c96a]">
              {t("ثلاجتك", "fridge")}
            </span>
            <span className="mx-3 text-muted-foreground">؟</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed"
          >
            {t(
              "التقط صورة لمحتويات ثلاجتك ودع الذكاء الاصطناعي يقترح لك أفضل الوصفات بناءً على ما تملكه. وفر وقتك وتجنب هدر الطعام!",
              "Snap a photo of your fridge contents and let AI suggest the best recipes based on what you have. Save time and avoid food waste!"
            )}
          </motion.p>
        </div>

        <div className="relative z-10">
          <ImageUpload
            onImageSelected={handleImageSelected}
            isAnalyzing={analyzeMutation.isPending}
          />
        </div>

        {ingredients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <IngredientTags
              ingredients={ingredients}
              onAdd={(ing) => setIngredients([...ingredients, ing])}
              onRemove={(ing) => setIngredients(ingredients.filter((i) => i !== ing))}
            />

            <div className="flex justify-center mt-10">
              <button
                onClick={handleGenerateRecipes}
                disabled={isGeneratingRecipes || ingredients.length === 0}
                className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-black text-lg overflow-hidden shadow-[0_10px_40px_hsla(var(--primary)/0.4)] hover:shadow-[0_15px_50px_hsla(var(--primary)/0.6)] hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative flex items-center gap-3">
                  {isGeneratingRecipes ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <UtensilsCrossed className="w-6 h-6" />
                  )}
                  {isGeneratingRecipes
                    ? t("جاري ابتكار الوصفات...", "Finding recipes...")
                    : t("اقترح لي وصفات سحرية!", "Suggest Magic Recipes!")}
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {suggestedRecipes.length > 0 && (
          <div id="recipes-section" className="mt-32 max-w-7xl mx-auto relative z-10 scroll-mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                {t("الوصفات", "Recipes")}{" "}
                <span className="text-glow-secondary text-secondary">
                  {t("المقترحة لك", "Suggested for You")}
                </span>
              </h2>
              <p className="text-muted-foreground">
                {t(
                  "اخترنا لك أفضل الأطباق بناءً على المكونات المتوفرة لديك",
                  "We picked the best dishes based on your available ingredients"
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {suggestedRecipes.map((recipe, index) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={index} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
