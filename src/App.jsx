import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { createContext, useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Articles from "./pages/Articles.jsx";
import ArticleDetail from "./pages/ArticleDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Mars from "./pages/Mars.jsx";
import Moments from "./pages/Moments.jsx";
import VideoDetail from "./pages/VideoDetail.jsx";
import Videos from "./pages/Videos.jsx";
import { copy } from "./data/i18n.js";

export const SiteContext = createContext(null);

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("yu-lang") || "zh");
  const [dark, setDark] = useState(() => localStorage.getItem("yu-theme") === "dark");
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("yu-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem("yu-lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, dark, setDark, c: copy[lang] }), [lang, dark]);

  return (
    <SiteContext.Provider value={value}>
      <div className="min-h-screen overflow-x-hidden bg-yuebai text-dailan transition-colors duration-300 dark:bg-[#102f39] dark:text-yuebai">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(184,223,226,0.55),transparent_28%),radial-gradient(circle_at_88%_18%,rgba(219,232,209,0.55),transparent_24%),linear-gradient(135deg,rgba(244,241,232,1),rgba(232,245,242,1)_48%,rgba(219,232,209,0.7))] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(122,183,200,0.16),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(151,207,210,0.14),transparent_24%),linear-gradient(135deg,#102f39,#163f4c_54%,#1d5559)]" />
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname + lang}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="pt-24"
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/videos/:id" element={<VideoDetail />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/moments" element={<Moments />} />
              <Route path="/mars" element={<Mars />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </SiteContext.Provider>
  );
}

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[52vh] max-w-4xl flex-col items-center justify-center px-5 text-center">
      <p className="mb-6 text-xl">{copy.zh.pages.notFound}</p>
      <Link className="btn-primary" to="/">
        Home
      </Link>
    </section>
  );
}

export function ThemeIcon({ dark }) {
  return dark ? <Sun size={18} /> : <Moon size={18} />;
}

export { Link, NavLink };
export default App;
