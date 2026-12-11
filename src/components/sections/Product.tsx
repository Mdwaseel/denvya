import { asset } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const details = [
  ["U-shaped brushing module", "Designed to surround multiple tooth surfaces."],
  ["Flexible mouthpiece", "Fit and adult dental-arch compatibility under evaluation."],
  ["Multi-surface bristles", "Orientation, contact and flexibility in study."],
  ["Ergonomic body", "Handle proportions and weight distribution being refined."],
  ["Minimal controls", "Pick it up, choose a routine, follow the guidance."],
  ["Compact display", "Essential information without unnecessary interaction."],
  ["Portable charging", "A charging approach planned around everyday travel."],
  ["Connected by design", "Sensor-based activity and Wi-Fi connectivity to Denvya Connect."],
];

export default function Product() {
  return (
    <section data-product data-pose="offRight" className="relative bg-linen py-24 sm:py-32 lg:py-40">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div data-frame className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-sand will-change-[clip-path,transform]">
            <img src={asset("brand/oryn-1-render.webp")} alt="Concept render of Denvya ORYN-1 standing on a marble surface" className="absolute inset-0 h-[114%] w-full object-cover" loading="lazy" />
            <span className="absolute left-5 top-5 rounded-md bg-white/85 px-3 py-1.5 text-[12px] font-medium text-navy backdrop-blur-sm">Concept render</span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <h2 data-reveal className="display-lg max-w-[16ch] text-balance font-semibold">
            An entirely new perspective on your daily routine.
          </h2>
          <p data-reveal className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate">
            A U-shaped brushing concept. A refined handheld design. An intelligent digital experience. ORYN-1 represents our vision of bringing oral-care technology and thoughtful product design together.
          </p>

          <Stagger className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2" gap={0.06}>
            {details.map(([t, d]) => (
              <StaggerItem key={t} className="rounded-xl bg-white p-5 transition-transform duration-500 hover:-translate-y-1">
                <h3 className="font-display text-[17px] font-semibold tracking-tight">{t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#technology">
              Explore the Technology
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href="#waitlist" variant="secondary">
              Join the Waitlist
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
