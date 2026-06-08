import { X } from "lucide-react";
import { useContext, useState } from "react";
import PolaroidPhoto from "../components/PolaroidPhoto.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import SmartImage from "../components/SmartImage.jsx";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import { moments } from "../data/moments.js";

export default function Moments() {
  const { lang, c } = useContext(SiteContext);
  const [active, setActive] = useState(null);
  return (
    <section className="section min-h-[70vh]">
      <SectionTitle title={c.pages.momentsTitle} eyebrow={c.pages.momentsIntro} />
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {moments.map((moment, index) => (
          <PolaroidPhoto key={moment.id} moment={moment} index={index} onClick={() => setActive(moment)} />
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-dailan/80 p-5 backdrop-blur" onClick={() => setActive(null)}>
          <button className="absolute right-5 top-5 icon-btn bg-yuebai text-dailan" aria-label="Close preview">
            <X size={20} />
          </button>
          <div className="max-h-[86vh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <SmartImage src={active.image} alt={t(active.caption, lang)} className="max-h-[78vh] rounded-[8px] bg-yuebai shadow-soft" />
            <p className="mt-4 text-center text-yuebai">{t(active.caption, lang)} · {active.date}</p>
          </div>
        </div>
      )}
    </section>
  );
}
