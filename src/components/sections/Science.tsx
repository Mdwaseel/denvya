import { motion } from "framer-motion";
import { Brush, Cog, FlaskConical, HeartPulse, Ruler, ShieldCheck, type LucideIcon } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const ladder: [string, string][] = [
  ["Product concepts", "Design intent and engineering direction. Where ORYN-1 stands today."],
  ["Laboratory results", "Bench measurements of bristles, motion and materials under controlled conditions."],
  ["Clinical findings", "Outcomes observed with people, through appropriately designed studies."],
  ["Independently verified", "Performance confirmed by parties outside Denvya, before it is ever claimed."],
];

const programme: [LucideIcon, string, string][] = [
  [Brush, "Bristle Performance", "Investigating bristle geometry, material, orientation and contact across tooth surfaces."],
  [Ruler, "Adult Mouthpiece Compatibility", "Evaluating dental-arch dimensions, fit, alignment and user comfort."],
  [FlaskConical, "Plaque-Removal Performance", "Studying cleaning effectiveness through appropriately designed comparative testing."],
  [HeartPulse, "Gum and Tissue Comfort", "Evaluating irritation, pressure and oral-contact material safety."],
  [Cog, "Mechanical Reliability", "Testing motor performance, movement consistency, component durability and power consumption."],
  [ShieldCheck, "Long-Term Product Safety", "Investigating water resistance, electrical safety, battery reliability and hygiene."],
];

function Status() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-navy/12 bg-white px-3 py-1.5 text-[12.5px] font-medium text-navy">
      <span className="relative grid h-2 w-2 place-items-center">
        <motion.span
          className="absolute inset-0 rounded-full bg-champagne"
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
        <span className="h-2 w-2 rounded-full bg-champagne" />
      </span>
      In progress
    </span>
  );
}

export default function Science() {
  return (
    <section id="science" data-pose="offRight" className="relative bg-sand py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 data-reveal className="display-lg max-w-[12ch] text-balance font-semibold lg:col-span-6">
            Innovation should be backed by evidence.
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p data-reveal className="max-w-[44ch] text-lg leading-snug text-navy sm:text-xl">
              Research before claims. Evidence before promises. A new approach to oral care must earn its place through careful engineering, appropriate testing and transparent communication.
            </p>
            <p data-reveal className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-slate">
              We will distinguish between product concepts, laboratory results, clinical findings and independently verified performance. We will not present proposed product benefits as established clinical outcomes.
            </p>
          </div>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4" gap={0.1}>
          {ladder.map(([t, d], i) => (
            <StaggerItem
              key={t}
              className={
                i === 0 ? "relative rounded-2xl bg-navy p-6 text-white" : "relative rounded-2xl bg-white p-6"
              }
            >
              <div className="flex items-center justify-between">
                <span className={i === 0 ? "h-2.5 w-2.5 rounded-full bg-champagne" : "h-2.5 w-2.5 rounded-full border border-navy/25"} />
                {i === 0 && <span className="rounded-md bg-white/12 px-2.5 py-1 text-[11.5px] font-medium text-white">ORYN-1 today</span>}
              </div>
              <div className="mt-6">
                <h3 className={i === 0 ? "font-display text-xl font-semibold tracking-tight text-white" : "font-display text-xl font-semibold tracking-tight"}>{t}</h3>
                <p className={i === 0 ? "mt-2 text-[14px] leading-relaxed text-white/70" : "mt-2 text-[14px] leading-relaxed text-slate"}>{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-14 grid grid-cols-1 gap-x-12 lg:mt-16 lg:grid-cols-2">
          {[programme.slice(0, 3), programme.slice(3)].map((column, c) => (
            <div key={c} className="relative">
              <div className="absolute bottom-0 left-[23px] top-0 w-px bg-navy/10 sm:left-[27px]" />
              <div data-draw className="absolute bottom-0 left-[23px] top-0 w-px origin-top bg-navy sm:left-[27px]" />
              <ul className="flex flex-col">
                {column.map(([Icon, t, d]) => (
                  <li key={t} data-reveal className="group grid grid-cols-[48px_1fr] items-start gap-5 py-7 sm:grid-cols-[56px_1fr] sm:gap-7 lg:py-8">
                    <span className="relative grid h-12 w-12 place-items-center rounded-full bg-white text-navy ring-4 ring-sand transition-colors duration-500 group-hover:bg-navy group-hover:text-white sm:h-14 sm:w-14">
                      <Icon size={22} strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{t}</h3>
                        <Status />
                      </div>
                      <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-slate">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
