import { Facebook } from "lucide-react";
import { useLang } from "@/context/LangContext";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="mt-24 border-t border-white/5 bg-background/50 py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* AM Logo */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-[#4f46e5] flex items-center justify-center font-black text-white text-sm shadow-[0_0_20px_hsla(var(--secondary)/0.4)]">
            AM
          </div>
          <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            {t("فريدج جينيس", "Fridge Genius")}
          </div>
        </div>

        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed mb-8">
          {t(
            "الذكاء الاصطناعي في مطبخك. صوّر ثلاجتك، وسنقوم بتحليل المكونات واقتراح أشهى الوصفات فوراً.",
            "AI in your kitchen. Snap your fridge, we'll analyze ingredients and suggest the best recipes instantly."
          )}
        </p>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/share/1CJ7hSRXRd/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgba(24,119,242,0.12)] hover:bg-[rgba(24,119,242,0.22)] border border-[rgba(24,119,242,0.25)] hover:border-[rgba(24,119,242,0.45)] text-[#60a5fa] font-bold text-sm transition-all mb-8"
        >
          <Facebook className="w-4 h-4" />
          {t("تابعنا على فيسبوك", "Follow us on Facebook")}
        </a>

        <div className="mt-8 text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} AM — {t("فريدج جينيس. جميع الحقوق محفوظة.", "Fridge Genius. All rights reserved.")}
        </div>
      </div>
    </footer>
  );
}
