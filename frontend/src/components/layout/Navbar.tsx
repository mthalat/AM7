import { motion } from "framer-motion";
import { Facebook } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { lang, setLang, t } = useLang();

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/5 px-4 sm:px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* AM Logo + App Name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="relative flex-shrink-0">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-secondary to-[#4f46e5] flex items-center justify-center font-black text-white text-base tracking-tighter shadow-[0_0_20px_hsla(var(--secondary)/0.5)]">
              AM
              <div className="absolute inset-0 rounded-xl border-[1.5px] border-white/20" />
              <div className="absolute -inset-[2px] rounded-[13px] border border-transparent" style={{background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary))) border-box', WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'destination-out', maskComposite: 'exclude'}} />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent leading-none">
              {t("فريدج جينيس", "Fridge Genius")}
            </h1>
            <p className="text-[11px] font-semibold text-muted-foreground leading-none mt-0.5">
              {t("اطبخ من ثلاجتك بذكاء", "Cook smart from your fridge")}
            </p>
          </div>
        </motion.div>

        {/* Right controls */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          {/* Facebook link */}
          <a
            href="https://www.facebook.com/share/1CJ7hSRXRd/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[rgba(24,119,242,0.12)] hover:bg-[rgba(24,119,242,0.22)] border border-[rgba(24,119,242,0.25)] hover:border-[rgba(24,119,242,0.45)] text-[#60a5fa] font-bold text-xs sm:text-sm transition-all"
          >
            <Facebook className="w-4 h-4" />
            <span className="hidden sm:inline">{t("صفحتنا", "Our Page")}</span>
          </a>

          {/* Language toggle */}
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 gap-1">
            <button
              onClick={() => setLang("ar")}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold transition-all",
                lang === "ar"
                  ? "bg-gradient-to-r from-secondary to-[#4f46e5] text-white shadow-[0_2px_10px_hsla(var(--secondary)/0.4)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              عربي
            </button>
            <button
              onClick={() => setLang("en")}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold transition-all",
                lang === "en"
                  ? "bg-gradient-to-r from-secondary to-[#4f46e5] text-white shadow-[0_2px_10px_hsla(var(--secondary)/0.4)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              EN
            </button>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}
