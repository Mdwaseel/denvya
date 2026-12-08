import { Activity, Bluetooth, Cpu, MonitorSmartphone, ShieldCheck, Waves } from "lucide-react";

const items = [
  [Waves, "U-Shaped Brushing Architecture", "An alternative brushing configuration designed to surround multiple tooth surfaces. Research focuses on bristle orientation, contact, flexibility, adult dental-arch compatibility and cleaning performance."],
  [Cpu, "Motion Engineering", "Controlled mechanical movement is being compared with conventional sonic movement to identify the best balance of effectiveness, comfort, noise and reliability."],
  [Activity, "Intelligent Sensing", "The proposed sensor architecture explores motion tracking, orientation, pressure-related feedback, device activity and motor monitoring."],
  [MonitorSmartphone, "A Considered Display", "A compact colour display is planned to communicate essential information without unnecessary interaction."],
  [Bluetooth, "Connected Intelligence", "Bluetooth connectivity will form the bridge between ARC One and Denvya Connect, subject to final hardware and software validation."],
  [ShieldCheck, "Reliability by Design", "Engineering priorities include material compatibility, electrical protection, battery safety, water-resistance verification and long-term durability."],
] as const;

export default function Technology() {
  return (
    <section id="technology" data-tech data-pose="technology" data-theme="dark" className="relative bg-navy text-white lg:h-screen lg:overflow-hidden">
      <div className="container-x pt-20 lg:pt-28">
        <div className="lg:ml-[38%]">
          <h2 data-reveal className="display-lg max-w-[14ch] text-balance font-semibold text-white">
            The thinking behind the technology.
          </h2>
          <p data-reveal className="mt-5 max-w-[52ch] text-base leading-relaxed text-white/65 sm:text-lg">
            ARC One is being developed as an integrated system rather than simply a redesigned toothbrush. Every feature has to solve a real problem.
          </p>
        </div>
      </div>

      <div className="mt-10 lg:mt-12 lg:pl-[max(2.5rem,calc((100vw-1440px)/2+4rem+38%))]">
        <div data-track className="flex flex-col gap-4 px-6 sm:px-10 lg:w-max lg:flex-row lg:gap-5 lg:px-0 lg:pr-16">
          {items.map(([Icon, t, d]) => (
            <article key={t} data-reveal className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-cyan/60 lg:w-[400px] lg:shrink-0">
              <Icon size={24} strokeWidth={1.4} className="text-cyan" />
              <h3 className="mt-14 font-display text-2xl font-semibold tracking-tight text-white">{t}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">{d}</p>
            </article>
          ))}
        </div>
      </div>
      <p className="container-x pb-10 pt-8 text-[12.5px] text-white/40 lg:pt-10">Technology with a purpose. Not technology for decoration.</p>
    </section>
  );
}
