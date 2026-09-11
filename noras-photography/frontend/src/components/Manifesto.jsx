import { motion } from "framer-motion";
import { useLang } from "@/i18n";

export default function Manifesto() {
  const { t } = useLang();
  const chapters = t("manifesto.chapters");
  return (
    <section id="manifesto" className="px-6 md:px-12 py-32 md:py-48">
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-sans text-xs uppercase tracking-[0.4em] text-neutral-500 mb-20"
      >
        {t("manifesto.label")}
      </motion.p>
      <div>
        {chapters.map((c, i) => (
          <motion.div
            key={c.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            className={`grid grid-cols-12 gap-6 py-16 md:py-20 border-t border-[#333333] ${
              i === chapters.length - 1 ? "border-b" : ""
            }`}
          >
            <span className="col-span-3 md:col-span-2 font-serif italic text-6xl md:text-8xl text-outline leading-none">
              {c.n}
            </span>
            <div className="col-span-9 md:col-span-6">
              <h3 className="font-serif text-3xl md:text-5xl tracking-tighter mb-6">{c.title}</h3>
              <p className="font-sans text-base md:text-lg font-light leading-relaxed text-neutral-400 max-w-lg">
                {c.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
