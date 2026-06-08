import { Sparkles } from "lucide-react";
import { useContext } from "react";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";

export default function HappinessCard({ item }) {
  const { lang } = useContext(SiteContext);
  return (
    <div className="rounded-[8px] border border-white/60 bg-white/46 p-5 shadow-soft backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/8">
      <Sparkles className="mb-4 text-cangqing dark:text-tianqing" size={19} />
      <p className="text-xs font-medium uppercase text-dailan/50 dark:text-yuebai/50">{t(item.label, lang)}</p>
      <p className="mt-2 text-lg font-semibold text-dailan dark:text-yuebai">{t(item.value, lang)}</p>
    </div>
  );
}
