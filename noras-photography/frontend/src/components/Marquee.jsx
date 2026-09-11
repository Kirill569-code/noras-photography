import { useLang } from "@/i18n";

export default function Marquee() {
  const { t } = useLang();
  const items = t("marquee.items");
  const row = [...items, ...items];
  return (
    <div className="border-y border-[#333333] py-8 overflow-hidden">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex w-max items-center">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="font-serif text-4xl md:text-6xl tracking-tight text-outline whitespace-nowrap px-8">
                  {item}
                </span>
                <span className="text-neutral-600 text-xl">—</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
