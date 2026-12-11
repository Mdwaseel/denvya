import { Compass, Cpu, HeartHandshake, Lightbulb, RefreshCw, Scale } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const values = [
  [HeartHandshake, "Human-centred design", "We start with the person using the product. Comfort, ease of handling, intuitive interaction and everyday practicality guide our design thinking."],
  [Cpu, "Thoughtful engineering", "We look beyond appearance. Product architecture, materials, movement systems, electronics, reliability and serviceability all matter to the experience."],
  [Lightbulb, "Useful intelligence", "Connected technology should provide understandable information and useful guidance, not complexity for its own sake."],
  [Scale, "Evidence and integrity", "We communicate clearly about what is being developed, what has been tested and what has been demonstrated. We will not present development goals as proven outcomes."],
  [RefreshCw, "Continuous improvement", "We see product development as an ongoing process of learning, evaluation and refinement."],
] as const;

const difference = [
  ["A different architecture", "ORYN-1 is built around a U-shaped brushing module rather than a conventional brush head, so bristles can reach multiple tooth surfaces at once."],
  ["Comfort before features", "Fit, handling and everyday practicality lead every decision. A feature earns its place only when it has a clear purpose for the person using it."],
  ["Connected, not complicated", "Denvya Connect and the planned AI Coach are designed to make brushing habits understandable, with Wi-Fi connectivity and plain-language guidance."],
  ["Honest about where we are", "We separate design concepts, engineering tests, laboratory findings and clinical evidence, and we say which one we are talking about."],
];

export default function About() {
  return (
    <section id="about" data-pose="offRight" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <h2 data-reveal className="display-lg max-w-[12ch] text-balance font-semibold lg:col-span-6">
            Why Denvya exists.
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p data-reveal className="max-w-[46ch] text-lg leading-snug text-navy sm:text-xl">
              Denvya is a premium technology brand rethinking everyday oral care through thoughtful design, connected experiences and evidence-led development. We believe the routines people repeat every day deserve products that are intuitive, carefully engineered and designed around real human needs.
            </p>
            <p data-reveal className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-slate">
              Technology should make everyday life feel simpler, not more complicated. Good design is not only what a product looks like. It is how naturally it fits into a person's routine.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:mt-20 lg:grid-cols-3">
          <div data-reveal className="rounded-2xl bg-navy p-8 text-white lg:row-span-2">
            <p className="font-display text-[13px] font-medium text-white/60">Our vision</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight">To help shape a future where everyday personal-care routines are more intuitive, informed and thoughtfully designed.</p>
            <p className="mt-10 font-display text-[13px] font-medium text-white/60">Our mission</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight">To develop considered personal-care technology that brings together meaningful innovation, human-centred design and dependable engineering.</p>
            <p className="mt-10 font-display text-[13px] font-medium text-white/60">Our purpose</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">To question familiar approaches, explore better experiences and build products whose features have a clear purpose for the people who use them.</p>
          </div>
          <Stagger className="contents" gap={0.08}>
            {difference.map(([t, d]) => (
              <StaggerItem key={t} className="rounded-2xl bg-white p-7">
                <h3 className="font-display text-xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="mt-16 lg:mt-20">
          <p data-reveal className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">What Denvya stands for.</p>
          <Stagger className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5" gap={0.08}>
            {values.map(([Icon, t, d]) => (
              <StaggerItem key={t} className="flex flex-col gap-4 border-t border-navy/10 pt-5">
                <Icon size={22} strokeWidth={1.5} className="text-champagne" />
                <h3 className="font-display text-lg font-semibold tracking-tight">{t}</h3>
                <p className="text-[14px] leading-relaxed text-slate">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <p data-reveal className="mt-14 flex items-center gap-3 text-[13px] text-mist">
          <Compass size={16} strokeWidth={1.6} className="text-champagne" />
          Denvya is in its pre-launch development stage. Final specifications and claims follow engineering and validation.
        </p>
      </div>
    </section>
  );
}
