import { useContext } from "react";
import PolaroidPhoto from "../components/PolaroidPhoto.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import VideoCard from "../components/VideoCard.jsx";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import { mars } from "../data/mars.js";
import { videos } from "../data/videos.js";

export default function Mars() {
  const { lang, c } = useContext(SiteContext);
  const marsVideos = videos.filter((video) => mars.marsVideos.includes(video.id));
  return (
    <>
      <section className="mx-auto grid min-h-[58vh] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-medium text-cangqing dark:text-tianqing">{lang === "zh" ? "火星" : "Mars"}</p>
          <h1 className="text-6xl font-semibold sm:text-8xl">Mars</h1>
          <p className="mt-6 text-xl leading-9 text-dailan/72 dark:text-yuebai/75">{c.pages.marsIntro}</p>
        </div>
        <div className="rounded-[8px] bg-dailan p-8 text-yuebai shadow-soft dark:bg-[#0c2730]">
          <p className="text-2xl leading-10">{t(mars.influenceText, lang)}</p>
        </div>
      </section>

      <section className="section">
        <SectionTitle title={lang === "zh" ? "Concert Memories 演唱会记忆" : "Concert Memories"} />
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {mars.concertPhotos.map((photo, index) => (
            <PolaroidPhoto key={photo.id} moment={{ ...photo, date: "Mars" }} index={index} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle title={lang === "zh" ? "Mars Videos 火星视频" : "Mars Videos"} />
        <div className="grid gap-6 md:grid-cols-3">
          {marsVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle title={lang === "zh" ? "Lyrics Fragments 歌词碎片" : "Lyrics Fragments"} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mars.lyricsFragments.map((line, index) => (
            <div key={t(line, lang)} className="rounded-[8px] border border-piaose/35 bg-white/50 p-6 shadow-soft dark:border-white/10 dark:bg-white/8" style={{ transform: `translateY(${index % 2 ? 16 : 0}px)` }}>
              <p className="text-xl font-semibold">{t(line, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle title={lang === "zh" ? "What He Gave Me 他带给我的" : "What He Gave Me"} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {mars.gifts.map((gift) => (
            <div key={t(gift, lang)} className="rounded-[8px] bg-dailan px-5 py-8 text-center text-xl font-semibold text-yuebai shadow-soft dark:bg-white/10">
              {t(gift, lang)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
