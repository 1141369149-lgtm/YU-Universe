import { Mail, Music2 } from "lucide-react";
import { useContext } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import { SiteContext } from "../App.jsx";

export default function Contact() {
  const { c } = useContext(SiteContext);
  return (
    <section className="section min-h-[70vh]">
      <SectionTitle title={c.pages.contactTitle} />
      <div className="max-w-3xl rounded-[8px] bg-white/58 p-8 shadow-soft dark:bg-white/8">
        <p className="text-2xl leading-10">{c.home.contactText}</p>
        <div className="mt-8 grid gap-4">
          <a href="mailto:your-email@example.com" className="contact-row">
            <Mail size={20} />
            <span>Email: your-email@example.com</span>
          </a>
          <div className="contact-row">
            <Music2 size={20} />
            <span>Douyin: @your_douyin_id</span>
          </div>
        </div>
      </div>
    </section>
  );
}
