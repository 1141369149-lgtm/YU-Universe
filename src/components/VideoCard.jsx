import { Play } from "lucide-react";
import { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import SmartImage from "./SmartImage.jsx";

export default function VideoCard({ video }) {
  const { lang } = useContext(SiteContext);
  const ref = useRef(null);

  return (
    <Link
      to={`/videos/${video.id}`}
      className="group block overflow-hidden rounded-[8px] bg-white/62 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow dark:bg-white/8"
      onMouseEnter={() => ref.current?.play?.().catch(() => {})}
      onMouseLeave={() => {
        if (ref.current) {
          ref.current.pause();
          ref.current.currentTime = 0;
        }
      }}
    >
      <div className="relative aspect-video overflow-hidden bg-tianqing/40">
        <SmartImage src={video.cover} alt={t(video.title, lang)} className="absolute inset-0 h-full w-full" />
        <video ref={ref} src={video.preview} muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-300 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-yuebai/88 px-3 py-1 text-xs font-medium text-dailan backdrop-blur dark:bg-dailan/80 dark:text-yuebai">
          {t(video.category, lang)}
        </span>
        <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-dailan/90 text-yuebai transition group-hover:scale-105">
          <Play size={18} fill="currentColor" />
        </span>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs text-dailan/55 dark:text-yuebai/55">
          <span>{video.date}</span>
          {video.isMars && <span>Mars</span>}
        </div>
        <h3 className="text-xl font-semibold text-dailan dark:text-yuebai">{t(video.title, lang)}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-dailan/68 dark:text-yuebai/68">{t(video.description, lang)}</p>
      </div>
    </Link>
  );
}
