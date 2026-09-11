import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n";

const HERO_IMG = "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?q=85&w=1600&auto=format&fit=crop";

const line = {
  hidden: { y: "115%" },
  visible: (i) => ({
    y: "0%",
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.35 + i * 0.16 },
  }),
};

export default function Hero() {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 900], [0, 160]);
  const textY = useTransform(scrollY, [0, 900], [0, -60]);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden flex flex-col justify-center pt-24">
      <motion.div
        style={{ y: imgY }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        className="absolute right-0 top-0 bottom-0 w-full md:w-[52vw] overflow-hidden"
      >
        <img
          src={HERO_IMG}
          alt="Black and white editorial portrait"
          className="h-full w-full object-cover grayscale opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
      </motion.div>

      <motion.div style={{ y: textY }} className="relative z-10 px-6 md:px-12">
        <div className="overflow-hidden mb-6">
          <motion.p custom={0} variants={line} initial="hidden" animate="visible"
            className="font-sans text-xs uppercase tracking-[0.4em] text-neutral-400">
            {t("hero.overline")}
          </motion.p>
        </div>
        <h1 className="font-serif leading-[0.85] tracking-tighter">
          <span className="block overflow-hidden">
            <motion.span custom={1} variants={line} initial="hidden" animate="visible"
              className="block text-[19vw] md:text-[15vw]">
              ROMANCE
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span custom={2} variants={line} initial="hidden" animate="visible"
              className="block text-[19vw] md:text-[15vw] italic text-outline">
              PURE
            </motion.span>
          </span>
        </h1>
        <div className="overflow-hidden mt-10 max-w-md">
          <motion.p custom={3} variants={line} initial="hidden" animate="visible"
            className="font-sans text-sm md:text-base font-light leading-relaxed text-neutral-400">
            {t("hero.sub")}
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <a href="#booking"
            className="font-sans text-xs uppercase tracking-[0.25em] bg-neutral-50 text-[#0a0a0a] px-8 py-4 hover:bg-transparent hover:text-neutral-50 border border-neutral-50 transition-colors duration-300">
            {t("hero.book")}
          </a>
          <a href="#work"
            className="font-sans text-xs uppercase tracking-[0.25em] text-neutral-400 hover:text-neutral-50 transition-colors duration-300">
            {t("hero.work")}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-6 md:left-12 z-10 flex items-center gap-4"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block w-px h-12 bg-neutral-500"
        />
        <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-neutral-500">{t("hero.scroll")}</span>
      </motion.div>
    </section>
  );
}
