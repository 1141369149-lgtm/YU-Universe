import { ArrowLeft } from "lucide-react";
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import VideoCard from "../components/VideoCard.jsx";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import { videos } from "../data/videos.js";

export default function VideoDetail() {
  const { id } = useParams();
  const { lang, c } = useContext(SiteContext);
  const video = videos.find((item) => item.id === id) || videos[0];
  const related = videos.filter((item) => item.id !== video.id && item.categoryId === video.categoryId).slice(0, 3);

  return (
    <section className="section">
      <Link to="/videos" className="link-action mb-8">
        <ArrowLeft size={17} />
        {c.buttons.backVideos}
      </Link>
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <video controls poster={video.cover} src={video.videoUrl} className="aspect-video w-full rounded-[8px] bg-dailan shadow-soft" />
        <div className="rounded-[8px] bg-white/56 p-6 shadow-soft dark:bg-white/8">
          <p className="text-sm text-cangqing dark:text-tianqing">{t(video.category, lang)} · {video.date}</p>
          <h1 className="mt-3 text-4xl font-semibold">{t(video.title, lang)}</h1>
          <p className="mt-5 text-lg leading-8 text-dailan/72 dark:text-yuebai/72">{t(video.description, lang)}</p>
          <p className="mt-5 leading-8 text-dailan/70 dark:text-yuebai/70">{t(video.detail, lang)}</p>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-6 text-2xl font-semibold">{lang === "zh" ? "相关视频" : "Related Videos"}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <VideoCard key={item.id} video={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
