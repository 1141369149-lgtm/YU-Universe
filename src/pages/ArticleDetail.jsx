import { ArrowLeft, ExternalLink } from "lucide-react";
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import SmartImage from "../components/SmartImage.jsx";
import { SiteContext } from "../App.jsx";
import { articles } from "../data/articles.js";
import { t } from "../data/i18n.js";

export default function ArticleDetail() {
  const { id } = useParams();
  const { lang, c } = useContext(SiteContext);
  const article = articles.find((item) => item.id === id) || articles[0];

  return (
    <article className="section max-w-4xl">
      <Link to="/articles" className="link-action mb-8">
        <ArrowLeft size={17} />
        {c.buttons.backArticles}
      </Link>
      <p className="text-sm text-cangqing dark:text-tianqing">{article.date}</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{t(article.title, lang)}</h1>
      <p className="mt-5 text-xl leading-9 text-dailan/70 dark:text-yuebai/72">{t(article.summary, lang)}</p>
      <SmartImage src={article.cover} alt={t(article.title, lang)} className="mt-8 aspect-[16/9] rounded-[8px] bg-ailv/50 shadow-soft" />
      <div className="prose-yu mt-10">
        {article.content[lang].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {article.longImage && <SmartImage src={article.longImage} alt={`${t(article.title, lang)} long image`} className="mt-10 rounded-[8px] bg-tianqing/40 shadow-soft" />}
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={article.originalUrl} target="_blank" rel="noreferrer" className="btn-primary">
          {c.buttons.original}
          <ExternalLink size={17} />
        </a>
        <Link to="/articles" className="btn-secondary">
          {c.buttons.backArticles}
        </Link>
      </div>
    </article>
  );
}
