import { motion } from "framer-motion";
import { useLang } from "@/i18n";

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const links = [
    { label: t("nav.work"), href: "#work", testId: "nav-link-work" },
    { label: t("nav.manifesto"), href: "#manifesto", testId: "nav-link-manifesto" },
    { label: t("nav.services"), href: "#services", testId: "nav-link-services" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-[#333333]"
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <a href="#top" className="group flex items-baseline gap-3">
          <span className="font-serif text-xl md:text-2xl tracking-tight">Nora's</span>
          <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-neutral-400 group-hover:text-neutral-50 transition-colors duration-300">
            Photography
          </span>
        </a>
        <nav className="flex items-center gap-6 md:gap-10">
          {links.map((l) => (
            <a
              key={l.testId}
              href={l.href}
              className="hidden md:block font-sans text-xs uppercase tracking-[0.25em] text-neutral-400 hover:text-neutral-50 transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-1 border border-[#333333]">
            {["en", "de"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`font-sans text-[10px] uppercase tracking-[0.2em] px-3 py-2 transition-colors duration-300 ${
                  lang === l ? "bg-neutral-50 text-[#0a0a0a]" : "text-neutral-500 hover:text-neutral-50"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href="#booking"
            className="font-sans text-xs uppercase tracking-[0.25em] border border-neutral-50 px-5 py-2.5 hover:bg-neutral-50 hover:text-[#0a0a0a] transition-colors duration-300"
          >
            {t("nav.book")}
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
