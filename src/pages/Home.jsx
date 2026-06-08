import { ArrowRight, Mail } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard.jsx";
import HappinessCard from "../components/HappinessCard.jsx";
import PolaroidPhoto from "../components/PolaroidPhoto.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import SmartImage from "../components/SmartImage.jsx";
import VideoCard from "../components/VideoCard.jsx";
import { SiteContext } from "../App.jsx";
import { articles } from "../data/articles.js";
import { happiness } from "../data/happiness.js";
import { t } from "../data/i18n.js";
import { mars } from "../data/mars.js";
import { moments } from "../data/moments.js";
import { videos } from "../data/videos.js";

export default function Home() {
  const { lang, c } = useContext(SiteContext);
  const featured = videos.filter((video) => video.featured).slice(0, 3);
  const marsVideos = videos.filter((video) => mars.marsVideos.includes(video.id)).slice(0, 3);

  return (
    <>
      <section className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-5 pb-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-cangqing dark:text-tianqing">YU's Universe</p>
          <h1 className="text-[clamp(4.5rem,15vw,11rem)] font-semibold leading-[0.88] tracking-normal text-dailan dark:text-yuebai">YU</h1>
          <h2 className="mt-5 text-3xl font-semibold tracking-normal sm:text-5xl">YU's Universe</h2>
          <p className="mt-5 text-xl text-dailan/70 dark:text-yuebai/72">{c.home.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {c.home.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-dailan/10 bg-white/46 px-4 py-2 text-sm text-dailan/72 shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-yuebai/75">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/videos" className="btn-primary">
              {c.buttons.viewVideos}
              <ArrowRight size={18} />
            </Link>
            <Link to="/moments" className="btn-secondary">
              {c.buttons.exploreMoments}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 h-24 w-24 rounded-full border border-piaose/60" />
          <SmartImage
            src="/images/profile/hero.jpg"
            alt="YU"
            className="mx-auto aspect-[4/5] max-h-[70vh] rounded-[8px] bg-tianqing/50 shadow-soft"
            fallbackClass="hero-fallback"
          />
          <div className="absolute -bottom-5 right-5 rounded-[8px] bg-yuebai/90 px-5 py-4 text-sm shadow-soft backdrop-blur dark:bg-dailan/90">
            Life · Video · Music
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <SectionTitle title={c.home.aboutTitle} />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <p className="text-balance text-2xl leading-10 text-dailan/78 dark:text-yuebai/80">{c.home.about}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {c.home.keywords.map((keyword) => (
              <div key={keyword} className="rounded-[8px] bg-white/50 p-5 text-center font-medium shadow-soft dark:bg-white/8">
                {keyword}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionTitle
          title={c.home.featured}
          action={
            <Link to="/videos" className="link-action">
              {c.buttons.moreVideos}
              <ArrowRight size={17} />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle
          title={c.home.moments}
          action={
            <Link to="/moments" className="link-action">
              {c.buttons.moreMoments}
              <ArrowRight size={17} />
            </Link>
          }
        />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {moments.slice(0, 6).map((moment, index) => (
              <PolaroidPhoto key={moment.id} moment={moment} index={index} />
            ))}
          </div>
          <div className="grid content-start gap-5">
            {articles.slice(0, 2).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section overflow-hidden rounded-none bg-dailan px-5 py-16 text-yuebai shadow-soft dark:bg-[#0c2730] sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-medium text-tianqing">Stage light · Energy</p>
              <h2 className="text-3xl font-semibold tracking-normal text-yuebai sm:text-4xl">{c.home.marsTitle}</h2>
            </div>
            <div>
              <Link to="/mars" className="rounded-full bg-yuebai px-5 py-3 text-sm font-semibold text-dailan transition hover:bg-tianqing">
                Mars
              </Link>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <p className="text-xl leading-9 text-yuebai/82">{c.home.marsText}</p>
            <div className="grid gap-5 sm:grid-cols-3">
              {marsVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {mars.lyricsFragments.map((line) => (
              <span key={t(line, lang)} className="rounded-[8px] border border-tianqing/25 bg-white/8 px-5 py-3 text-sm text-yuebai/86">
                {t(line, lang)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionTitle title={c.home.happiness} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {happiness.map((item) => (
            <HappinessCard key={t(item.label, lang)} item={item} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="rounded-[8px] bg-white/56 p-8 shadow-soft dark:bg-white/8">
          <Mail className="mb-5 text-cangqing dark:text-tianqing" />
          <p className="text-2xl font-semibold">{c.home.contactText}</p>
          <Link to="/contact" className="link-action mt-6">
            Contact
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
