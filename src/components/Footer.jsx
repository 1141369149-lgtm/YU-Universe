import { useContext } from "react";
import { SiteContext } from "../App.jsx";

export default function Footer() {
  const { lang } = useContext(SiteContext);
  return (
    <footer className="mx-auto mt-16 max-w-7xl px-5 pb-10 pt-8 text-sm text-dailan/65 dark:text-yuebai/65">
      <div className="border-t border-dailan/10 pt-6 dark:border-white/10">
        {lang === "zh" ? "把小小的闪光留在这里。" : "Keeping the little sparks here."}
      </div>
    </footer>
  );
}
