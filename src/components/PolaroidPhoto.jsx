import { useContext } from "react";
import { SiteContext } from "../App.jsx";
import { t } from "../data/i18n.js";
import SmartImage from "./SmartImage.jsx";

export default function PolaroidPhoto({ moment, index = 0, onClick }) {
  const { lang } = useContext(SiteContext);
  const rotate = [-2.5, 1.5, -1, 2.2, -1.8][index % 5];

  return (
    <button
      className="group relative w-full bg-white p-3 pb-7 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:scale-[1.015] dark:bg-yuebai"
      style={{ transform: `rotate(${rotate}deg)` }}
      onClick={onClick}
    >
      <span className="absolute -top-3 left-1/2 z-10 h-7 w-20 -translate-x-1/2 rotate-[-4deg] bg-ailv/75 shadow-sm" />
      <SmartImage src={moment.image} alt={t(moment.caption, lang)} className="aspect-[4/3] w-full bg-tianqing/50" />
      <p className="mt-3 truncate text-sm text-dailan">{t(moment.caption, lang)}</p>
    </button>
  );
}
