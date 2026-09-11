import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n";

export default function Services({ onSelect }) {
  const { t } = useLang();
  const services = t("services.items");

  return (
    <section id="services" className="px-6 md:px-12 py-32 md:py-48 border-t border-[#333333]">
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-sans text-xs uppercase tracking-[0.4em] text-neutral-500 mb-20"
      >
        {t("services.label")}
      </motion.p>

      <div>
        {services.map((s, i) => (
          <motion.a
            key={i}
            href="#booking"
            onClick={() => onSelect(s.name)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            className={`group grid grid-cols-12 items-center gap-4 py-10 md:py-14 border-t border-[#333333] px-2 md:px-6 hover:bg-neutral-50 transition-colors duration-300 ${
              i === services.length - 1 ? "border-b" : ""
            }`}
          >
            <span className="col-span-12 md:col-span-5 font-serif text-3xl md:text-5xl tracking-tighter group-hover:text-[#0a0a0a] transition-colors duration-300">
              {s.name}
            </span>
            <span className="col-span-8 md:col-span-4 font-sans text-sm font-light text-neutral-400 group-hover:text-neutral-700 transition-colors duration-300">
              {s.desc}
            </span>
            <span className="col-span-3 md:col-span-2 font-sans text-xs uppercase tracking-[0.2em] text-neutral-400 group-hover:text-[#0a0a0a] transition-colors duration-300">
              {s.price}
            </span>
            <span className="col-span-1 flex justify-end">
              <ArrowUpRight className="w-6 h-6 text-neutral-500 group-hover:text-[#0a0a0a] group-hover:rotate-45 transition-all duration-300" />
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
