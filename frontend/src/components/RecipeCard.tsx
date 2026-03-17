import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, Flame, ChevronDown, CheckCircle2, AlertTriangle } from "lucide-react";
import { Recipe } from "@/data/recipes";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LangContext";

interface RecipeCardProps {
  recipe: Recipe & {
    matchedIngredients: string[];
    missingIngredients: string[];
    score: number;
  };
  index: number;
}

const EMOJIS = ['🍲', '🥘', '🍜', '🥗', '🍛', '🫕', '🍝', '🥙'];

export function RecipeCard({ recipe, index }: RecipeCardProps) {
  const { lang, t } = useLang();
  const [showSteps, setShowSteps] = useState(false);
  const emoji = EMOJIS[index % EMOJIS.length];

  const name = lang === "en" ? recipe.nameEn : recipe.name;
  const description = lang === "en" ? recipe.descriptionEn : recipe.description;
  const cookTime = lang === "en" ? recipe.cookTimeEn : recipe.cookTime;
  const difficulty = lang === "en" ? recipe.difficultyEn : recipe.difficulty;
  const steps = lang === "en" ? recipe.stepsEn : recipe.steps;

  const diffColors: Record<string, string> = {
    "سهل": "text-primary bg-primary/10 border-primary/20",
    "متوسط": "text-warning bg-warning/10 border-warning/20",
    "صعب": "text-destructive bg-destructive/10 border-destructive/20",
    "Easy": "text-primary bg-primary/10 border-primary/20",
    "Medium": "text-warning bg-warning/10 border-warning/20",
    "Hard": "text-destructive bg-destructive/10 border-destructive/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col h-full"
    >
      <div className="relative p-6 bg-gradient-to-br from-white/5 to-transparent border-b border-white/5">
        <div className="absolute top-0 end-0 p-4">
          <div className="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center text-2xl border border-white/5 shadow-inner">
            {emoji}
          </div>
        </div>
        <h3 className="text-xl font-black mb-2 pe-16 text-foreground leading-tight">{name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px] leading-relaxed">{description}</p>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-muted-foreground">
            <Flame className="w-3.5 h-3.5 text-warning" />
            {recipe.calories} {t("سعرة", "cal")}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-muted-foreground">
            <Clock className="w-3.5 h-3.5 text-accent" />
            {cookTime}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-muted-foreground">
            <Users className="w-3.5 h-3.5 text-secondary" />
            {recipe.servings} {t("أشخاص", "servings")}
          </div>
          <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold", diffColors[difficulty] ?? diffColors["Easy"])}>
            {difficulty}
          </div>
        </div>

        <div className="space-y-4 mb-6 flex-1">
          {recipe.matchedIngredients.length > 0 && (
            <div>
              <p className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                {t("المكونات المتوفرة لديك", "Ingredients you have")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recipe.matchedIngredients.map(ing => (
                  <span key={ing} className="px-2 py-1 text-[11px] font-bold rounded-md bg-primary/15 text-primary border border-primary/20">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {recipe.missingIngredients.length > 0 && (
            <div className="bg-destructive/5 rounded-xl p-3 border border-destructive/20 mt-auto">
              <p className="text-xs font-bold text-destructive mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {t("ينقصك:", "You're missing:")}
              </p>
              <p className="text-xs font-medium text-destructive/80 leading-relaxed">
                {recipe.missingIngredients.join(lang === "ar" ? "، " : ", ")}
              </p>
            </div>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-white/5">
          <button
            onClick={() => setShowSteps(!showSteps)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors font-bold text-sm text-foreground group"
          >
            {showSteps ? t("إخفاء الخطوات", "Hide Steps") : t("عرض خطوات التحضير", "Show Preparation Steps")}
            <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", showSteps && "rotate-180")} />
          </button>

          <AnimatePresence>
            {showSteps && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <ul className="mt-4 space-y-3">
                  {steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground/90 p-3 rounded-xl bg-black/20 border border-white/5">
                      <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-white font-black text-xs shadow-lg">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed pt-0.5">{step}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
