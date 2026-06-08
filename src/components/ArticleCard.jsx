import { ExternalLink } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import SmartImage from "./SmartImage.jsx";

export default function ArticleCard({ article }) {
  const { lang, c } = useContext(SiteContext);
  return (
    <article className="overflow-hidden rounded-[8px] bg-white/62 shadow-soft transition duration-300 hover:-translate-y-1 dark:bg-white/8">
      <SmartImage src={article.cover} alt={t(article.title, lang)} className="aspect-[16/10] bg-ailv/50" />
      <div className="p-5">
        <p className="text-xs text-dailan/55 dark:text-yuebai/55">{article.date}</p>
        <h3 className="mt-2 text-xl font-semibold text-dailan dark:text-yuebai">{t(article.title, lang)}</h3>
        <p className="mt-2 text-sm leading-6 text-dailan/68 dark:text-yuebai/68">{t(article.summary, lang)}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to={`/articles/${article.id}`} className="btn-small">
            {c.buttons.readMore}
          </Link>
          <a href={article.originalUrl} target="_blank" rel="noreferrer" className="btn-ghost-small">
            {c.buttons.original}
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
