import { useContext, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import VideoCard from "../components/VideoCard.jsx";
import { SiteContext } from "../App.jsx";
import { categories, videos } from "../data/videos.js";

export default function Videos() {
  const { lang, c } = useContext(SiteContext);
  const [active, setActive] = useState("all");
  const list = active === "all" ? videos : videos.filter((video) => video.categoryId === active);

  return (
    <section className="section min-h-[70vh]">
      <SectionTitle title={c.pages.videosTitle} eyebrow={c.pages.videosIntro} />
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button key={category.id} className={`chip ${active === category.id ? "chip-active" : ""}`} onClick={() => setActive(category.id)}>
            {category[lang]}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
