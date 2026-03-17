import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Carrot } from "lucide-react";
import { useLang } from "@/context/LangContext";

interface IngredientTagsProps {
  ingredients: string[];
  onAdd: (ingredient: string) => void;
  onRemove: (ingredient: string) => void;
}

export function IngredientTags({ ingredients, onAdd, onRemove }: IngredientTagsProps) {
  const { t, isAr } = useLang();
  const [inputValue, setInputValue] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      onAdd(trimmed);
      setInputValue("");
    }
  };

  if (ingredients.length === 0 && !inputValue) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 bg-card/50 backdrop-blur-md rounded-3xl p-8 border border-white/5">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-secondary/20 text-secondary">
          <Carrot className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold">{t("المكونات المكتشفة", "Detected Ingredients")}</h3>
          <p className="text-sm text-muted-foreground">
            {t("يمكنك حذف أو إضافة مكونات يدوياً لتحسين النتائج", "You can remove or add ingredients manually to improve results")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <AnimatePresence>
          {ingredients.map((ing) => (
            <motion.div
              key={ing}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="group flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-full font-semibold text-sm cursor-pointer hover:bg-destructive/10 hover:border-destructive/30 hover:text-destructive transition-colors select-none"
              onClick={() => onRemove(ing)}
            >
              <span>{ing}</span>
              <X className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleAdd} className="flex gap-3 relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t("أضف مكوناً يدوياً (مثال: حليب، دقيق...)", "Add ingredient manually (e.g. milk, flour...)")}
          dir={isAr ? "rtl" : "ltr"}
          className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/50 transition-all placeholder:text-muted-foreground/50"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="absolute start-2 top-2 bottom-2 px-6 rounded-xl bg-secondary text-white font-bold text-sm shadow-[0_4px_15px_hsla(var(--secondary)/0.4)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary/90 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {t("إضافة", "Add")}
        </button>
      </form>
    </div>
  );
}
