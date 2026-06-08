import { Menu, X } from "lucide-react";
import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { SiteContext, ThemeIcon } from "../App.jsx";

const items = [
  ["home", "/"],
  ["about", "/#about"],
  ["videos", "/videos"],
  ["moments", "/moments"],
  ["articles", "/articles"],
  ["mars", "/mars"],
  ["contact", "/contact"],
];

export default function Navbar() {
  const { lang, setLang, dark, setDark, c } = useContext(SiteContext);
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "bg-white/60 text-dailan shadow-sm dark:bg-white/10 dark:text-tianqing" : ""}`;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/40 bg-yuebai/78 backdrop-blur-xl dark:border-white/10 dark:bg-[#102f39]/78">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <NavLink to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-dailan text-sm font-semibold text-yuebai shadow-soft transition group-hover:scale-105 dark:bg-tianqing dark:text-dailan">
            YU
          </span>
          <span className="text-base font-semibold tracking-normal">YU's Universe</span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {items.map(([key, path]) =>
            path.includes("#") ? (
              <a key={key} href={path} className="nav-link">
                {c.nav[key]}
              </a>
            ) : (
              <NavLink key={key} to={path} className={linkClass}>
                {c.nav[key]}
              </NavLink>
            ),
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button className="icon-text-btn" onClick={() => setLang(lang === "zh" ? "en" : "zh")} aria-label="Switch language">
            {lang === "zh" ? "EN" : "中"}
          </button>
          <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            <ThemeIcon dark={dark} />
          </button>
        </div>

        <button className="icon-btn lg:hidden" onClick={() => setOpen(!open)} aria-label="Open menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/40 bg-yuebai/96 px-5 py-4 shadow-soft dark:border-white/10 dark:bg-[#102f39]/96 lg:hidden">
          <div className="grid gap-2">
            {items.map(([key, path]) =>
              path.includes("#") ? (
                <a key={key} href={path} className="nav-link" onClick={() => setOpen(false)}>
                  {c.nav[key]}
                </a>
              ) : (
                <NavLink key={key} to={path} className={linkClass} onClick={() => setOpen(false)}>
                  {c.nav[key]}
                </NavLink>
              ),
            )}
          </div>
          <div className="mt-4 flex gap-2">
            <button className="icon-text-btn" onClick={() => setLang(lang === "zh" ? "en" : "zh")}>
              {lang === "zh" ? "EN" : "中"}
            </button>
            <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              <ThemeIcon dark={dark} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
