import { useContext } from "react";
import ArticleCard from "../components/ArticleCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { SiteContext } from "../App.jsx";
import { articles } from "../data/articles.js";

export default function Articles() {
  const { c } = useContext(SiteContext);
  return (
    <section className="section min-h-[70vh]">
      <SectionTitle title={c.pages.articlesTitle} eyebrow={c.pages.articlesIntro} />
      <div className="grid gap-6 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
