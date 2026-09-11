import { motion } from "framer-motion";
import { useLang } from "@/i18n";

const works = [
  { src: "https://images.unsplash.com/photo-1624228652970-f4b8b27577c8?q=85&w=1400&auto=format&fit=crop", span: "md:col-span-7", ratio: "aspect-[4/5]" },
  { src: "https://images.unsplash.com/photo-1536924430914-91f9e2041b83?q=85&w=1200&auto=format&fit=crop", span: "md:col-span-5", ratio: "aspect-[3/4]", offset: "md:mt-32" },
  { src: "https://images.unsplash.com/photo-1654580342825-06483f272b87?q=85&w=1200&auto=format&fit=crop", span: "md:col-span-5", ratio: "aspect-[3/4]" },
  { src: "https://images.unsplash.com/photo-1518611540400-6b85a0704342?q=85&w=1400&auto=format&fit=crop", span: "md:col-span-7", ratio: "aspect-[4/5]", offset: "md:mt-32" },
];

export default function Gallery() {
  const { t } = useLang();
  const texts = t("gallery.works");
  return (
    <section id="work" className="px-6 md:px-12 py-32 md:py-48 border-t border-[#333333]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-end justify-between mb-20"
      >
        <h2 className="font-serif text-5xl md:text-7xl tracking-tighter">{t("gallery.title")}</h2>
        <span className="hidden md:block font-sans text-xs uppercase tracking-[0.4em] text-neutral-500">
          {t("gallery.range")}
        </span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {works.map((w, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.15 }}
            className={`group ${w.span} ${w.offset || ""}`}
          >
            <div className={`overflow-hidden ${w.ratio}`}>
              <img
                src={w.src}
                alt={texts[i].caption}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <figcaption className="mt-5 flex items-baseline justify-between border-b border-[#333333] pb-4">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-neutral-400 group-hover:text-neutral-50 transition-colors duration-300">
                {texts[i].caption}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-neutral-600">{texts[i].tag}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
