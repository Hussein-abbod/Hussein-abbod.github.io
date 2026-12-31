import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { content, type Content } from "./data/portfolio";
import { localize, t, type Lang } from "./data/text";
import { reducedMotion } from "./hooks/motion";

// Labels of the interface itself. The site's content is in data/portfolio.ts.
const labels = {
  about: t("About", "نبذة عني"),
  work: t("My work", "أعمالي"),
  skills: t("Skills", "مهاراتي"),
  contact: t("Contact", "تواصل معي"),
  sections: t("Sections", "الأقسام"),
  language: t("Language", "اللغة"),
  share: t("Share this page", "مشاركة الصفحة"),
  copied: t("Link copied", "تم نسخ الرابط"),
  portrait: t("Portrait of", "صورة"),
  available: t("Available for work", "متاح للعمل"),
  email: t("Email me", "راسلني"),
  cv: t("Download CV", "السيرة الذاتية"),
  services: t("What I do", "ماذا أقدم"),
  experience: t("Education & activities", "التعليم والأنشطة"),
  whatsapp: t("WhatsApp", "واتساب"),
  emailTitle: t("Email", "البريد الإلكتروني"),
  details: t("Project details", "تفاصيل المشروع"),
  play: t("Play film", "تشغيل الفيديو"),
  pause: t("Pause film", "إيقاف الفيديو"),
  soundOn: t("Turn sound on", "تشغيل الصوت"),
  mute: t("Mute", "كتم الصوت"),
  full: t("Full screen", "ملء الشاشة"),
  film: t("film", "فيديو"),
  languages: t("Languages", "لغات البرمجة"),
  frameworks: t("Frameworks", "أطر العمل"),
  database: t("Database", "قاعدة البيانات"),
  live: t("Visit live", "زيارة الموقع"),
  source: t("Source code", "الكود المصدري"),
  close: t("Close", "إغلاق"),
  comma: t(", ", "، "),
  pageTitle: t("Hussein Abbod · AI & full-stack developer", "حسين عبود · مطور تطبيقات وذكاء اصطناعي"),
  pageText: t(
    "Portfolio of Hussein Abbod, a Computer Science (AI) student at MMU who builds web, mobile and desktop apps.",
    "أعمال حسين عبود، طالب علوم حاسوب (ذكاء اصطناعي) في جامعة MMU يبني تطبيقات ويب وجوال وكمبيوتر.",
  ),
};

interface Value extends Content { lang: Lang; setLang: (l: Lang) => void; ui: typeof labels }
const Ctx = createContext<Value | null>(null);
const KEY = "lang";

/** ?lang=ar in the link wins, then the visitor's last choice, then the browser's language. */
function firstLang(): Lang {
  const known = (v: string | null): v is Lang => v === "en" || v === "ar";
  const link = new URLSearchParams(location.search).get("lang");
  if (known(link)) return link;
  try { const saved = localStorage.getItem(KEY); if (known(saved)) return saved; } catch { /* storage blocked */ }
  return navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState(firstLang);
  const value = useMemo(() => ({ ...localize(content, lang), ui: localize(labels, lang) }), [lang]);

  // Runs before the children measure themselves, so they already see the right direction.
  const root = document.documentElement;
  if (root.lang !== lang || !root.dir) { root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr"; }
  useLayoutEffect(() => {
    document.title = value.ui.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", value.ui.pageText);
  }, [value]);

  const setLang = useCallback((l: Lang) => {
    try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.delete("lang"); history.replaceState(null, "", url); }
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(() => flushSync(() => set(l)));
    else set(l);
  }, []);

  return <Ctx.Provider value={{ ...value, lang, setLang }}>{children}</Ctx.Provider>;
}

/** Content and labels in the current language. */
export const useSite = () => useContext(Ctx)!;
