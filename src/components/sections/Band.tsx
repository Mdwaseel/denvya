import { asset } from "@/lib/utils";
import { Marquee } from "@/components/ui/Marquee";

const items = ["Thoughtful Engineering", "Intelligent Experiences", "Human-Centred Design", "Evidence Before Promises", "Comfort by Design", "Intelligence in Every Ritual"];

export default function Band() {
  return (
    <section data-theme="dark" className="border-y border-navy/10 bg-graphite py-6 text-white" aria-label="Brand principles">
      <Marquee>
        {items.map((t) => (
          <div key={t} className="flex items-center gap-10 pr-10">
            <span className="font-display text-xl font-medium tracking-tight sm:text-2xl">{t}</span>
            <img src={asset("brand/logo-lockup-white.png")} alt="" className="h-6 w-auto opacity-80" />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
