
import { motion } from "framer-motion";
import { useLang } from "@/i18n";

const CAMERA_IMG = "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=85&w=1200&auto=format&fit=crop";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative border-t border-[#333333] overflow-hidden">
      <div className="absolute right-0 bottom-0 w-56 md:w-96 opacity-30">
        <img src={CAMERA_IMG} alt="Vintage film camera" className="w-full grayscale" />
      </div>
      <div className="relative z-10 px-6 md:px-12 pt-24 pb-12">
        <motion.a
          href="mailto:norasphotography@gmx.de"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="block font-serif text-[16vw] md:text-[11vw] leading-none tracking-tighter text-outline hover:text-neutral-50 transition-colors duration-500"
        >
          {t("footer.contact")}
        </motion.a>
        <div className="mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-[#333333] pt-8">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-neutral-500">
            {t("footer.rights")}
          </span>
          <a href="mailto:norasphotography@gmx.de"
            className="font-sans text-xs uppercase tracking-[0.3em] text-neutral-400 hover:text-neutral-50 transition-colors duration-300">
            norasphotography@gmx.de
          </a>
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-neutral-500">{t("footer.tagline")}</span>
        </div>
      </div>
    </footer>
  );
}
